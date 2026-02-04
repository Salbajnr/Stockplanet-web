"use client";

import { useState } from "react";
import { Wallet, Send, Zap, Gift, ArrowRight, X } from "lucide-react";
import { Card, CardContent } from "./ui/card";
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

type CardActionType = "balance" | "deposit" | "fees" | "staking" | null;

const quickCards = [
  {
    id: "balance",
    title: "Available Balance",
    value: "$2,456.80",
    subtitle: "On Wallets & Orders",
    icon: Wallet,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    accentColor: "from-blue-500 to-blue-600",
  },
  {
    id: "deposit",
    title: "Free Deposit",
    value: "Start Now →",
    subtitle: "EUR · SEPA",
    icon: Send,
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
    accentColor: "from-emerald-500 to-emerald-600",
    isAccent: true,
  },
  {
    id: "fees",
    title: "Trading Fees",
    value: "-20%",
    subtitle: "with Premium VIP",
    icon: Zap,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    accentColor: "from-amber-500 to-amber-600",
  },
  {
    id: "staking",
    title: "Staking Rewards",
    value: "Up to 30%",
    subtitle: "on Selected Assets",
    icon: Gift,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    accentColor: "from-purple-500 to-purple-600",
  },
];

export default function QuickActionCards() {
  const [activeCard, setActiveCard] = useState<CardActionType>(null);
  const [formData, setFormData] = useState({
    email: "",
    amount: "",
    assetSymbol: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCardClick = (cardId: CardActionType) => {
    setActiveCard(cardId);
    setSubmitted(false);
    setFormData({ email: "", amount: "", assetSymbol: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setActiveCard(null);
      setSubmitted(false);
      setFormData({ email: "", amount: "", assetSymbol: "" });
    }, 2500);
  };

  const getDialogConfig = (cardId: CardActionType) => {
    const configs: Record<string, any> = {
      balance: {
        title: "Available Balance Details",
        description: "View and manage your available funds",
      },
      deposit: {
        title: "Start Free Deposit",
        description: "Add funds to your account with no fees",
      },
      fees: {
        title: "Premium VIP Benefits",
        description: "Unlock exclusive trading fee discounts",
      },
      staking: {
        title: "Staking Opportunities",
        description: "Earn passive income with staking rewards",
      },
    };
    return cardId ? configs[cardId] : {};
  };

  return (
    <>
      {/* Quick Action Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickCards.map((card) => {
          const IconComponent = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id as CardActionType)}
              className="text-left transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary rounded-lg"
            >
              <Card
                className={`border-none shadow-md hover:shadow-lg transition-all h-full cursor-pointer ${
                  card.isAccent
                    ? "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20"
                    : ""
                }`}
              >
                <CardContent className="p-5">
                  {/* Card Header with Icon */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-lg ${card.bgColor}`}>
                      <IconComponent className={`w-5 h-5 ${card.color}`} />
                    </div>
                    {card.isAccent && (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/20 text-primary">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Card Title */}
                  <h3 className="text-sm font-semibold text-foreground mb-1">
                    {card.title}
                  </h3>

                  {/* Card Value (Primary) */}
                  <p className="text-2xl font-bold text-foreground mb-2">
                    {card.value}
                  </p>

                  {/* Card Subtitle */}
                  <p className="text-xs text-muted-foreground mb-4">
                    {card.subtitle}
                  </p>

                  {/* Card Footer */}
                  <div className="flex items-center gap-2 text-xs font-medium text-primary pt-2 border-t border-border/50">
                    <span>Learn More</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </CardContent>
              </Card>
            </button>
          );
        })}
      </div>

      {/* Balance Details Dialog */}
      <Dialog
        open={activeCard === "balance"}
        onOpenChange={(open) => !open && setActiveCard(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Available Balance Details</DialogTitle>
            <DialogDescription>
              View and manage your available funds across all accounts
            </DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-sm text-foreground">
                    Total Available
                  </span>
                  <span className="text-2xl font-bold text-blue-600">
                    $2,456.80
                  </span>
                </div>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Wallet Balance</span>
                    <span>$1,850.50</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Open Orders</span>
                    <span>$606.30</span>
                  </div>
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                Your balance updates in real-time as you trade. Funds in open
                orders are reserved and will be released when orders are closed.
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveCard(null)}
                >
                  Close
                </Button>
                <Button onClick={() => setSubmitted(true)}>
                  View Full Statement
                </Button>
              </DialogFooter>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">
                  Statement Generated
                </h3>
                <p className="text-sm text-muted-foreground">
                  Your account statement has been prepared
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Deposit Dialog */}
      <Dialog
        open={activeCard === "deposit"}
        onOpenChange={(open) => !open && setActiveCard(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Start Free Deposit</DialogTitle>
            <DialogDescription>
              Add funds to your account with no fees via SEPA transfer
            </DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm font-medium text-emerald-900">
                    Zero Deposit Fees
                  </span>
                </div>
                <p className="text-xs text-emerald-700">
                  Free SEPA transfers available in your region
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Deposit Amount (EUR)
                </label>
                <Input
                  name="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveCard(null)}
                >
                  Cancel
                </Button>
                <Button type="submit">Continue to Deposit</Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-emerald-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">
                  Deposit Initiated
                </h3>
                <p className="text-sm text-muted-foreground">
                  €{formData.amount} ready for transfer
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Fees/VIP Dialog */}
      <Dialog
        open={activeCard === "fees"}
        onOpenChange={(open) => !open && setActiveCard(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Premium VIP Benefits</DialogTitle>
            <DialogDescription>
              Unlock exclusive trading fee discounts and benefits
            </DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">Current Tier</span>
                    <span className="text-xs font-bold px-2.5 py-1 bg-amber-100 text-amber-900 rounded">
                      Standard
                    </span>
                  </div>
                  <div className="w-full bg-amber-200 rounded-full h-2">
                    <div className="bg-amber-600 h-2 rounded-full w-1/4" />
                  </div>
                </div>

                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Standard Trading Fee</span>
                    <span className="font-medium text-foreground">0.10%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Premium Trading Fee</span>
                    <span className="font-medium text-emerald-600">-20%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-sm">Premium Perks</h4>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    <span>Reduced trading commissions</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    <span>Priority customer support</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-emerald-600">✓</span>
                    <span>Exclusive trading tools</span>
                  </li>
                </ul>
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveCard(null)}
                >
                  Close
                </Button>
                <Button onClick={() => setSubmitted(true)}>
                  Upgrade to Premium
                </Button>
              </DialogFooter>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-amber-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">
                  Upgrade Successful
                </h3>
                <p className="text-sm text-muted-foreground">
                  You now have Premium VIP benefits
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Staking Dialog */}
      <Dialog
        open={activeCard === "staking"}
        onOpenChange={(open) => !open && setActiveCard(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Staking Opportunities</DialogTitle>
            <DialogDescription>
              Earn passive income by staking your cryptocurrency
            </DialogDescription>
          </DialogHeader>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h4 className="font-medium text-sm mb-3 text-foreground">
                  Available Staking Assets
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span>Ethereum (ETH)</span>
                    <span className="font-medium text-purple-600">6.5% APY</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>Solana (SOL)</span>
                    <span className="font-medium text-purple-600">8.2% APY</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>Cardano (ADA)</span>
                    <span className="font-medium text-purple-600">5.8% APY</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Asset to Stake
                </label>
                <Input
                  name="assetSymbol"
                  placeholder="e.g., ETH, SOL, ADA"
                  value={formData.assetSymbol}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Amount</label>
                <Input
                  name="amount"
                  type="number"
                  placeholder="Enter amount to stake"
                  value={formData.amount}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setActiveCard(null)}
                >
                  Cancel
                </Button>
                <Button type="submit">Start Staking</Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-foreground">
                  Staking Enabled
                </h3>
                <p className="text-sm text-muted-foreground">
                  {formData.amount} {formData.assetSymbol.toUpperCase()} is now
                  earning rewards
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
