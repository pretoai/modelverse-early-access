#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Environment and version are required
ENV=$1
VERSION=$2

if [ -z "$ENV" ] || [ -z "$VERSION" ]; then
  echo -e "${RED}Error: Environment and version are required${NC}"
  echo "Usage: ./rollback.sh <environment> <version>"
  exit 1
fi

# Configuration
PROJECT_ID="cascade-ai"
FRONTEND_SERVICE="cascade-frontend"
BACKEND_SERVICE="cascade-backend"
REGION="us-central1"

echo -e "${YELLOW}Starting rollback to version $VERSION in $ENV environment...${NC}"

# Verify environment
if [ "$ENV" != "production" ] && [ "$ENV" != "staging" ]; then
  echo -e "${RED}Error: Environment must be either 'production' or 'staging'${NC}"
  exit 1
fi

# Function to check if version exists
check_version() {
  local service=$1
  gcloud run revisions list \
    --platform managed \
    --region $REGION \
    --service $service \
    --filter="metadata.name ~ $VERSION" \
    --format="value(metadata.name)" | grep -q .
  return $?
}

# Function to rollback a service
rollback_service() {
  local service=$1
  local full_service="${service}-${ENV}"

  echo -e "${YELLOW}Rolling back $full_service to version $VERSION...${NC}"

  if ! check_version $full_service; then
    echo -e "${RED}Error: Version $VERSION not found for $full_service${NC}"
    return 1
  }

  # Get current version for potential rollback
  CURRENT_VERSION=$(gcloud run services describe $full_service \
    --platform managed \
    --region $REGION \
    --format="value(status.latestReadyRevisionName)")

  # Perform rollback
  if gcloud run services update-traffic $full_service \
    --platform managed \
    --region $REGION \
    --to-revisions=$VERSION=100 2>/dev/null; then
    
    echo -e "${GREEN}Successfully rolled back $full_service to version $VERSION${NC}"
    
    # Store rollback information
    echo "{
      \"service\": \"$full_service\",
      \"timestamp\": \"$(date -u +"%Y-%m-%dT%H:%M:%SZ")\",
      \"version\": {
        \"from\": \"$CURRENT_VERSION\",
        \"to\": \"$VERSION\"
      },
      \"environment\": \"$ENV\"
    }" > "rollback_history_${full_service}_$(date +%Y%m%d_%H%M%S).json"
    
    return 0
  else
    echo -e "${RED}Failed to rollback $full_service${NC}"
    return 1
  fi
}

# Function to verify service health
verify_health() {
  local service=$1
  local full_service="${service}-${ENV}"
  local url=$(gcloud run services describe $full_service \
    --platform managed \
    --region $REGION \
    --format="value(status.url)")
  
  echo -e "${YELLOW}Verifying health of $full_service...${NC}"
  
  # Try up to 5 times with increasing delays
  for i in {1..5}; do
    if curl -s -o /dev/null -w "%{http_code}" "$url/health" | grep -q "200"; then
      echo -e "${GREEN}$full_service is healthy${NC}"
      return 0
    else
      echo -e "${YELLOW}Attempt $i: $full_service not healthy, waiting...${NC}"
      sleep $((i * 5))
    fi
  done
  
  echo -e "${RED}$full_service failed health check${NC}"
  return 1
}

# Main rollback process
main() {
  # Rollback backend first
  if rollback_service $BACKEND_SERVICE; then
    if verify_health $BACKEND_SERVICE; then
      echo -e "${GREEN}Backend rollback successful${NC}"
    else
      echo -e "${RED}Backend health check failed after rollback${NC}"
      exit 1
    fi
  else
    echo -e "${RED}Backend rollback failed${NC}"
    exit 1
  fi

  # Rollback frontend
  if rollback_service $FRONTEND_SERVICE; then
    if verify_health $FRONTEND_SERVICE; then
      echo -e "${GREEN}Frontend rollback successful${NC}"
    else
      echo -e "${RED}Frontend health check failed after rollback${NC}"
      exit 1
    fi
  else
    echo -e "${RED}Frontend rollback failed${NC}"
    exit 1
  fi

  echo -e "${GREEN}Rollback completed successfully!${NC}"
}

# Execute main function
main
