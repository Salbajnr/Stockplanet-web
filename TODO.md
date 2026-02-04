# Trader-W Dashboard Implementation

## Components to Create

### Core Infrastructure
- [ ] 1. Create `app/hooks/use-mobile.tsx` - Mobile detection hook
- [ ] 2. Create `app/(main)/layout.tsx` - Layout wrapper for main routes

### UI Components
- [ ] 3. Create `app/components/NotificationBadge.tsx` - Notification badge with count
- [ ] 4. Create `app/components/DashboardHeader.tsx` - Fixed header (greeting + notification)
- [ ] 5. Create `app/components/Sidebar.tsx` - Collapsible sidebar
- [ ] 6. Create `app/components/BottomNav.tsx` - Mobile bottom navigation

### Dashboard Page
- [ ] 7. Create `app/(main)/dashboard/page.tsx` - Client-side dashboard page shell

## Layout Structure
- Fixed/sticky header (DashboardHeader)
- Collapsible sidebar (desktop: fixed, mobile: overlay)  
- Mobile bottom navigation (hidden on desktop)
- Vertical scroll layout

