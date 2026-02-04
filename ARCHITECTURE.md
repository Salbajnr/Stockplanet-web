# Architecture & Structure Diagrams

## 🏗️ Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Browser / Client                          │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/WebSocket
                         ↓
┌─────────────────────────────────────────────────────────────┐
│              Next.js Server (Node.js)                        │
│                                                              │
│  ┌──────────────────┐         ┌──────────────────────────┐ │
│  │  App Router      │         │  API Routes              │ │
│  │  (Pages)         │         │  (Handlers)              │ │
│  │                  │         │                          │ │
│  │  - (main)        │         │  - /api/users            │ │
│  │  - (admin)       │         │  - /api/admin/*          │ │
│  │  - /login        │         │  - /api/transactions     │ │
│  └──────────────────┘         │  - /api/auth/[...nextauth]
│                               └──────────────────────────┘
│  ┌──────────────────┐         ┌──────────────────────────┐ │
│  │ React Components │         │ NextAuth.js              │ │
│  │                  │         │                          │ │
│  │ - Server         │         │ - Session Management     │ │
│  │ - Client         │         │ - Auth Providers         │ │
│  │ - Shared         │         │ - JWT Tokens             │ │
│  └──────────────────┘         └──────────────────────────┘ │
│                                                              │
│  ┌──────────────────────────────────────────────────────────┤
│  │ Middleware (middleware.ts)                               │ │
│  │ - Route Protection                                       │ │
│  │ - Session Validation                                     │ │
│  │ - Role-based Access                                      │ │
│  └──────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│              Drizzle ORM                                    │
│              (Database Abstraction)                          │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────┐
│              PostgreSQL Database                            │
│                                                              │
│  ┌──────────────────┐    ┌──────────────────────────────┐  │
│  │ users table      │    │ transactions table           │  │
│  │                  │    │                              │  │
│  │ - id (PK)        │    │ - id (PK)                    │  │
│  │ - email          │    │ - userId (FK → users)        │  │
│  │ - firstName      │    │ - amount                     │  │
│  │ - lastName       │    │ - description                │  │
│  │ - balance        │    │ - createdAt                  │  │
│  │ - isAdmin        │    │                              │  │
│  │ - createdAt      │    │                              │  │
│  │ - updatedAt      │    │                              │  │
│  └──────────────────┘    └──────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Directory Structure

```
stockplanet-web/
│
├── 📂 app/                          # Next.js App Router (Main)
│   ├── 📂 api/                      # API Routes
│   │   ├── 📂 auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts         # NextAuth.js handler
│   │   ├── 📂 users/
│   │   │   └── me/
│   │   │       └── route.ts         # GET /api/users/me
│   │   ├── 📂 transactions/
│   │   │   └── route.ts             # GET/POST /api/transactions
│   │   └── 📂 admin/
│   │       └── 📂 users/
│   │           ├── route.ts         # GET /api/admin/users
│   │           └── [id]/
│   │               └── adjust/
│   │                   └── route.ts # POST /api/admin/users/:id/adjust
│   │
│   ├── 📂 (main)/                   # Route Group: Main Pages
│   │   ├── page.tsx                 # / (Home)
│   │   └── 📂 dashboard/
│   │       └── page.tsx             # /dashboard
│   │
│   ├── 📂 (admin)/                  # Route Group: Admin Pages
│   │   ├── layout.tsx               # Admin layout wrapper
│   │   ├── 📂 dashboard/
│   │   │   └── page.tsx             # /admin/dashboard
│   │   └── 📂 users/
│   │       └── page.tsx             # /admin/users
│   │
│   ├── 📂 login/                    # Login Page
│   │   └── page.tsx                 # /login
│   │
│   ├── 📂 components/               # Reusable React Components
│   │   ├── AdminLayout.tsx          # Admin layout wrapper
│   │   ├── AdminSidebar.tsx         # Admin sidebar navigation
│   │   ├── BalanceAdjustmentDialog.tsx
│   │   ├── TransactionHistory.tsx
│   │   ├── UserNav.tsx
│   │   └── 📂 ui/                   # shadcn/ui components
│   │       ├── button.tsx
│   │       ├── input.tsx
│   │       ├── dialog.tsx
│   │       ├── table.tsx
│   │       └── ... (40+ components)
│   │
│   ├── 📂 hooks/                    # Custom React Hooks
│   │   ├── use-auth.ts              # Get current user/auth state
│   │   ├── use-admin.ts             # Admin utilities
│   │   ├── use-transactions.ts       # Transaction management
│   │   ├── use-mobile.tsx           # Responsive design
│   │   └── use-toast.ts             # Toast notifications
│   │
│   ├── 📂 lib/                      # Utilities
│   │   ├── auth.ts                  # NextAuth configuration
│   │   ├── auth.server.ts           # Server auth utilities
│   │   ├── db.ts                    # Database connection
│   │   ├── storage.ts               # Data access layer
│   │   ├── queryClient.ts           # React Query setup
│   │   └── utils.ts                 # Utility functions
│   │
│   ├── globals.css                  # Global styles
│   ├── layout.tsx                   # Root layout (HTML wrapper)
│   ├── not-found.tsx                # 404 page
│   ├── providers.tsx                # NextAuth provider wrapper
│   └── page.tsx                     # (Alias to (main)/page.tsx)
│
├── 📂 lib/                          # Root-level Library (Symlink)
│   ├── db.ts                        # Database setup
│   ├── storage.ts                   # Data operations
│   ├── auth.ts                      # NextAuth config
│   └── auth.server.ts               # Server auth
│
├── 📂 shared/                       # Shared Code (Frontend + Backend)
│   ├── schema.ts                    # Drizzle schema + Types
│   └── routes.ts                    # API route definitions
│
├── 📂 public/                       # Static Assets
│   └── ... (images, fonts, etc.)
│
├── 📂 client/                       # (Legacy - For Reference)
│   └── src/                         # Old Vite client code
│
├── 📂 server/                       # (Legacy - For Reference)
│   └── ... (Old Express server)
│
├── 📄 middleware.ts                 # Route protection middleware
├── 📄 next.config.ts                # Next.js configuration
├── 📄 tsconfig.json                 # TypeScript configuration
├── 📄 package.json                  # Dependencies & scripts
├── 📄 tailwind.config.ts            # Tailwind CSS config
├── 📄 postcss.config.js             # PostCSS config
├── 📄 drizzle.config.ts             # Drizzle ORM config
│
├── 📄 .env.example                  # Environment template
├── 📄 .env.local                    # Environment (local only)
├── 📄 .gitignore                    # Git ignore rules
│
├── 📄 START_HERE.md                 # Quick start guide ⭐
├── 📄 QUICK_REFERENCE.md            # Code snippets & examples
├── 📄 README_NEXTJS.md              # Implementation details
├── 📄 MIGRATION_GUIDE.md            # Detailed migration steps
├── 📄 MIGRATION_CHECKLIST.md        # Task checklist
├── 📄 DOCS_INDEX.md                 # Documentation index
└── 📄 setup-migration.sh            # Setup automation script
```

---

## 🔄 Request Flow Diagram

### Authentication Flow
```
User                Browser              Next.js Server        Database
 │                   │                        │                   │
 ├─ Visit /login ────────────────────────────→│                   │
 │                   │                        │                   │
 │                   │← Render login page ───│                   │
 │                   │                        │                   │
 ├─ Enter credentials & submit ──────────────→│                   │
 │                   │                        │                   │
 │                   │                        ├─ Validate ────────→│
 │                   │                        │                   │
 │                   │                        │← User data ───────│
 │                   │                        │                   │
 │                   │                        ├─ Create Session   │
 │                   │                        │                   │
 │                   │← Set JWT + Redirect ──│                   │
 │                   │                        │                   │
 └─ Redirected to /dashboard                  │                   │
                     │                        │                   │
                     ├─ GET /dashboard (with session) ─→│         │
                     │                        │                   │
                     │← Server Component renders       │         │
                     │                        │                   │
                     │← HTML + Page Data ────│                   │
```

### API Request Flow
```
Client Component     Next.js Server        API Route Handler    Database
 │                   │                        │                   │
 ├─ fetch /api/users/me ───────────────────→│                   │
 │                   │                        │                   │
 │                   │  ← Get Session from NextAuth              │
 │                   │                        │                   │
 │                   │  ← Check Authorization│                   │
 │                   │                        │                   │
 │                   │  ← Call storage.getUser(id) ──────────────→│
 │                   │                        │                   │
 │                   │                        │← User Object ────│
 │                   │                        │                   │
 │                   │← NextResponse.json ──│                   │
 │                   │                        │                   │
 │← JSON Response ───│                        │                   │
 │                   │                        │                   │
 └─ Update State                              │                   │
```

---

## 🔐 Authentication Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 NextAuth.js Session Flow                    │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ User Signs In                                        │  │
│  │ 1. Submit credentials to /api/auth/signin            │  │
│  └─────────┬────────────────────────────────────────────┘  │
│            ↓                                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ NextAuth validates via Credentials Provider         │  │
│  │ 1. Check database for user                          │  │
│  │ 2. Verify credentials                               │  │
│  └─────────┬────────────────────────────────────────────┘  │
│            ↓                                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ Create Session                                       │  │
│  │ 1. Generate JWT token                               │  │
│  │ 2. Store session in database (optional)              │  │
│  │ 3. Set secure cookie                                 │  │
│  └─────────┬────────────────────────────────────────────┘  │
│            ↓                                                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ User Authenticated                                   │  │
│  │ 1. Session available via useSession()               │  │
│  │ 2. Protected routes accessible                       │  │
│  │ 3. Auth data in API requests                         │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

Session Validation:
├─ Client Component: useSession() from NextAuth
├─ Server Component: auth() from lib/auth.server
├─ API Route: auth() from lib/auth.server
├─ Middleware: auth() checks on protected routes
└─ Protected Routes: /admin/*, /dashboard/*
```

---

## 🗂️ Data Flow

```
┌─────────────────────────────────────────────────────────────┐
│              React Component (Client)                       │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ "use client"                                         │  │
│  │                                                      │  │
│  │ • useAuth() - Get session                           │  │
│  │ • useQuery() - Fetch data                           │  │
│  │ • useMutation() - Update data                        │  │
│  └──────────┬───────────────────────────────────────────┘  │
│             │                                                │
│             ├─ fetch() or axios                            │
│             │                                                │
└─────────────┼────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│              API Route Handler                              │
│              (/app/api/endpoint/route.ts)                  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ export async function POST(request)                 │  │
│  │                                                      │  │
│  │ • Check authentication via auth()                   │  │
│  │ • Validate request body                             │  │
│  │ • Call storage layer                                │  │
│  │ • Return NextResponse.json()                        │  │
│  └──────────┬───────────────────────────────────────────┘  │
│             │                                                │
└─────────────┼────────────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────────────────────────┐
│              Storage Layer                                  │
│              (/lib/storage.ts)                              │
│                                                              │
│  export class DatabaseStorage {                            │
│    • getUser(id)                                           │
│    • updateUserBalance(userId, amount)                     │
│    • createTransaction(transaction)                        │
│    • getUserTransactions(userId)                           │
│  }                                                          │
│                                                              │
│  Calls: db.select().from(users).where(...)                │
└──────────┬──────────────────────────────────────────────────┘
           │
           ↓
┌─────────────────────────────────────────────────────────────┐
│              Drizzle ORM                                    │
│              (/lib/db.ts)                                   │
│                                                              │
│  Translates storage calls to SQL:                          │
│  • SELECT ... FROM users WHERE ...                         │
│  • UPDATE users SET balance = ...                          │
│  • INSERT INTO transactions ...                            │
└──────────┬──────────────────────────────────────────────────┘
           │
           ↓
┌─────────────────────────────────────────────────────────────┐
│              PostgreSQL Database                            │
│                                                              │
│  Executes SQL and returns data                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Page Rendering Flow

### Server Component (Default)
```
Page Request
    ↓
├─ Check authentication (optional)
├─ Check authorization (optional)
├─ Fetch data from database directly
├─ Render React Server Component
├─ Generate HTML on server
├─ Send complete HTML to browser
└─ Browser receives fully rendered page
```

### Client Component
```
Page Request
    ↓
├─ Send minimal HTML + JavaScript
├─ Browser JavaScript executes
├─ useEffect hooks run
├─ Fetch data via API routes
├─ Component re-renders with data
└─ Browser displays page
```

---

## 📊 Migration Comparison

```
                    BEFORE              →    AFTER
                  (Vite + Express)          (Next.js)
─────────────────────────────────────────────────────────

Frontend Bundler     Vite          →    Next.js Bundler
Backend Server       Express       →    Next.js Server
Routing              Wouter        →    App Router
Authentication       Passport      →    NextAuth.js
API Framework        Express       →    Next.js API Routes
Session Storage      PostgreSQL    →    NextAuth DB
Database ORM         Drizzle       →    Drizzle ✓
UI Library           Shadcn/ui     →    Shadcn/ui ✓
Styling              Tailwind      →    Tailwind ✓
Type System          TypeScript    →    TypeScript ✓
Deployment           Node.js       →    Vercel Ready

✓ = Unchanged
```

---

**This completes the Next.js App Router migration! 🎉**
