import { NextAuthConfig } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { storage } from "@/lib/storage";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { pathname } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdminPage = pathname.startsWith("/admin");
      const isOnLoginPage = pathname === "/login";

      if (isOnLoginPage) {
        return !isLoggedIn;
      }

      if (isOnAdminPage) {
        return isLoggedIn && (auth?.user as any)?.isAdmin === true;
      }

      return true;
    },
  },
  providers: [
    CredentialsProvider({
      async authorize(credentials: any) {
        // This is a placeholder - implement your authentication logic
        // You might authenticate against your database or an external provider
        try {
          const user = await storage.getUser(credentials.id);
          if (user) {
            return {
              id: user.id,
              email: user.email,
              name: `${user.firstName} ${user.lastName}`,
              image: user.profileImageUrl,
              isAdmin: user.isAdmin,
            };
          }
        } catch (error) {
          console.error("Auth error:", error);
        }
        return null;
      },
    }),
  ],
} satisfies NextAuthConfig;
