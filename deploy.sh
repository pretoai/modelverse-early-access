#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Environment variables
ENV=$1
if [ -z "$ENV" ]; then
  echo -e "${RED}Please specify environment (staging/production)${NC}"
  exit 1
fi

# Get username if not already set
if [ -f ".env" ]; then
    source .env
    USERNAME=${GCP_USERNAME}
else
    echo -e "${YELLOW}Please enter your username (lowercase, no spaces):${NC}"
    read -r USERNAME
    if [[ ! $USERNAME =~ ^[a-z][a-z0-9-]*$ ]]; then
        echo -e "${RED}Invalid username. Username must be lowercase and contain only letters, numbers, and hyphens.${NC}"
        exit 1
    fi
fi

# Get GCP account if not already set
if [ -f ".env" ]; then
    source .env
    GCP_ACCOUNT=${GCP_ACCOUNT}
else
    echo -e "${YELLOW}Please enter your GCP account email:${NC}"
    read -r GCP_ACCOUNT
    if [[ ! $GCP_ACCOUNT =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$ ]]; then
        echo -e "${RED}Invalid email format. Please enter a valid email address.${NC}"
        exit 1
    fi
fi

# Convert email to safe string for filenames
GCP_ACCOUNT_SAFE=$(echo $GCP_ACCOUNT | sed 's/@/_at_/g' | sed 's/\./_dot_/g')
SA_NAME="modelverse-landing-$USERNAME-$GCP_ACCOUNT_SAFE-sa"
KEY_FILE="service-account-key-$USERNAME-$GCP_ACCOUNT_SAFE.json"

# Check for GCP credentials
if [ ! -f ".env" ] || [ ! -f ".gcp/$KEY_FILE" ]; then
    echo -e "${YELLOW}GCP credentials not found for user: $USERNAME with account: $GCP_ACCOUNT${NC}"
    echo -e "${YELLOW}Running setup...${NC}"
    chmod +x ./scripts/setup_gcp.sh
    ./scripts/setup_gcp.sh
    
    if [ $? -ne 0 ]; then
        echo -e "${RED}Failed to set up GCP credentials${NC}"
        exit 1
    fi
fi

# Verify and set GCP account
if ! gcloud auth list --filter="account=$GCP_ACCOUNT" --format="value(account)" | grep -q "^$GCP_ACCOUNT$"; then
    echo -e "${RED}Account $GCP_ACCOUNT is not authenticated. Please run:${NC}"
    echo "gcloud auth login $GCP_ACCOUNT"
    exit 1
fi

# Set active account
gcloud config set account $GCP_ACCOUNT
echo -e "${GREEN}Using GCP account: $GCP_ACCOUNT${NC}"

# Load environment variables
set -a
source .env
set +a

# Verify GCP authentication
if ! gcloud auth print-access-token &>/dev/null; then
    echo -e "${RED}Not authenticated with GCP. Please run:${NC}"
    echo "gcloud auth login"
    exit 1
fi

# GCP Configuration
PROJECT_ID="modelverse-landing-ai"
REGION="us-central1"
ZONE="us-central1-a"

# Service names
FRONTEND_SERVICE="modelverse-landing-frontend"
BACKEND_SERVICE="modelverse-landing-backend"
DB_INSTANCE="modelverse-landing-db"
STORAGE_BUCKET="modelverse-landing-assets"

# Resource configurations
FRONTEND_MIN_INSTANCES=0
FRONTEND_MAX_INSTANCES=2
BACKEND_MIN_INSTANCES=0
BACKEND_MAX_INSTANCES=2
DB_TIER="db-f1-micro"
MEMORY_LIMIT="256Mi"
CPU_LIMIT="1"

echo -e "${YELLOW}Starting deployment for $ENV environment...${NC}"

# Function to handle errors
handle_error() {
  echo -e "${RED}Error: $1${NC}"
  exit 1
}

# Set environment-specific configurations
if [ "$ENV" = "production" ]; then
  FRONTEND_MIN_INSTANCES=1
  BACKEND_MIN_INSTANCES=1
  DB_TIER="db-g1-small"
  MEMORY_LIMIT="512Mi"
  STORAGE_BUCKET="${STORAGE_BUCKET}-prod"
else
  STORAGE_BUCKET="${STORAGE_BUCKET}-staging"
fi

# Ensure we're using the correct GCP project
gcloud config set project $PROJECT_ID || handle_error "Failed to set GCP project"

# Build frontend
echo -e "${YELLOW}Building frontend...${NC}"
cd frontend
npm install || handle_error "Frontend npm install failed"
npm run build -- --configuration=$ENV || handle_error "Frontend build failed"
echo -e "${GREEN}Frontend build completed${NC}"

# Upload frontend assets to Cloud Storage
echo -e "${YELLOW}Uploading frontend assets...${NC}"
gsutil -m cp -r dist/frontend/browser/* gs://$STORAGE_BUCKET || handle_error "Failed to upload frontend assets"

# Configure Cloud Storage bucket for web hosting
gsutil web set -m index.html gs://$STORAGE_BUCKET
gsutil iam ch allUsers:objectViewer gs://$STORAGE_BUCKET

# Build backend
echo -e "${YELLOW}Building backend...${NC}"
cd ../backend
npm install || handle_error "Backend npm install failed"
npm run build || handle_error "Backend build failed"
echo -e "${GREEN}Backend build completed${NC}"

# Deploy backend to Cloud Run
echo -e "${YELLOW}Deploying backend to Cloud Run...${NC}"
gcloud run deploy $BACKEND_SERVICE-$ENV \
  --source . \
  --platform managed \
  --region $REGION \
  --min-instances $BACKEND_MIN_INSTANCES \
  --max-instances $BACKEND_MAX_INSTANCES \
  --memory $MEMORY_LIMIT \
  --cpu $CPU_LIMIT \
  --allow-unauthenticated \
  --set-env-vars="NODE_ENV=$ENV" \
  --quiet || handle_error "Backend deployment failed"

# Get the backend URL
BACKEND_URL=$(gcloud run services describe $BACKEND_SERVICE-$ENV \
  --platform managed \
  --region $REGION \
  --format="value(status.url)")

# Update frontend configuration with backend URL
echo -e "${YELLOW}Updating frontend configuration...${NC}"
gsutil cp gs://$STORAGE_BUCKET/assets/config.json config.json.tmp
sed -i '' "s|API_URL|$BACKEND_URL|g" config.json.tmp
gsutil cp config.json.tmp gs://$STORAGE_BUCKET/assets/config.json
rm config.json.tmp

# Configure Cloud CDN (only for production)
if [ "$ENV" = "production" ]; then
  echo -e "${YELLOW}Configuring Cloud CDN...${NC}"
  gcloud compute backend-buckets create $STORAGE_BUCKET-backend \
    --gcs-bucket-name=$STORAGE_BUCKET \
    --enable-cdn || handle_error "Failed to configure Cloud CDN"
fi

# Set up Cloud SQL (if not exists)
if ! gcloud sql instances describe $DB_INSTANCE-$ENV > /dev/null 2>&1; then
  echo -e "${YELLOW}Creating Cloud SQL instance...${NC}"
  gcloud sql instances create $DB_INSTANCE-$ENV \
    --tier=$DB_TIER \
    --region=$REGION \
    --database-version=POSTGRES_13 \
    --storage-size=10GB \
    --availability-type=zonal \
    --backup-start-time=23:00 \
    --maintenance-window-day=SUN \
    --maintenance-window-hour=00:00 \
    --root-password="$(openssl rand -base64 16)" || handle_error "Failed to create database instance"
fi

# Create service account for Cloud Run
echo -e "${GREEN}Using service account: $SA_NAME@$PROJECT_ID.iam.gserviceaccount.com${NC}"

if ! gcloud iam service-accounts describe $SA_NAME@$PROJECT_ID.iam.gserviceaccount.com > /dev/null 2>&1; then
  echo -e "${YELLOW}Creating service account...${NC}"
  gcloud iam service-accounts create $SA_NAME \
    --display-name="Cloud Run Service Account"
fi

# Grant necessary permissions
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:$SA_NAME@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/cloudsql.client"

gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member="serviceAccount:$SA_NAME@$PROJECT_ID.iam.gserviceaccount.com" \
  --role="roles/storage.objectViewer"

echo -e "${GREEN}Deployment completed successfully!${NC}"
echo -e "Frontend URL: https://$STORAGE_BUCKET"
echo -e "Backend URL: $BACKEND_URL"
