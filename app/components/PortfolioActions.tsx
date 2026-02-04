"use client";

import { useState } from "react";
import { Plus, Minus, ArrowRightLeft, Download } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

type ActionType = "buy" | "sell" | "swap" | "deposit" | null;

export default function PortfolioActions() {
  const [activeAction, setActiveAction] = useState<ActionType>(null);
  const [formData, setFormData] = useState({ amount: "", asset: "" });
  const [submitted, setSubmitted] = useState(false);

  const actions = [
    {
      id: "buy",
      label: "Buy",
      icon: Plus,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10 hover:bg-emerald-500/20",
    },
    {
      id: "sell",
      label: "Sell",
      icon: Minus,
      color: "text-red-500",
      bgColor: "bg-red-500/10 hover:bg-red-500/20",
    },
    {
      id: "swap",
      label: "Swap",
      icon: ArrowRightLeft,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10 hover:bg-blue-500/20",
    },
    {
      id: "deposit",
      label: "Deposit",
      icon: Download,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10 hover:bg-purple-500/20",
    },
  ] as const;

  const handleActionClick = (actionId: ActionType) => {
    setActiveAction(actionId);
    setSubmitted(false);
    setFormData({ amount: "", asset: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    // Auto-close after 2 seconds
    setTimeout(() => {
      setActiveAction(null);
      setSubmitted(false);
      setFormData({ amount: "", asset: "" });
    }, 2000);
  };

  const getDialogTitle = () => {
    switch (activeAction) {
      case "buy":
        return "Buy Assets";
      case "sell":
        return "Sell Assets";
      case "swap":
        return "Swap Assets";
      case "deposit":
        return "Deposit Funds";
      default:
        return "";
    }
  };

  const getDialogDescription = () => {
    switch (activeAction) {
      case "buy":
        return "Purchase crypto assets with your available balance";
      case "sell":
        return "Sell your crypto assets for cash";
      case "swap":
        return "Exchange one cryptocurrency for another";
      case "deposit":
        return "Add funds to your account";
      default:
        return "";
    }
  };

  const getAssetPlaceholder = () => {
    switch (activeAction) {
      case "buy":
      case "sell":
      case "swap":
        return "Enter asset (BTC, ETH, etc)";
      case "deposit":
        return "Select deposit method";
      default:
        return "";
    }
  };

  return (
    <>
      {/* Portfolio Actions Grid */}
      <Card className="border-none shadow-lg">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-6">Quick Actions</h3>
          <div className="grid grid-cols-4 gap-4">
            {actions.map((action) => {
              const IconComponent = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={() => handleActionClick(action.id as ActionType)}
                  className={`flex flex-col items-center justify-center gap-3 p-6 rounded-xl transition-all duration-200 ${action.bgColor} border border-transparent hover:border-current/10`}
                >
                  <div className={`p-3 rounded-lg ${action.bgColor}`}>
                    <IconComponent className={`w-6 h-6 ${action.color}`} />
                  </div>
                  <span className="font-semibold text-sm text-foreground">
                    {action.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Buy Dialog */}
      <Dialog open={activeAction === "buy"} onOpenChange={(open) => !open && setActiveAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{getDialogTitle()}</DialogTitle>
            <DialogDescription>{getDialogDescription()}</DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Asset</label>
                <Input
                  name="asset"
                  placeholder={getAssetPlaceholder()}
                  value={formData.asset}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Amount (USD)</label>
                <Input
                  name="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveAction(null)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Buy Now
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">Buy Order Placed</h3>
                <p className="text-sm text-muted-foreground">
                  {formData.amount} USD of {formData.asset.toUpperCase()}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Sell Dialog */}
      <Dialog open={activeAction === "sell"} onOpenChange={(open) => !open && setActiveAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{getDialogTitle()}</DialogTitle>
            <DialogDescription>{getDialogDescription()}</DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Asset</label>
                <Input
                  name="asset"
                  placeholder={getAssetPlaceholder()}
                  value={formData.asset}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Amount</label>
                <Input
                  name="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveAction(null)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Sell Now
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">Sell Order Placed</h3>
                <p className="text-sm text-muted-foreground">
                  {formData.amount} {formData.asset.toUpperCase()}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Swap Dialog */}
      <Dialog open={activeAction === "swap"} onOpenChange={(open) => !open && setActiveAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{getDialogTitle()}</DialogTitle>
            <DialogDescription>{getDialogDescription()}</DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">From Asset</label>
                <Input
                  name="asset"
                  placeholder="Enter source asset (e.g., BTC)"
                  value={formData.asset}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Amount</label>
                <Input
                  name="amount"
                  type="number"
                  placeholder="Enter amount to swap"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveAction(null)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Swap Now
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">Swap Order Placed</h3>
                <p className="text-sm text-muted-foreground">
                  {formData.amount} {formData.asset.toUpperCase()}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Deposit Dialog */}
      <Dialog open={activeAction === "deposit"} onOpenChange={(open) => !open && setActiveAction(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{getDialogTitle()}</DialogTitle>
            <DialogDescription>{getDialogDescription()}</DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Deposit Method</label>
                <Input
                  name="asset"
                  placeholder="Bank Transfer, Crypto, Card"
                  value={formData.asset}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Amount (USD)</label>
                <Input
                  name="amount"
                  type="number"
                  placeholder="Enter amount to deposit"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveAction(null)}
                >
                  Cancel
                </Button>
                <Button type="submit">
                  Proceed to Deposit
                </Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">Deposit Initiated</h3>
                <p className="text-sm text-muted-foreground">
                  ${formData.amount} via {formData.asset}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
