// lib/useAuth.ts
'use client'

import { useSession } from 'next-auth/react'
import type { Session } from 'next-auth'

interface ExtendedSession extends Session {
  accessToken?: string
  refreshToken?: string
}

export function useAuth() {
  const { data: session, status } = useSession()

  return {
    session: session as ExtendedSession | null,
    status,
    isAuthenticated: status === 'authenticated',
    isLoading: status === 'loading',
    user: session?.user,
    accessToken: (session as ExtendedSession)?.accessToken,
    refreshToken: (session as ExtendedSession)?.refreshToken,
  }
}