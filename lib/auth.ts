// lib/auth.ts
import type { NextAuthOptions, Session } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import type { JWT } from "next-auth/jwt";
import { refreshAccessToken } from "./actions";
import {jwtDecode} from "jwt-decode"

declare module "next-auth/jwt" {
    interface JWT {
        id?: string;
        email?: string;
        name?: string;
        role?: string;
        accessToken?: string;
        accessTokenExpires?: number;
    }
}

const API_URL = process.env.API_URL || "http://localhost:8080";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                // null => "CredentialsSignin"; un throw => error del servidor.
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                try {
                    const response = await fetch(`${API_URL}/api/auth/login`, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            email: credentials.email,
                            password: credentials.password,
                        }),
                        credentials: "include", // Include cookies in request
                    });

                    if (response.status >= 400 && response.status < 500) {
                        return null;
                    }
                    if (!response.ok) {
                        throw new Error(`Login failed: ${response.status}`);
                    }

                    const data = await response.json();

                    return {
                        id: data.user.id,
                        email: data.user.email,
                        name: data.user.name ?? null,
                        role: data.user.role,
                        token: data.accessToken,
                        refreshToken: data.refreshToken,
                    };
                } catch (error) {
                    console.error("Auth error:", error);
                    throw new Error("ServerError");
                }
            },
        }),
    ],

    callbacks: {
        async jwt({ token, user }: { token: JWT; user?: any }) {
            if (user) {
                const decoded: any = jwtDecode(user.token)

                token.id = user.id;
                token.email = user.email;
                token.name = user.name;
                token.role = user.role;
                token.accessToken = user.token; // Store Spring JWT token
                token.refreshToken = user.refreshToken; // Store refresh token from Spring backend
                
                token.accessTokenExpires = decoded.exp * 1000; // Store expiration time (24 hours)
            }
            // If access token still valid → return
            if (Date.now() < (token.accessTokenExpires ?? 0)) {
                return token;
            }
            return await refreshAccessToken(token);
        },

        async session({ session, token }: { session: Session; token: JWT }) {
            if (session.user) {
                session.user.id = token.id as string;
                session.user.role = token.role as string;
                (session as any).accessToken = token.accessToken; // Add token to session
            }
            return session;
        },
    },

    pages: {
        signIn: "/login",
        error: "/login",
    },

    session: {
        strategy: "jwt",
        maxAge: 24 * 60 * 60, // 24 hours
    },

    secret: process.env.NEXTAUTH_SECRET,
};
