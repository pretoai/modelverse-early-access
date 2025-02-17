#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Cost constants (in USD)
# Cloud Run costs
CLOUD_RUN_REQUESTS_PER_MILLION=0.40
CLOUD_RUN_MEMORY_PER_GB_SECOND=0.00000240
CLOUD_RUN_CPU_PER_CORE_SECOND=0.00002400

# Cloud Storage costs
STORAGE_PER_GB_MONTH=0.020
STORAGE_CLASS_A_OPS_PER_10K=0.05
STORAGE_CLASS_B_OPS_PER_10K=0.004
STORAGE_EGRESS_PER_GB=0.12

# Cloud SQL costs
DB_F1_MICRO_HOUR=0.0105
DB_G1_SMALL_HOUR=0.0315
STORAGE_PER_GB_MONTH_SQL=0.17

# Cloud CDN costs
CDN_EGRESS_PER_GB=0.075
CDN_CACHE_FILL_PER_GB=0.12

# Estimated usage patterns
calculate_costs() {
    local ENV=$1
    local MONTHLY_ACTIVE_USERS=$2
    local REQUESTS_PER_USER=$3
    
    echo -e "${BLUE}Calculating costs for ${ENV} environment${NC}"
    echo "Estimated Monthly Active Users: $MONTHLY_ACTIVE_USERS"
    echo "Average Requests per User: $REQUESTS_PER_USER"
    echo "----------------------------------------"

    # Calculate Cloud Run costs
    local TOTAL_REQUESTS=$(($MONTHLY_ACTIVE_USERS * $REQUESTS_PER_USER))
    local MILLION_REQUESTS=$(echo "scale=3; $TOTAL_REQUESTS/1000000" | bc)
    local CLOUD_RUN_REQUEST_COST=$(echo "scale=2; $MILLION_REQUESTS * $CLOUD_RUN_REQUESTS_PER_MILLION" | bc)
    
    # Estimate memory and CPU costs
    local AVG_REQUEST_DURATION_MS=200
    local TOTAL_COMPUTE_HOURS=$(echo "scale=2; ($TOTAL_REQUESTS * $AVG_REQUEST_DURATION_MS)/(1000 * 3600)" | bc)
    
    if [ "$ENV" = "production" ]; then
        local MEMORY_GB=0.5
        local MIN_INSTANCES=1
    else
        local MEMORY_GB=0.25
        local MIN_INSTANCES=0
    fi
    
    local MEMORY_COST=$(echo "scale=2; $TOTAL_COMPUTE_HOURS * 3600 * $MEMORY_GB * $CLOUD_RUN_MEMORY_PER_GB_SECOND" | bc)
    local CPU_COST=$(echo "scale=2; $TOTAL_COMPUTE_HOURS * 3600 * $CLOUD_RUN_CPU_PER_CORE_SECOND" | bc)
    
    # Calculate minimum instance costs
    local MIN_INSTANCE_HOURS=$(( $MIN_INSTANCES * 730 ))
    local MIN_MEMORY_COST=$(echo "scale=2; $MIN_INSTANCE_HOURS * 3600 * $MEMORY_GB * $CLOUD_RUN_MEMORY_PER_GB_SECOND" | bc)
    local MIN_CPU_COST=$(echo "scale=2; $MIN_INSTANCE_HOURS * 3600 * $CLOUD_RUN_CPU_PER_CORE_SECOND" | bc)
    
    # Calculate storage costs
    local STORAGE_SIZE=10 # GB
    local STORAGE_COST=$(echo "scale=2; $STORAGE_SIZE * $STORAGE_PER_GB_MONTH" | bc)
    
    # Calculate database costs
    if [ "$ENV" = "production" ]; then
        local DB_COST=$(echo "scale=2; 730 * $DB_G1_SMALL_HOUR" | bc)
    else
        local DB_COST=$(echo "scale=2; 730 * $DB_F1_MICRO_HOUR" | bc)
    fi
    
    # Calculate CDN costs (production only)
    if [ "$ENV" = "production" ]; then
        local ESTIMATED_CDN_GB=50
        local CDN_COST=$(echo "scale=2; $ESTIMATED_CDN_GB * $CDN_EGRESS_PER_GB" | bc)
    else
        local CDN_COST=0
    fi
    
    # Total costs
    local TOTAL_CLOUD_RUN_COST=$(echo "scale=2; $CLOUD_RUN_REQUEST_COST + $MEMORY_COST + $CPU_COST + $MIN_MEMORY_COST + $MIN_CPU_COST" | bc)
    local TOTAL_COST=$(echo "scale=2; $TOTAL_CLOUD_RUN_COST + $STORAGE_COST + $DB_COST + $CDN_COST" | bc)
    
    echo -e "${GREEN}Cost Breakdown:${NC}"
    echo "Cloud Run Costs:"
    echo "  - Request Cost: \$${CLOUD_RUN_REQUEST_COST}"
    echo "  - Memory Cost: \$${MEMORY_COST}"
    echo "  - CPU Cost: \$${CPU_COST}"
    echo "  - Minimum Instance Cost: \$$(echo "scale=2; $MIN_MEMORY_COST + $MIN_CPU_COST" | bc)"
    echo "Storage Cost: \$${STORAGE_COST}"
    echo "Database Cost: \$${DB_COST}"
    [ "$ENV" = "production" ] && echo "CDN Cost: \$${CDN_COST}"
    echo -e "${YELLOW}Total Estimated Monthly Cost: \$${TOTAL_COST}${NC}"
    echo "----------------------------------------"
}

# Calculate for both environments
echo -e "${BLUE}Cost Estimation for ModelVerse Landing Page${NC}"
echo "========================================="

# Staging Environment (lower traffic)
calculate_costs "staging" 100 50

# Production Environment (higher traffic)
calculate_costs "production" 1000 100

echo -e "${YELLOW}Notes:${NC}"
echo "1. These are rough estimates based on typical usage patterns"
echo "2. Actual costs may vary based on real usage"
echo "3. Free tier credits are not included in these calculations"
echo "4. Network egress costs may vary based on actual traffic"
echo "5. Consider setting up budget alerts at 80% of these estimates"

# Recommend budget alert
RECOMMENDED_BUDGET=$(echo "scale=2; $TOTAL_COST * 1.2" | bc)
echo -e "${GREEN}Recommended Monthly Budget Alert: \$${RECOMMENDED_BUDGET}${NC}"
