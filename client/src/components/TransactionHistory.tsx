import { useTransactions } from "@/hooks/use-transactions";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ArrowUpRight, ArrowDownLeft, Receipt, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function TransactionHistory() {
  const { data: transactions, isLoading, error } = useTransactions();

  if (isLoading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-32" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-red-100 bg-red-50/50">
        <CardContent className="pt-6">
          <p className="text-red-600 text-center">Failed to load transactions.</p>
        </CardContent>
      </Card>
    );
  }

  const isEmpty = !transactions || transactions.length === 0;

  return (
    <Card className="w-full shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-center gap-2">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Receipt className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle>Transaction History</CardTitle>
            <CardDescription>Recent activity on your account</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isEmpty ? (
          <div className="text-center py-12 border-2 border-dashed rounded-xl border-muted">
            <div className="mx-auto h-12 w-12 text-muted-foreground/50 mb-3">
              <Calendar className="h-full w-full" />
            </div>
            <h3 className="text-lg font-medium text-foreground">No transactions yet</h3>
            <p className="text-muted-foreground">Your recent activity will appear here.</p>
          </div>
        ) : (
          <div className="rounded-md border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="w-[100px]">Type</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.map((tx: any) => {
                  const isPositive = tx.amount > 0;
                  return (
                    <TableRow key={tx.id} className="group hover:bg-muted/30 transition-colors">
                      <TableCell>
                        <div className={`flex items-center justify-center h-8 w-8 rounded-full ${isPositive ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                          {isPositive ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">
                        {tx.description || "Transaction"}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {tx.createdAt ? format(new Date(tx.createdAt), 'MMM d, yyyy') : '-'}
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={`font-semibold ${isPositive ? 'text-emerald-600' : 'text-foreground'}`}>
                          {isPositive ? '+' : ''}{Number(tx.amount).toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
