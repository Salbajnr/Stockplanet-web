import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";
import { insertTransactionSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Replit Auth first
  await setupAuth(app);
  registerAuthRoutes(app);

  // User Routes
  app.get(api.users.me.path, (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    // Auth middleware populates req.user but it might be from session
    // We fetch fresh data from DB to get latest balance
    // But wait, req.user from Replit Auth strategy is just the session user?
    // In `replitAuth.ts`, `deserializeUser` just passes the session user.
    // In `storage.ts` (auth), `upsertUser` returns the DB user.
    // Let's fetch the full user from storage using the ID.
    // req.user has claims.sub which is the ID.
    const user = req.user as any;
    const userId = user.claims?.sub || user.id; // handle both cases if passport changes
    
    storage.getUser(userId).then(freshUser => {
      if (!freshUser) return res.status(404).json({ message: "User not found" });
      res.json(freshUser);
    }).catch(err => {
      console.error(err);
      res.status(500).json({ message: "Internal Error" });
    });
  });

  // Transaction Routes
  app.get(api.transactions.list.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const user = req.user as any;
    const userId = user.claims?.sub || user.id;

    try {
      const txs = await storage.getUserTransactions(userId);
      res.json(txs);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Internal Error" });
    }
  });

  // Admin Routes
  const requireAdmin = (req: any, res: any, next: any) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    
    // We need to check if user is admin. The session user might not have up-to-date isAdmin if we just rely on session.
    // But fetching DB on every request is safer for admin checks.
    const user = req.user as any;
    const userId = user.claims?.sub || user.id;

    storage.getUser(userId).then(dbUser => {
      if (dbUser && dbUser.isAdmin) {
        next();
      } else {
        res.status(403).json({ message: "Forbidden: Admin access required" });
      }
    }).catch(err => {
      console.error(err);
      res.status(500).json({ message: "Internal Error" });
    });
  };

  app.get(api.admin.users.list.path, requireAdmin, async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (err) {
      res.status(500).json({ message: "Internal Error" });
    }
  });

  app.get(api.admin.users.get.path, requireAdmin, async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) return res.status(404).json({ message: "User not found" });
      res.json(user);
    } catch (err) {
      res.status(500).json({ message: "Internal Error" });
    }
  });

  app.patch(api.admin.users.updateBalance.path, requireAdmin, async (req, res) => {
    try {
      const { amount, description } = api.admin.users.updateBalance.input.parse(req.body);
      const userId = req.params.id;

      // Update balance
      const updatedUser = await storage.updateUserBalance(userId, amount);

      // Create transaction record
      await storage.createTransaction({
        userId,
        amount,
        description: description || "Admin adjustment",
        createdAt: new Date(),
      });

      res.json(updatedUser);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal Error" });
    }
  });

  return httpServer;
}
