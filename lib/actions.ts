// lib/actions.ts
'use server'

import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { cookies } from 'next/headers'

interface ExtendedSession {
  user?: {
    id: string
    email: string
    name: string
    role: string
  }
  accessToken?: string
}

interface FetchOptions extends Omit<RequestInit, 'next'> {
  next?: {
    revalidate?: number | false
    tags?: string[]
  }
}

/**
 * Fetch with JWT authentication from NextAuth session
 * Automatically adds Bearer token to Authorization header
 * Handles cookie-based authentication from Spring backend
 */
export async function fetchWithAuth(
  url: string,
  options?: FetchOptions
): Promise<Response> {
  try {
    const session = (await getServerSession(authOptions)) as ExtendedSession | null
    const cookieStore = await cookies()

    // Get JWT token from session
    const accessToken = session?.accessToken
    console.log("access token", accessToken)
    // Get workplace UUID from cookies if it exists
    const workplaceCookie = cookieStore.get('workplace')
    console.log("cookie ",workplaceCookie)
    // Build headers
    const headers = new Headers(options?.headers)
    
    // Add Authorization header if token exists
    if (accessToken) {
      headers.set('Authorization', `Bearer ${accessToken}`)
    }

    // Add custom headers
    headers.set('Content-Type', 'application/json')

    // Add workplace UUID if available
    if (workplaceCookie?.value) {
      headers.set('x-uuid', workplaceCookie.value)
    }

    // Perform fetch with authentication headers
    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include', // Include cookies for Spring backend
    })

    // Handle 401 Unauthorized - token might be expired
    if (response.status === 401) {
      console.warn('401 on:', url)
      console.warn('Unauthorized request - token may be expired')
      // NextAuth handles token refresh automatically via session
    }

    return response
  } catch (error) {
    console.error('fetchWithAuth error:', error)
    throw error
  }
}

/**
 * Fetch without authentication for public endpoints
 */
export async function fetchPublic(
  url: string,
  options?: FetchOptions
): Promise<Response> {
  const headers = new Headers(options?.headers)
  headers.set('Content-Type', 'application/json')

  return fetch(url, {
    ...options,
    headers,
  })
}

/**
 * Helper to get session data on server
 */
export async function getSession(): Promise<ExtendedSession | null> {
  return getServerSession(authOptions) as Promise<ExtendedSession | null>
}

// // lib/actions.ts
// 'use server'

// import { getServerSession } from 'next-auth/next'
// import { authOptions } from '@/lib/auth'
// import { cookies } from 'next/headers'

// interface ExtendedSession {
//   user?: {
//     id: string
//     email: string
//     name: string
//     role: string
//   }
//   accessToken?: string
// }

// interface FetchOptions extends Omit<RequestInit, 'next'> {
//   next?: {
//     revalidate?: number | false
//     tags?: string[]
//   }
// }

// /**
//  * Fetch with JWT authentication from NextAuth session
//  * Automatically adds Bearer token to Authorization header
//  * Handles cookie-based authentication from Spring backend
//  */
// export async function fetchWithAuth(
//   url: string,
//   options?: FetchOptions
// ): Promise<Response> {
  
//     return fetch(url, {
//     ...options,
//     credentials: "include", 
//     headers: {
//       "Content-Type": "application/json",
//       ...options?.headers,
//     },
//   })
//   // try {
//   //   const session = (await getServerSession(authOptions)) as ExtendedSession | null
//   //   const cookieStore = await cookies()
//   //   console.log("url", url)
//   //   // Get JWT token from session
//   //   const accessToken = session?.accessToken

//   //   // Get workplace UUID from cookies if it exists
//   //   const workplaceCookie = cookieStore.get('workplace')

//   //   // Build headers
//   //   const headers = new Headers(options?.headers)
    
//   //   // Add Authorization header if token exists
//   //   if (accessToken) {
//   //     headers.set('Authorization', `Bearer ${accessToken}`)
//   //   }
//   //   console.log(headers)
//   //   // Add custom headers
//   //   headers.set('Content-Type', 'application/json')

//   //   // Add workplace UUID if available
//   //   if (workplaceCookie?.value) {
//   //     headers.set('x-uuid', workplaceCookie.value)
//   //   }

//   //   // Perform fetch with authentication headers
//   //   const response = await fetch(url, {
//   //     ...options,
//   //     headers,
//   //     credentials: 'include', // Include cookies for Spring backend
//   //   })

//   //   // Handle 401 Unauthorized - token might be expired
//   //   if (response.status === 401) {
//   //     console.warn('Unauthorized request - token may be expired')
//   //     // NextAuth handles token refresh automatically via session
//   //   }

//   //   return response
//   // } catch (error) {
//   //   console.error('fetchWithAuth error:', error)
//   //   throw error
//   // }
// }

// /**
//  * Fetch without authentication for public endpoints
//  */
// export async function fetchPublic(
//   url: string,
//   options?: FetchOptions
// ): Promise<Response> {
//   const headers = new Headers(options?.headers)
//   headers.set('Content-Type', 'application/json')

//   return fetch(url, {
//     ...options,
//     headers,
//   })
// }

// /**
//  * Helper to get session data on server
//  */
// export async function getSession(): Promise<ExtendedSession | null> {
//   return getServerSession(authOptions) as Promise<ExtendedSession | null>
// }
