// types/next-auth.d.ts
import type { DefaultSession } from 'next-auth'
import type { JWT } from 'next-auth/jwt'

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user?: {
      id: string
      role: string
    } & DefaultSession['user']
    accessToken?: string
  }

  interface User {
    id: string
    email: string
    name: string
    role: string
    token: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string
    email?: string
    name?: string
    role?: string
    accessToken?: string
  }
}