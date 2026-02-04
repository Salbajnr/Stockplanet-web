import { useAuth } from "@/hooks/use-auth";
import { UserNav } from "@/components/UserNav";
import { TransactionHistory } from "@/components/TransactionHistory";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, TrendingUp, Wallet, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Safe to assume user exists if protected by route or handled in parent
  // But for safety:
  if (!user) return null;

  // Assuming balance is on user object based on implementation details
  const balance = (user as any).balance || 0;

  return (
    <div className="min-h-screen bg-muted/10 font-sans">
      <header className="bg-background border-b sticky top-0 z-10 backdrop-blur-sm bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">F</div>
            <span className="font-display font-bold text-lg">FinDash</span>
          </div>
          <div className="flex items-center gap-4">
            <UserNav />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="font-display text-3xl font-bold tracking-tight"
            >
              Welcome back, {user.firstName || "User"}
            </motion.h1>
            <p className="text-muted-foreground mt-1">Here's what's happening with your account today.</p>
          </div>
          <Button>
            Add Funds <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-none shadow-lg bg-gradient-to-br from-primary to-indigo-600 text-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium text-white/80">Total Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold font-display">
                  {Number(balance).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                </div>
                <div className="mt-4 flex items-center text-sm text-white/70 bg-white/10 w-fit px-2 py-1 rounded-full">
                  <TrendingUp className="w-4 h-4 mr-1" />
                  <span>+2.5% this month</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-medium">Monthly Spending</CardTitle>
                  <Wallet className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">$1,250.00</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Average per month
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <TransactionHistory />
        </motion.div>
      </main>
    </div>
  );
}
