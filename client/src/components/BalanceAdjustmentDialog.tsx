import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useUpdateUserBalance } from "@/hooks/use-admin";
import { Loader2, DollarSign } from "lucide-react";

const adjustmentSchema = z.object({
  amount: z.coerce.number().refine(val => val !== 0, "Amount must not be zero"),
  description: z.string().min(1, "Description is required"),
});

type AdjustmentForm = z.infer<typeof adjustmentSchema>;

interface Props {
  userId: string | number | null;
  userName?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BalanceAdjustmentDialog({ userId, userName, open, onOpenChange }: Props) {
  const { mutate: updateBalance, isPending } = useUpdateUserBalance();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<AdjustmentForm>({
    resolver: zodResolver(adjustmentSchema),
    defaultValues: {
      amount: 0,
      description: "Manual adjustment",
    }
  });

  const onSubmit = (data: AdjustmentForm) => {
    if (!userId) return;
    
    updateBalance(
      { userId, ...data },
      {
        onSuccess: () => {
          onOpenChange(false);
          reset();
        }
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Adjust Balance</DialogTitle>
          <DialogDescription>
            Update the balance for <span className="font-semibold text-foreground">{userName}</span>. 
            Positive values add funds, negative values deduct them.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder="0.00"
                className="pl-9"
                {...register("amount")}
              />
            </div>
            {errors.amount && (
              <p className="text-sm text-destructive">{errors.amount.message}</p>
            )}
            <p className="text-xs text-muted-foreground">
              Enter a negative value (e.g., -50) to deduct funds.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Reason for Adjustment</Label>
            <Textarea
              id="description"
              placeholder="e.g., Refund for order #123"
              {...register("description")}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isPending ? "Updating..." : "Confirm Adjustment"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
