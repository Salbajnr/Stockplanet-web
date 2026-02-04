import { z } from "zod";
import { users, transactions } from "./models/auth";
import { createInsertSchema } from "drizzle-zod";

export const insertUserSchema = createInsertSchema(users);
export const insertTransactionSchema = createInsertSchema(transactions);

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  users: {
    me: {
      method: "GET" as const,
      path: "/api/users/me",
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      },
    },
  },
  admin: {
    users: {
      list: {
        method: "GET" as const,
        path: "/api/admin/users",
        responses: {
          200: z.array(z.custom<typeof users.$inferSelect>()),
          403: errorSchemas.unauthorized,
        },
      },
      get: {
        method: "GET" as const,
        path: "/api/admin/users/:id",
        responses: {
          200: z.custom<typeof users.$inferSelect>(),
          404: errorSchemas.notFound,
          403: errorSchemas.unauthorized,
        },
      },
      updateBalance: {
        method: "PATCH" as const,
        path: "/api/admin/users/:id/balance",
        input: z.object({
          amount: z.number(), // Change amount (add/subtract) or set? User said "adjust user balances". I'll implement "set" or "add". Let's do "set" or maybe "add transaction".
          // "Directly adjust user balances" -> likely "set new balance" or "add/subtract funds".
          // Adding funds is safer for history. Let's do "adjustment" amount.
          // Or user might want to just type "500".
          // Let's support "amount" as a delta. "Adjust" usually means change.
          amount: z.number(),
          description: z.string().optional().default("Admin adjustment"),
        }),
        responses: {
          200: z.custom<typeof users.$inferSelect>(),
          404: errorSchemas.notFound,
          403: errorSchemas.unauthorized,
        },
      },
    },
  },
  transactions: {
    list: {
      method: "GET" as const,
      path: "/api/transactions",
      responses: {
        200: z.array(z.custom<typeof transactions.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
