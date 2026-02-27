#!/bin/bash

# TimeLine 2026 - Development Environment Setup Script
# This script initializes the development environment for the Timeline 2026 project

set -e  # Exit on error

echo "🚀 Setting up TimeLine 2026 development environment..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 20+ from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install Node.js which includes npm."
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo "📦 Initializing Next.js project..."

    # Create Next.js project with TypeScript, Tailwind, ESLint
    npm create next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes

    echo "✅ Next.js project initialized"
else
    echo "✅ package.json already exists, skipping initialization"
fi

echo ""
echo "📥 Installing dependencies..."

# Install core dependencies
npm install --silent

# Install additional dependencies
echo "📥 Installing additional dependencies..."

# State management
npm install --silent zustand

# Icons
npm install --silent lucide-react

# Animations
npm install --silent framer-motion

# Date utilities (if needed beyond native Date)
npm install --silent date-fns

echo "✅ Dependencies installed"
echo ""

# Create directory structure
echo "📁 Creating project structure..."

mkdir -p src/components/layout
mkdir -p src/components/events
mkdir -p src/components/common
mkdir -p src/components/modals
mkdir -p src/hooks
mkdir -p src/store
mkdir -p src/data
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/__tests__/utils
mkdir -p src/__tests__/hooks
mkdir -p src/__tests__/components
mkdir -p src/__tests__/store

echo "✅ Directory structure created"
echo ""

# Check if .env.local exists, if not create template
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local template..."
    cat > .env.local << EOF
# TimeLine 2026 Environment Variables

# No API keys required for this project
# All data is stored locally in the browser

# Next.js
NEXT_PUBLIC_APP_NAME=TimeLine 2026
NEXT_PUBLIC_APP_URL=http://localhost:3000
EOF
    echo "✅ .env.local created"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "🎨 Setting up Tailwind CSS configuration..."

# Ensure tailwind.config.ts exists with proper theme configuration
if [ ! -f "tailwind.config.ts" ]; then
    cat > tailwind.config.ts << 'EOF'
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3B82F6",
          light: "#60A5FA",
          dark: "#1D4ED8",
        },
        accent: {
          DEFAULT: "#EF4444",
          light: "#F87171",
        },
        success: "#10B981",
      },
    },
  },
  plugins: [],
};
export default config;
EOF
    echo "✅ tailwind.config.ts created"
else
    echo "✅ tailwind.config.ts already exists"
fi

echo ""
echo "🔧 Running TypeScript type check..."
npx tsc --noEmit || echo "⚠️  TypeScript check has errors (expected during initial setup)"
echo ""

echo "🎉 Setup complete!"
echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "  TimeLine 2026 - Development Environment Ready"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "📝 Available commands:"
echo ""
echo "  🚀 Start development server:"
echo "     npm run dev"
echo ""
echo "  🔨 Build for production:"
echo "     npm run build"
echo ""
echo "  🧪 Run tests:"
echo "     npm run test"
echo ""
echo "  📊 Run tests with coverage:"
echo "     npm run test:coverage"
echo ""
echo "  🔍 Run linting:"
echo "     npm run lint"
echo ""
echo "  ✨ Fix linting issues:"
echo "     npm run lint -- --fix"
echo ""
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "🌐 Development server will be available at: http://localhost:3000"
echo ""
echo "📖 Next steps:"
echo "  1. Review the project structure"
echo "  2. Check app_spec.txt for detailed requirements"
echo "  3. Start implementing features from feature_list.json"
echo "  4. Run tests as you develop to ensure quality"
echo ""
echo "Happy coding! 🎨✨"
echo ""

# Optional: Ask if user wants to start dev server
read -p "🚀 Do you want to start the development server now? (y/N) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🚀 Starting development server..."
    npm run dev
fi
