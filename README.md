# Stockplanet-web: Next.js App Router 🚀

> Successfully migrated from Vite + Express to Next.js with App Router
> 
> **Status**: ✅ Ready for Development | Last Updated: February 4, 2026

---

## 📋 Quick Navigation

### 🎯 I want to get started RIGHT NOW
→ **[START_HERE.md](START_HERE.md)** (5 min)

### 📚 I want comprehensive guides
→ **[DOCS_INDEX.md](DOCS_INDEX.md)** (All documentation)

### ⚡ I need quick code examples
→ **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** (Cheat sheet)

### 🏗️ I want to understand the architecture
→ **[ARCHITECTURE.md](ARCHITECTURE.md)** (Diagrams & flows)

### 📊 I want project details
→ **[FILES_SUMMARY.md](FILES_SUMMARY.md)** (Statistics & summary)

---

## 🚀 5-Minute Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env.local
# Edit .env.local with DATABASE_URL and NEXTAUTH_SECRET

# 3. Apply database schema
npm run db:push

# 4. Start development
npm run dev

# 5. Open browser
# Visit http://localhost:3000
```

---

## 📁 What's New

### Framework
- ✅ **Next.js 15+** - Unified framework (frontend + backend)
- ✅ **App Router** - Modern file-based routing
- ✅ **NextAuth.js v5** - Industry-standard authentication
- ✅ **API Routes** - No more Express!

### What's the Same
- ✅ **PostgreSQL Database** - Same database
- ✅ **Drizzle ORM** - Same ORM
- ✅ **Tailwind CSS** - Same styling
- ✅ **Shadcn/ui** - Same components

---

## 🎯 Key Features

### Authentication
- ✅ NextAuth.js with Credentials Provider
- ✅ Session-based authentication
- ✅ Protected routes & API endpoints
- ✅ Admin role verification
- ✅ Middleware-based route protection

### Pages
- ✅ Home page (`/`)
- ✅ User dashboard (`/dashboard`)
- ✅ Login page (`/login`)
- ✅ Admin dashboard (`/admin`)
- ✅ User management (`/admin/users`)

### API Routes
- ✅ `GET /api/users/me` - Current user
- ✅ `GET /api/admin/users` - List users
- ✅ `POST /api/admin/users/:id/adjust` - Adjust balance
- ✅ `GET/POST /api/transactions` - Transactions

### Database
- ✅ Users table with profiles & balances
- ✅ Transactions table for history
- ✅ Drizzle ORM for type-safe queries

---

## 📚 Documentation Files

| File | Purpose | Read Time |
|------|---------|-----------|
| [START_HERE.md](START_HERE.md) | Quick start guide | 5 min |
| [QUICK_REFERENCE.md](QUICK_REFERENCE.md) | Code examples & snippets | 3 min |
| [README_NEXTJS.md](README_NEXTJS.md) | Implementation details | 15 min |
| [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md) | Detailed migration | 20 min |
| [MIGRATION_CHECKLIST.md](MIGRATION_CHECKLIST.md) | Task checklist | 10 min |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Architecture diagrams | 10 min |
| [DOCS_INDEX.md](DOCS_INDEX.md) | Documentation index | 5 min |
| [FILES_SUMMARY.md](FILES_SUMMARY.md) | Files & statistics | 5 min |

---

## 🛠️ Tech Stack

```
Frontend
├── React 18+
├── Next.js 15+ (App Router)
├── TypeScript
├── Tailwind CSS
├── Shadcn/ui Components
└── Framer Motion

Backend
├── Next.js API Routes
├── NextAuth.js v5
├── PostgreSQL
├── Drizzle ORM
└── Zod Validation

Data & State
├── TanStack React Query
├── React Hook Form
└── Zod

DevTools
├── TypeScript
├── Git
└── npm/package manager
```

---

## 📦 Project Structure

```
app/                 # Next.js App Router
├── api/             # API routes
├── (main)/          # Main pages
├── (admin)/         # Admin pages
├── components/      # React components
├── hooks/           # Custom hooks
└── lib/             # Utilities

lib/                 # Root utilities
shared/              # Shared code
public/              # Static files
middleware.ts        # Auth middleware
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for detailed structure.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- PostgreSQL (running and accessible)
- npm or yarn

### Environment Setup
```bash
# Create environment file
cp .env.example .env.local

# Add your values:
# DATABASE_URL=postgresql://user:password@host:5432/stockplanet
# NEXTAUTH_SECRET=<generate with: openssl rand -base64 32>
# NEXTAUTH_URL=http://localhost:3000
```

### Installation
```bash
# Install dependencies
npm install

# Apply database schema
npm run db:push

# Start development server
npm run dev
```

### Verify Setup
```bash
# Type checking
npm run type-check

# Build for production
npm run build

# Start production server
npm start
```

---

## 📖 Common Tasks

### Add a New Page
1. Create file: `app/my-page/page.tsx`
2. Export React component
3. Page automatically available at `/my-page`

### Add a New API Route
1. Create file: `app/api/endpoint/route.ts`
2. Export GET/POST/PUT/DELETE functions
3. Route automatically available at `/api/endpoint`

### Add a New Component
1. Create file: `app/components/MyComponent.tsx`
2. Mark with `"use client"` if interactive
3. Import and use in pages

### Add a New Hook
1. Create file: `app/hooks/useMyHook.ts`
2. Mark with `"use client"` (for client use)
3. Import and use in components

See [QUICK_REFERENCE.md](QUICK_REFERENCE.md) for code examples.

---

## 🔐 Authentication

### Sign In
```typescript
import { signIn } from "next-auth/react";

await signIn("credentials", {
  id: userId,
  callbackUrl: "/dashboard"
});
```

### Get Session (Client)
```typescript
import { useSession } from "next-auth/react";

const { data: session } = useSession();
```

### Get Session (Server)
```typescript
import { auth } from "@/lib/auth.server";

const session = await auth();
if (!session?.user) redirect("/login");
```

### Sign Out
```typescript
import { signOut } from "next-auth/react";

await signOut({ callbackUrl: "/" });
```

---

## 📊 npm Scripts

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm start                # Start production server
npm run type-check       # Run TypeScript type check
npm run db:push          # Apply database schema
npm run db:generate      # Generate migrations
npm run lint             # Run linter (if configured)
```

---

## 🔐 Environment Variables

Required for development:

```env
# Database (PostgreSQL)
DATABASE_URL=postgresql://user:password@localhost:5432/stockplanet

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<generated-secret>

# Optional: Replit OAuth
REPLIT_CLIENT_ID=...
REPLIT_CLIENT_SECRET=...
REPLIT_OAUTH_URL=https://replit.com/oauth

# Application
NODE_ENV=development
```

Generate `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

---

## 🔍 Troubleshooting

### Database Connection Failed
```bash
# Check DATABASE_URL in .env.local
# Ensure PostgreSQL is running
# Verify user permissions
# Test connection: npm run db:push
```

### Auth Not Working
```bash
# Set NEXTAUTH_SECRET in .env.local
# Set NEXTAUTH_URL to your domain
# Check NextAuth error logs
# Verify database connection
```

### Port 3000 Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Import Errors
```bash
# Check tsconfig.json paths
# Use @/ prefix for app directory
# Use @shared/ for shared directory
# Run: npm run type-check
```

See [MIGRATION_CHECKLIST.md](MIGRATION_CHECKLIST.md) for more solutions.

---

## 📚 Learning Resources

### Official Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [NextAuth.js Docs](https://authjs.dev/)
- [Drizzle ORM Docs](https://orm.drizzle.team/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

### Components & UI
- [Shadcn/ui](https://ui.shadcn.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide Icons](https://lucide.dev/)

### Data & Forms
- [React Hook Form](https://react-hook-form.com/)
- [Zod Validation](https://zod.dev/)
- [TanStack React Query](https://tanstack.com/query/latest)

---

## 🤝 Contributing

This is a migrated Next.js project. When adding features:

1. ✅ Keep code TypeScript-strict
2. ✅ Follow Next.js best practices
3. ✅ Use Server Components by default
4. ✅ Add `"use client"` only when needed
5. ✅ Use Drizzle ORM for database
6. ✅ Add Zod validation for inputs
7. ✅ Document API endpoints
8. ✅ Write unit tests if possible

---

## 📝 Migration History

### From
- Framework: Vite + Express
- Frontend: React with Wouter routing
- Backend: Express.js server
- Auth: Passport.js + Express Sessions
- Build: Vite bundler

### To
- Framework: Next.js with App Router
- Frontend: React Server Components + Client
- Backend: Next.js API Routes
- Auth: NextAuth.js v5
- Build: Next.js bundler

**Migration Status**: ✅ Complete (Feb 4, 2026)

---

## 🎯 Next Steps

1. **Setup Environment** (5 min)
   - Copy `.env.example` to `.env.local`
   - Add database credentials

2. **Initialize Database** (2 min)
   - Run `npm run db:push`

3. **Start Development** (1 min)
   - Run `npm run dev`

4. **Test Everything** (10 min)
   - Verify all pages load
   - Test authentication
   - Test API endpoints

5. **Build Features** (Ongoing)
   - Add new pages
   - Add new components
   - Extend functionality

---

## 🆘 Need Help?

### Documentation
1. **Quick Start**: [START_HERE.md](START_HERE.md)
2. **Examples**: [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
3. **Details**: [README_NEXTJS.md](README_NEXTJS.md)
4. **Navigation**: [DOCS_INDEX.md](DOCS_INDEX.md)
5. **Architecture**: [ARCHITECTURE.md](ARCHITECTURE.md)

### Common Issues
→ See [MIGRATION_CHECKLIST.md](MIGRATION_CHECKLIST.md#-troubleshooting)

### Code Examples
→ See [QUICK_REFERENCE.md](QUICK_REFERENCE.md)

---

## ✨ Key Improvements Over Previous Setup

| Aspect | Before | After |
|--------|--------|-------|
| **Framework** | Vite + Express | Next.js |
| **Performance** | Client-side routing | Server Components |
| **Routing** | Wouter (external) | App Router (built-in) |
| **Auth** | Passport + Sessions | NextAuth.js |
| **API** | Express middleware | Next.js API Routes |
| **Deployment** | Node.js server | Vercel-ready |
| **DX** | Dual setup | Unified framework |
| **Bundle Size** | Larger | Optimized |

---

## 📄 License

MIT

---

## 👥 Team

Migrated: February 4, 2026

---

## 🎉 Summary

Your Stockplanet-web application is now running on **Next.js with App Router** - a modern, production-ready setup!

### Status
- ✅ Framework migration complete
- ✅ All pages converted
- ✅ All API routes created
- ✅ Authentication configured
- ✅ Documentation complete
- ⏳ Your local setup (5 minutes)

### Start Now
```bash
npm install
cp .env.example .env.local
# Edit .env.local
npm run db:push
npm run dev
```

Visit: **http://localhost:3000**

---

**Happy coding! 🚀**

For more details, see the comprehensive documentation files in this repository.
