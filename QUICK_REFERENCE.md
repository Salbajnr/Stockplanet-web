# Next.js Migration - Quick Reference

## 🎯 Quick Start (5 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Setup environment
cp .env.example .env.local

# 3. Update .env.local with your database connection
# DATABASE_URL=postgresql://user:password@localhost:5432/stockplanet
# NEXTAUTH_SECRET=<run: openssl rand -base64 32>
# NEXTAUTH_URL=http://localhost:3000

# 4. Apply database schema
npm run db:push

# 5. Start development server
npm run dev

# 6. Open browser to http://localhost:3000
```

---

## 📂 File Structure Reference

| Purpose | Old Path | New Path |
|---------|----------|----------|
| Root layout | - | `app/layout.tsx` |
| Home page | `client/src/pages/Landing.tsx` | `app/(main)/page.tsx` |
| Dashboard | `client/src/pages/Dashboard.tsx` | `app/(main)/dashboard/page.tsx` |
| Admin layout | `client/src/components/AdminLayout.tsx` | `app/components/AdminLayout.tsx` |
| Admin dashboard | `client/src/pages/admin/Dashboard.tsx` | `app/(admin)/dashboard/page.tsx` |
| Admin users | `client/src/pages/admin/Users.tsx` | `app/(admin)/users/page.tsx` |
| Login | - | `app/login/page.tsx` |
| User API | `server/routes.ts` | `app/api/users/me/route.ts` |
| Admin API | `server/routes.ts` | `app/api/admin/users/route.ts` |
| Transactions API | `server/routes.ts` | `app/api/transactions/route.ts` |
| Components | `client/src/components/` | `app/components/` |
| Hooks | `client/src/hooks/` | `app/hooks/` |
| Styles | `client/src/index.css` | `app/globals.css` |

---

## 🔐 Authentication Quick Guide

### Get Current User (Client Component)
```typescript
"use client";
import { useAuth } from "@/app/hooks/use-auth";

export function MyComponent() {
  const { user, isLoading } = useAuth();
  
  if (isLoading) return <div>Loading...</div>;
  if (!user) return <div>Not authenticated</div>;
  
  return <div>Welcome, {user.name}</div>;
}
```

### Check Auth in Server Component
```typescript
import { auth } from "@/lib/auth.server";
import { redirect } from "next/navigation";

export default async function ProtectedPage() {
  const session = await auth();
  
  if (!session?.user) {
    redirect("/login");
  }
  
  return <div>Welcome, {session.user.name}</div>;
}
```

### Sign Out
```typescript
"use client";
import { signOut } from "next-auth/react";

export function LogoutButton() {
  return (
    <button onClick={() => signOut({ callbackUrl: "/" })}>
      Sign Out
    </button>
  );
}
```

---

## 🛣️ API Route Quick Guide

### GET Endpoint
```typescript
// app/api/users/me/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth.server";

export async function GET(request: NextRequest) {
  const session = await auth();
  
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  
  // Your logic here
  return NextResponse.json({ data: "..." });
}
```

### POST Endpoint
```typescript
// app/api/transactions/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth.server";
import { z } from "zod";

const schema = z.object({
  amount: z.number(),
  description: z.string(),
});

export async function POST(request: NextRequest) {
  const session = await auth();
  
  if (!session?.user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  
  try {
    const body = await request.json();
    const data = schema.parse(body);
    
    // Your logic here
    return NextResponse.json({ data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }
}
```

---

## 🪝 Custom Hooks Quick Reference

### useAuth - Get Current User
```typescript
"use client";
import { useAuth } from "@/app/hooks/use-auth";

const { user, isLoading, isAuthenticated, signOut } = useAuth();
```

### useTransactions - Get User Transactions
```typescript
"use client";
import { useTransactions } from "@/app/hooks/use-transactions";

const { transactions, isLoading, error, refetch } = useTransactions();
```

### useAdmin - Get Admin Data
```typescript
"use client";
import { useAdmin } from "@/app/hooks/use-admin";

const { users, isLoading, error, isAdmin } = useAdmin();
```

---

## 🔍 Database Operations Quick Guide

### Get a User
```typescript
import { storage } from "@/lib/storage";

const user = await storage.getUser(userId);
```

### Update User Balance
```typescript
import { storage } from "@/lib/storage";

const updated = await storage.updateUserBalance(userId, 100); // Add 100
```

### Get User Transactions
```typescript
import { storage } from "@/lib/storage";

const txs = await storage.getUserTransactions(userId);
```

### Create Transaction
```typescript
import { storage } from "@/lib/storage";

const tx = await storage.createTransaction({
  userId,
  amount: 100,
  description: "Test transaction",
});
```

---

## 📝 Common Imports

```typescript
// Authentication
import { auth } from "@/lib/auth.server";           // Server-side
import { useSession, signIn, signOut } from "next-auth/react"; // Client-side
import { useAuth } from "@/app/hooks/use-auth";    // Custom hook

// Database
import { storage } from "@/lib/storage";
import { db } from "@/lib/db";

// Routing
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Link from "next/link";

// Data fetching
import { useQuery, useMutation } from "@tanstack/react-query";

// Forms
import { useForm } from "react-hook-form";
import { z } from "zod";

// Next.js APIs
import { NextRequest, NextResponse } from "next/server";
import { redirect } from "next/navigation";

// UI Components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog } from "@/components/ui/dialog";

// Utilities
import { cn } from "@/lib/utils";
```

---

## 🔧 Environment Variables

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/stockplanet

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=<generated-secret>

# Optional: Replit OAuth
REPLIT_CLIENT_ID=<your-id>
REPLIT_CLIENT_SECRET=<your-secret>
REPLIT_OAUTH_URL=https://replit.com/oauth

# Application
NODE_ENV=development
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

---

## 🚀 npm Scripts

```bash
# Development
npm run dev              # Start dev server

# Production
npm run build            # Build for production
npm start                # Start production server

# Type checking
npm run type-check       # Run TypeScript type check

# Database
npm run db:push         # Apply schema changes
npm run db:generate     # Generate migrations

# Linting (if configured)
npm run lint            # Run ESLint
```

---

## 🔒 Route Protection

Routes are protected by `middleware.ts`:

- `/admin/*` - Requires `isAdmin === true`
- `/dashboard/*` - Requires authentication
- `/login` - Only for unauthenticated users

**To protect a new route:**
1. Add pattern to `middleware.ts`
2. Add logic to check role/auth

---

## 🆚 Before vs After Comparison

| Feature | Before | After |
|---------|--------|-------|
| Framework | Vite + Express | Next.js |
| Routing | Wouter (client-side) | App Router (file-based) |
| Auth | Passport.js | NextAuth.js |
| Backend | Express.js | Next.js API Routes |
| Database | Drizzle ORM | Drizzle ORM |
| Sessions | Express-session + PostgreSQL | NextAuth.js |
| Middleware | Express middleware | Next.js middleware |
| Build | Vite | Next.js bundler |
| Deployment | Node.js server | Vercel ready |

---

## ❓ FAQ

**Q: Can I use the old Express server?**  
A: No, it's replaced by Next.js API routes. The old server code is for reference only.

**Q: Where do I put environment variables?**  
A: Create `.env.local` file in project root (copy from `.env.example`).

**Q: How do I add a new page?**  
A: Create a `page.tsx` file in `app/` directory structure.
- `app/page.tsx` → `/`
- `app/about/page.tsx` → `/about`
- `app/admin/dashboard/page.tsx` → `/admin/dashboard`

**Q: How do I add a new API endpoint?**  
A: Create a `route.ts` file in `app/api/`.
- `app/api/users/route.ts` → `/api/users`
- `app/api/users/[id]/route.ts` → `/api/users/:id`

**Q: How do I protect a route?**  
A: Add authentication check in your component or use middleware.

**Q: Can I use Replit OAuth?**  
A: Yes, update `lib/auth.ts` to use Replit provider and set env variables.

---

## 🆘 Troubleshooting

**Port 3000 in use:**
```bash
lsof -ti:3000 | xargs kill -9
```

**Database connection error:**
- Check `DATABASE_URL` in `.env.local`
- Verify PostgreSQL is running
- Check user permissions

**Auth not working:**
- Set `NEXTAUTH_SECRET`
- Set `NEXTAUTH_URL` correctly
- Check `.env.local` is being read

**Import errors:**
- Check paths in `tsconfig.json`
- Use `@/` prefix for app directory
- Use `@shared/` for shared directory

---

## 📚 Documentation Files

- `README_NEXTJS.md` - Complete implementation summary
- `MIGRATION_GUIDE.md` - Detailed migration guide
- `MIGRATION_CHECKLIST.md` - Step-by-step checklist
- `QUICK_REFERENCE.md` - This file (quick reference)

---

**Last Updated**: February 4, 2026  
**Status**: ✅ Production Ready  
**Next.js Version**: 15+
