import { redirect } from "next/navigation";
import { auth } from "@/lib/auth.server";
import PortfolioOverviewCard from "@/components/PortfolioOverviewCard";
import PortfolioChart from "@/components/PortfolioChart";
import PortfolioActions from "@/components/PortfolioActions";
import QuickActionCards from "@/components/QuickActionCards";
import AccountTabs from '@/components/AccountTabs'
import BalanceCard from '@/components/BalanceCard'
import ActionButtons from '@/components/ActionButtons'
import QuickLinksList from '@/components/QuickLinksList'

export default async function Dashboard() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="flex min-h-screen flex-col p-8 bg-muted/10">
      <div className="max-w-7xl mx-auto w-full">
        {/* Welcome Section */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {session.user.name}</h1>
            <p className="text-muted-foreground">Here's your portfolio performance at a glance.</p>
          </div>
          <div className="w-80">
            <AccountTabs initial="investment" />
            <div className="mt-3">
              <BalanceCard amount={0} currency="USD" fxRate={0} />
            </div>
            <div className="mt-3">
              <ActionButtons />
            </div>
          </div>
        </div>

        {/* Portfolio Overview Card - Top Focus */}
        <div className="mb-6">
          <PortfolioOverviewCard 
            balance={24582.50}
            currency="USD"
            dailyChange={2.5}
            isPositive={true}
          />
        </div>

        {/* Portfolio Chart - Below Balance */}
        <div className="mb-8">
          <PortfolioChart activeRange="1W" />
        </div>

        {/* Portfolio Actions - Below Chart */}
        <div className="mb-8">
          <PortfolioActions />
        </div>

        {/* Quick Links - below actions */}
        <div className="mb-8">
          <QuickLinksList />
        </div>

        {/* Quick Action Cards - Below Actions */}
        <div className="mb-8">
          <QuickActionCards />
        </div>

        {/* Dashboard content will go here */}
      </div>
    </main>
  );
}
