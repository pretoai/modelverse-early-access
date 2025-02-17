#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Configuration
PROJECT_ID="pre-launch-website-451218"
REGION="us-central1"
ZONE="us-central1-a"
CREDS_DIR=".gcp"

# Function to check if logged in to gcloud
check_gcloud_auth() {
    if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" 2>/dev/null | grep -q '^'; then
        echo -e "${YELLOW}Not logged in to gcloud. Please login with your account:${NC}"
        gcloud auth login
    fi
    
    # Get current account
    CURRENT_ACCOUNT=$(gcloud config get-value account)
    echo -e "${GREEN}Using GCP account: $CURRENT_ACCOUNT${NC}"
}

# Function to set up project
setup_project() {
    # Check if project exists
    if ! gcloud projects describe $PROJECT_ID &>/dev/null; then
        echo -e "${YELLOW}Project $PROJECT_ID does not exist. Would you like to create it? (y/n)${NC}"
        read -r CREATE_PROJECT
        if [ "$CREATE_PROJECT" = "y" ]; then
            gcloud projects create $PROJECT_ID
            echo -e "${GREEN}Project created successfully${NC}"
            
            # Set billing account if needed
            echo -e "${YELLOW}Would you like to set up billing for this project? (y/n)${NC}"
            read -r SETUP_BILLING
            if [ "$SETUP_BILLING" = "y" ]; then
                gcloud beta billing accounts list
                echo -e "${YELLOW}Enter the billing account ID to use:${NC}"
                read -r BILLING_ACCOUNT
                gcloud beta billing projects link $PROJECT_ID --billing-account=$BILLING_ACCOUNT
            fi
        else
            echo -e "${RED}Project is required to continue. Exiting.${NC}"
            exit 1
        fi
    fi

    # Set project
    gcloud config set project $PROJECT_ID
}

# Function to enable required APIs
enable_apis() {
    echo -e "${YELLOW}Enabling required APIs...${NC}"
    apis=(
        "cloudrun.googleapis.com"
        "cloudbuild.googleapis.com"
        "cloudsql.googleapis.com"
        "storage.googleapis.com"
        "compute.googleapis.com"
        "iam.googleapis.com"
        "cloudresourcemanager.googleapis.com"
    )

    for api in "${apis[@]}"; do
        echo "Enabling $api..."
        gcloud services enable $api
    done
}

# Function to create service account and key
setup_service_account() {
    local SA_EMAIL="$SA_NAME@$PROJECT_ID.iam.gserviceaccount.com"
    
    # Check if service account exists
    if ! gcloud iam service-accounts describe "$SA_EMAIL" &>/dev/null; then
        echo -e "${YELLOW}Creating service account for $USERNAME...${NC}"
        gcloud iam service-accounts create $SA_NAME \
            --display-name="$SA_DISPLAY_NAME"
    fi

    # Grant necessary roles
    roles=(
        "roles/cloudsql.client"
        "roles/storage.admin"
        "roles/run.admin"
        "roles/iam.serviceAccountUser"
        "roles/compute.viewer"
    )

    for role in "${roles[@]}"; do
        gcloud projects add-iam-policy-binding $PROJECT_ID \
            --member="serviceAccount:$SA_EMAIL" \
            --role="$role"
    done

    # Create new key
    echo -e "${YELLOW}Creating new service account key for $USERNAME...${NC}"
    gcloud iam service-accounts keys create "$CREDS_DIR/$KEY_FILE" \
        --iam-account="$SA_EMAIL"
}

# Function to check and set up GCP account
setup_gcp_account() {
    echo -e "${YELLOW}Please enter your GCP account email:${NC}"
    read -r GCP_ACCOUNT

    # Validate email format
    if [[ ! $GCP_ACCOUNT =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$ ]]; then
        echo -e "${RED}Invalid email format. Please enter a valid email address.${NC}"
        exit 1
    fi

    # Check if account is already authenticated
    if ! gcloud auth list --filter="account=$GCP_ACCOUNT" --format="value(account)" | grep -q "^$GCP_ACCOUNT$"; then
        echo -e "${YELLOW}Account $GCP_ACCOUNT not authenticated. Starting login process...${NC}"
        if ! gcloud auth login $GCP_ACCOUNT; then
            echo -e "${RED}Failed to authenticate with account $GCP_ACCOUNT${NC}"
            exit 1
        fi
    fi

    # Set as active account
    gcloud config set account $GCP_ACCOUNT
    echo -e "${GREEN}Using GCP account: $GCP_ACCOUNT${NC}"

    # Add account to environment file
    GCP_ACCOUNT_SAFE=$(echo $GCP_ACCOUNT | sed 's/@/_at_/g' | sed 's/\./_dot_/g')
    SA_NAME="modelverse-landing-$USERNAME-$GCP_ACCOUNT_SAFE-sa"
    SA_DISPLAY_NAME="ModelVerse Landing SA ($USERNAME - $GCP_ACCOUNT)"
    KEY_FILE="service-account-key-$USERNAME-$GCP_ACCOUNT_SAFE.json"
}

# Main setup process
main() {
    # Get username first
    echo -e "${YELLOW}Please enter your username (lowercase, no spaces):${NC}"
    read -r USERNAME

    # Validate username
    if [[ ! $USERNAME =~ ^[a-z][a-z0-9-]*$ ]]; then
        echo -e "${RED}Invalid username. Username must be lowercase and contain only letters, numbers, and hyphens.${NC}"
        exit 1
    fi

    # Set up GCP account
    setup_gcp_account
    
    # Create credentials directory
    mkdir -p $CREDS_DIR

    # Continue with project setup
    setup_project
    enable_apis
    setup_service_account

    # Create .env file with GCP configuration
    echo -e "${YELLOW}Creating .env file with GCP configuration...${NC}"
    cat > .env << EOL
GCP_PROJECT_ID=$PROJECT_ID
GCP_REGION=$REGION
GCP_ZONE=$ZONE
GCP_USERNAME=$USERNAME
GCP_ACCOUNT=$GCP_ACCOUNT
GOOGLE_APPLICATION_CREDENTIALS=$(pwd)/$CREDS_DIR/$KEY_FILE
EOL

    echo -e "${GREEN}GCP credentials setup completed for user: $USERNAME with account: $GCP_ACCOUNT!${NC}"
    echo -e "Credentials file: $CREDS_DIR/$KEY_FILE"
    echo -e "Environment file: .env"
    echo -e "\n${YELLOW}Important:${NC}"
    echo "1. Add $CREDS_DIR/ to .gitignore"
    echo "2. Keep the service account key secure"
    echo "3. Never commit the key to version control"
    echo "4. Your service account email is: $SA_NAME@$PROJECT_ID.iam.gserviceaccount.com"
}

# Run setup
main
