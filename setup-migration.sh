#!/bin/bash

# Next.js Migration Setup Script
# This script helps complete the remaining migration tasks

set -e

echo "🚀 Starting Next.js Migration Setup..."
echo ""

# 1. Install dependencies
echo "📦 Installing dependencies..."
npm install

# 2. Setup environment
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local template..."
    cat > .env.local << 'EOF'
# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/stockplanet

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here

# Replit OAuth (optional)
REPLIT_CLIENT_ID=your-replit-client-id
REPLIT_CLIENT_SECRET=your-replit-client-secret
REPLIT_OAUTH_URL=https://replit.com/oauth

# Application
NODE_ENV=development
EOF
    echo "✅ Created .env.local (update with your actual values)"
else
    echo "✅ .env.local already exists"
fi

# 3. Type check
echo ""
echo "🔍 Running type check..."
npm run type-check || echo "⚠️  Type check warnings (may be expected during migration)"

echo ""
echo "✅ Migration setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Copy remaining components from client/src/components/ to app/components/"
echo "2. Copy remaining hooks from client/src/hooks/ to app/hooks/"
echo "3. Update .env.local with your database credentials"
echo "4. Run 'npm run dev' to start the development server"
echo "5. Test all authentication flows and API endpoints"
echo ""
echo "📚 See MIGRATION_GUIDE.md for detailed information"
