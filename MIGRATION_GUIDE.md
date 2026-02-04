# Next.js App Router Migration Guide

## Overview
This project has been converted from a Vite + Express setup to **Next.js with App Router**. The migration maintains all existing functionality while adopting Next.js standards and best practices.

## Key Changes

### Directory Structure

#### Before (Vite + Express)
```
client/src/           # React frontend
  ├── App.tsx        # Root routing with Wouter
  ├── pages/         # Page components
  ├── components/    # Reusable components
  ├── hooks/         # Custom hooks
  └── lib/           # Utilities
  
server/              # Express backend
  ├── index.ts       # Server entry
  ├── routes.ts      # API routes
  └── storage.ts     # Database operations
```

#### After (Next.js App Router)
```
app/                  # Next.js App Router
  ├── layout.tsx     # Root layout
  ├── page.tsx       # Home page
  ├── (main)/        # Route group for main pages
  │   └── dashboard/ # Dashboard page
  ├── (admin)/       # Route group for admin pages
  ├── api/           # API routes
  │   ├── auth/      # Authentication
  │   ├── users/     # User endpoints
  │   ├── admin/     # Admin endpoints
  │   └── transactions/ # Transaction endpoints
  ├── components/    # Reusable components
  ├── hooks/         # Custom hooks
  └── lib/           # Utilities & configuration

middleware.ts        # Authentication & routing middleware
lib/                 # Root-level library code
  ├── db.ts         # Database configuration
  ├── storage.ts    # Data access layer
  ├── auth.ts       # Authentication config
  └── auth.server.ts # Next-auth server config
```

## Framework Changes

### 1. **Routing**
- **Before**: Wouter (client-side router)
- **After**: Next.js App Router (file-based routing)

### 2. **Authentication**
- **Before**: Passport.js + Express sessions
- **After**: NextAuth.js v5

### 3. **Server/API**
- **Before**: Express.js server
- **After**: Next.js API Routes (`/app/api/`)

### 4. **Build Tool**
- **Before**: Vite
- **After**: Next.js built-in bundler

## File Mapping

| Old Location | New Location | Changes |
|---|---|---|
| `client/src/App.tsx` | `app/layout.tsx` | Convert from router to layout |
| `client/src/pages/Landing.tsx` | `app/(main)/page.tsx` | Rename & reorganize |
| `client/src/pages/Dashboard.tsx` | `app/(main)/dashboard/page.tsx` | Move to App Router |
| `client/src/pages/admin/*` | `app/(admin)/*` | Route group organization |
| `server/routes.ts` | `app/api/**/route.ts` | Convert to API Routes |
| `server/storage.ts` | `lib/storage.ts` | Move to lib directory |
| `client/src/lib/` | `app/lib/` | Move to app directory |
| `client/src/components/` | `app/components/` | Move to app directory |
| `client/src/hooks/` | `app/hooks/` | Move to app directory |

## NextAuth.js Configuration

The project uses **NextAuth.js v5** for authentication. Key files:

- `lib/auth.ts` - NextAuth configuration
- `lib/auth.server.ts` - Server-side auth utilities
- `app/api/auth/[...nextauth]/route.ts` - API route for NextAuth
- `middleware.ts` - Auth middleware for protected routes

### Usage

```typescript
// Client-side: Get session
const session = await auth();
if (session?.user) {
  // User is authenticated
}

// API Routes: Check authentication
const session = await auth();
if (!session?.user) {
  return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
}
```

## API Routes

All Express routes have been converted to Next.js API routes:

- `GET /api/users/me` - Get current user
- `GET /api/admin/users` - List all users (admin only)
- `POST /api/admin/users/:id/adjust` - Adjust user balance (admin only)
- `GET /api/transactions` - List user's transactions
- `POST /api/transactions` - Create transaction
- `POST /api/auth/signin` - Sign in (NextAuth)
- `POST /api/auth/signout` - Sign out (NextAuth)

## Environment Variables

Create `.env.local` in the root directory:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/stockplanet
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here
REPLIT_CLIENT_ID=your-replit-client-id
REPLIT_CLIENT_SECRET=your-replit-client-secret
```

## Database

- **ORM**: Drizzle ORM (unchanged)
- **Database**: PostgreSQL
- **Migrations**: Run `npm run db:push` to apply schema

### Current Schema

- `users` - User accounts and profiles
- `transactions` - User transactions/activity
- (Sessions table optional with NextAuth)

## Components & Hooks

### UI Components
All shadcn/ui components remain unchanged in `app/components/ui/`. To add new components:

```bash
npx shadcn-ui@latest add button
```

### Custom Hooks
Location: `app/hooks/`

Available hooks:
- `use-auth` - Get current session (client-side)
- `use-mobile` - Responsive design hook
- `use-toast` - Toast notifications
- `use-transactions` - Transaction management
- `use-admin` - Admin-only utilities

## Important Differences

### 1. **Server Components vs Client Components**

Next.js uses Server Components by default. Use `"use client"` directive for interactive components:

```typescript
"use client";

import { useState } from "react";

export function MyComponent() {
  const [state, setState] = useState("");
  // ...
}
```

### 2. **Data Fetching**

- **Server Components**: Can fetch data directly
- **Client Components**: Use `/app/lib/queryClient.ts` with React Query

```typescript
// Server Component
export default async function Page() {
  const data = await fetch("...");
  // ...
}

// Client Component
"use client";
const { data } = useQuery({
  queryKey: ["key"],
  queryFn: async () => {
    const res = await fetch("/api/...");
    return res.json();
  },
});
```

### 3. **Middleware**

Route protection is handled by `middleware.ts`:

```typescript
export function middleware(request: NextRequest) {
  const session = await auth();
  if (!session?.user && isProtectedRoute(request)) {
    return Response.redirect("/login");
  }
}
```

## Migration Checklist

- [x] Project structure converted to App Router
- [x] Configuration files updated (next.config.ts, tsconfig.json)
- [x] NextAuth.js configured
- [x] API routes converted
- [x] Database connection configured
- [x] Middleware for auth protection
- [ ] Copy remaining UI components from `client/src/components/`
- [ ] Copy remaining hooks from `client/src/hooks/`
- [ ] Update component imports to use new paths
- [ ] Test all authentication flows
- [ ] Test API endpoints
- [ ] Deploy to production

## Running the Project

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Type check
npm run type-check

# Database operations
npm run db:push     # Apply schema
npm run db:generate # Generate migrations
```

## Troubleshooting

### Import Errors
Make sure imports use the new paths:
- `@/components/` → components in `app/components/`
- `@/hooks/` → hooks in `app/hooks/`
- `@/lib/` → utilities in `app/lib/`
- `@shared/` → schema and routes in `shared/`

### Authentication Issues
- Ensure `NEXTAUTH_SECRET` is set in `.env.local`
- Check that `NEXTAUTH_URL` matches your domain
- Verify database connection with `DATABASE_URL`

### API Route Errors
- Use `NextRequest` and `NextResponse` from "next/server"
- Always return proper status codes
- Handle errors gracefully

## Next Steps

1. Copy remaining UI components from `client/src/components/ui/`
2. Copy remaining hooks and update their implementations
3. Update all component imports to use new file structure
4. Test all pages and API endpoints
5. Configure authentication provider (Replit OAuth or custom)
6. Deploy to Vercel or your preferred hosting

## References

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [NextAuth.js v5](https://authjs.dev/)
- [Drizzle ORM](https://orm.drizzle.team/)
