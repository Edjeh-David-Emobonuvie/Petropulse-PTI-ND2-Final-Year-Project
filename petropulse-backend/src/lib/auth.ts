import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcryptjs";
import { prisma } from "./prisma";

export const authOptions: NextAuthOptions = {
  // NOTE: No PrismaAdapter. The schema does not include the Account/Session/
  // User/VerificationToken tables the adapter requires, and we use the JWT
  // session strategy (which does not need a database adapter). The frontend
  // authenticates via the separate /api/login bearer-token flow.
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const operator = await prisma.operator.findUnique({
          where: { email: credentials.email }
        });

        if (!operator) {
          return null;
        }

        const isValid = await compare(credentials.password, operator.password);

        if (!isValid) {
          return null;
        }

        return {
          id: operator.id,
          email: operator.email,
          name: operator.name,
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
};