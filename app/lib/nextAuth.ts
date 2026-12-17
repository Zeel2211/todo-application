import Credentials from "next-auth/providers/credentials"
import { db } from "@/src/prisma/db"
import bcrypt from "bcrypt";
import type { User as NextAuthUser, Session } from "next-auth";
import type { JWT } from "next-auth/jwt";

export const NEXT_AUTH = {
    providers: [
        Credentials({
            name: 'credentials',
            credentials: {
                email: { type: 'text', label: 'email', placeholder: 'enter email' },
                password: { type: 'text', label: 'password', placeholder: 'enter password' }
            },
            async authorize(credentials) {

                if (!credentials?.email || !credentials?.password) {
                    return null
                }

                const user = await db.orm.public.User.first({
                    email: credentials?.email
                })
                if (!user) {
                    return null
                }
                else {
                    const isValid = await bcrypt.compare(
                        credentials?.password,
                        user.password
                    )
                    if (!isValid) {
                        return null
                    } else {
                        return {
                            id: String(user.id),
                            username: user.username || "",
                            email: user.email
                        } as NextAuthUser
                    }
                }
            }
        })
    ],
    secret: process.env.NEXTAUTH_SECRET,
    pages: {
        signIn: "/signin"
    },
    callbacks: {
        async jwt({ token, user }: { token: JWT; user: NextAuthUser }) {
            if (user) {
                token.username = user.username;
                token.email = user.email;
            }
            return token;
        },
        async session({ session, token }: { session: Session; token: JWT }) {
            session.user.id = token.sub as string
            session.user.username = token.username as string
            session.user.email = token.email as string
            return session
        }
    }
}