#!/bin/bash

# Environment variables
ENV=$1
if [ -z "$ENV" ]; then
  echo "Please specify environment (staging/production)"
  exit 1
fi

# Configuration
FRONTEND_DIR="frontend"
BACKEND_DIR="backend"
DIST_DIR="dist"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}Starting deployment for $ENV environment...${NC}"

# Build frontend
echo -e "${YELLOW}Building frontend...${NC}"
cd $FRONTEND_DIR
npm install
npm run build -- --configuration=$ENV
if [ $? -ne 0 ]; then
  echo "Frontend build failed"
  exit 1
fi
echo -e "${GREEN}Frontend build completed${NC}"

# Build backend
echo -e "${YELLOW}Building backend...${NC}"
cd ../$BACKEND_DIR
npm install
npm run build
if [ $? -ne 0 ]; then
  echo "Backend build failed"
  exit 1
fi
echo -e "${GREEN}Backend build completed${NC}"

# Create deployment package
echo -e "${YELLOW}Creating deployment package...${NC}"
cd ..
mkdir -p $DIST_DIR
rm -rf $DIST_DIR/*

# Copy frontend build
cp -r $FRONTEND_DIR/dist/frontend/browser/* $DIST_DIR/public/

# Copy backend build
cp -r $BACKEND_DIR/dist $DIST_DIR/
cp $BACKEND_DIR/package.json $DIST_DIR/
cp $BACKEND_DIR/package-lock.json $DIST_DIR/

# Copy environment-specific configs
if [ "$ENV" = "production" ]; then
  cp config/production.env $DIST_DIR/.env
else
  cp config/staging.env $DIST_DIR/.env
fi

# Create version file
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
GIT_HASH=$(git rev-parse --short HEAD)
echo "{\"version\": \"$TIMESTAMP\", \"git\": \"$GIT_HASH\", \"env\": \"$ENV\"}" > $DIST_DIR/version.json

echo -e "${GREEN}Deployment package created successfully${NC}"

# Deploy based on environment
if [ "$ENV" = "production" ]; then
  echo -e "${YELLOW}Deploying to production...${NC}"
  # Add your production deployment commands here
  # Example: gcloud app deploy
elif [ "$ENV" = "staging" ]; then
  echo -e "${YELLOW}Deploying to staging...${NC}"
  # Add your staging deployment commands here
  # Example: gcloud app deploy --version=staging
fi

echo -e "${GREEN}Deployment completed successfully!${NC}"
