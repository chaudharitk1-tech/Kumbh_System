#!/bin/bash

# Kumbh Sahayak Deployment Script
set -e

echo "🚀 Starting Kumbh Sahayak Deployment..."

# Load environment variables
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | xargs)
else
    echo "❌ .env file not found!"
    exit 1
fi

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[✓]${NC} $1"
}

print_error() {
    echo -e "${RED}[✗]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[!]${NC} $1"
}

# Check dependencies
check_dependencies() {
    print_status "Checking dependencies..."
    
    # Check Docker
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed!"
        exit 1
    fi
    
    # Check Docker Compose
    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed!"
        exit 1
    fi
    
    # Check Node.js for backend
    if ! command -v node &> /dev/null; then
        print_warning "Node.js is not installed (required for local development)"
    fi
    
    # Check Python for AI services
    if ! command -v python3 &> /dev/null; then
        print_warning "Python 3 is not installed (required for AI services)"
    fi
    
    print_status "All dependencies are available"
}

# Build services
build_services() {
    print_status "Building Docker images..."
    
    # Build backend
    print_status "Building backend..."
    docker build -t kumbh-backend:latest ./backend
    
    # Build AI services
    print_status "Building NLP service..."
    docker build -t kumbh-nlp-service:latest ./ai-services/nlp-service
    
    print_status "Building routing service..."
    docker build -t kumbh-routing-service:latest ./ai-services/routing-service
    
    # Build frontend
    print_status "Building frontend..."
    docker build -t kumbh-frontend:latest ./frontend
    
    print_status "All images built successfully"
}

# Initialize database
init_database() {
    print_status "Initializing database..."
    
    # Wait for MongoDB to be ready
    for i in {1..30}; do
        if docker-compose exec -T mongodb mongosh --eval "db.adminCommand('ping')" &> /dev/null; then
            print_status "MongoDB is ready"
            break
        fi
        if [ $i -eq 30 ]; then
            print_error "MongoDB failed to start"
            exit 1
        fi
        sleep 2
    done
    
    # Run initialization script
    docker-compose exec -T mongodb mongosh -u admin -p $MONGO_PASSWORD --authenticationDatabase admin kumbh_sahayak /docker-entrypoint-initdb.d/init-mongo.js
    
    print_status "Database initialized"
}

# Run migrations
run_migrations() {
    print_status "Running database migrations..."
    
    # Run backend migrations
    docker-compose exec -T backend npm run migrate
    
    print_status "Migrations completed"
}

# Deploy services
deploy_services() {
    print_status "Deploying services..."
    
    # Start all services
    docker-compose up -d
    
    # Wait for services to be healthy
    print_status "Waiting for services to be healthy..."
    
    services=("backend" "nlp-service" "frontend")
    for service in "${services[@]}"; do
        for i in {1..30}; do
            if docker-compose ps | grep "$service" | grep -q "Up (healthy)"; then
                print_status "$service is healthy"
                break
            fi
            if [ $i -eq 30 ]; then
                print_warning "$service health check timeout"
            fi
            sleep 2
        done
    done
    
    print_status "All services deployed successfully"
}

# Run tests
run_tests() {
    print_status "Running tests..."
    
    # Run backend tests
    docker-compose exec -T backend npm test
    
    # Run AI service tests
    docker-compose exec -T nlp-service python -m pytest tests/
    
    print_status "All tests passed"
}

# Show deployment info
show_info() {
    echo ""
    echo "========================================="
    echo "🚀 KUMBH SAHAYAK DEPLOYMENT COMPLETE"
    echo "========================================="
    echo ""
    echo "🌐 Frontend: http://localhost"
    echo "🔗 Backend API: http://localhost:5000"
    echo "🧠 AI Service: http://localhost:5001"
    echo "📊 Monitoring: http://localhost:3000 (Grafana)"
    echo ""
    echo "📋 Service Status:"
    docker-compose ps
    echo ""
    echo "📈 Health Checks:"
    echo "  Backend: curl http://localhost:5000/api/health"
    echo "  AI Service: curl http://localhost:5001/health"
    echo ""
    echo "🔧 Useful Commands:"
    echo "  View logs: docker-compose logs -f"
    echo "  Restart: docker-compose restart"
    echo "  Stop: docker-compose down"
    echo "  Update: ./deploy.sh update"
    echo ""
    echo "========================================="
}

# Update deployment
update_deployment() {
    print_status "Updating deployment..."
    
    # Pull latest code
    git pull origin main
    
    # Rebuild and restart
    build_services
    docker-compose down
    deploy_services
    run_tests
    
    print_status "Deployment updated successfully"
}

# Main deployment flow
main() {
    case "$1" in
        "update")
            update_deployment
            ;;
        "test")
            run_tests
            ;;
        "info")
            show_info
            ;;
        *)
            check_dependencies
            build_services
            deploy_services
            init_database
            run_migrations
            run_tests
            show_info
            ;;
    esac
}

# Run main function
main "$@"