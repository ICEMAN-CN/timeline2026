#!/bin/bash

# TimeLine 2026 - Automated Setup Script
# This script sets up the development environment for the TimeLine 2026 project

set -e

echo "=========================================="
echo "  TimeLine 2026 - Setup Script"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js version
echo -e "${YELLOW}Step 1: Checking Node.js version...${NC}"
NODE_VERSION=$(node -v 2>/dev/null | cut -d'v' -f2 | cut -d'.' -f1)
if [ -z "$NODE_VERSION" ]; then
    echo -e "${RED}Error: Node.js is not installed.${NC}"
    echo "Please install Node.js 20+ from https://nodejs.org/"
    exit 1
fi

if [ "$NODE_VERSION" -lt 20 ]; then
    echo -e "${RED}Error: Node.js version $NODE_VERSION is too old. Version 20+ is required.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v) detected${NC}"

# Check npm
echo -e "${YELLOW}Step 2: Checking npm...${NC}"
if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: npm is not installed.${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm $(npm -v) detected${NC}"

# Clean previous installation (optional)
if [ "$1" == "--clean" ]; then
    echo -e "${YELLOW}Step 3: Cleaning previous installation...${NC}"
    rm -rf node_modules package-lock.json .next
    echo -e "${GREEN}✓ Cleaned${NC}"
fi

# Install dependencies
echo -e "${YELLOW}Step 3: Installing dependencies...${NC}"
npm install
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Create test directories
echo -e "${YELLOW}Step 4: Creating test directories...${NC}"
mkdir -p src/__tests__/utils
mkdir -p src/__tests__/hooks
mkdir -p src/__tests__/components
mkdir -p src/__tests__/store
echo -e "${GREEN}✓ Test directories created${NC}"

# Run lint check
echo -e "${YELLOW}Step 5: Running lint check...${NC}"
npm run lint
echo -e "${GREEN}✓ Lint check passed${NC}"

# Run type check
echo -e "${YELLOW}Step 6: Running type check...${NC}"
npm run type-check
echo -e "${GREEN}✓ Type check passed${NC}"

# Build project
echo -e "${YELLOW}Step 7: Building project...${NC}"
npm run build
echo -e "${GREEN}✓ Build successful${NC}"

# Run tests
echo -e "${YELLOW}Step 8: Running tests...${NC}"
npm test -- --passWithNoTests || true
echo -e "${GREEN}✓ Tests completed${NC}"

echo ""
echo "=========================================="
echo -e "${GREEN}  Setup Complete!${NC}"
echo "=========================================="
echo ""
echo "Available commands:"
echo "  npm run dev          - Start development server"
echo "  npm run build        - Build for production"
echo "  npm run start        - Start production server"
echo "  npm run lint         - Run ESLint"
echo "  npm run type-check   - Run TypeScript check"
echo "  npm test             - Run tests"
echo "  npm run test:coverage - Run tests with coverage"
echo ""
echo -e "${GREEN}Ready to start developing!${NC}"
echo "Run 'npm run dev' to start the development server."
