// middleware.ts
import { withAuth } from 'next-auth/middleware'

export const middleware = withAuth(
  function middleware(req) {
    // This middleware protects routes
    // Routes starting with /admin, /trainer, /member require authentication
  },
  {
    pages: {
      signIn: '/login',
    },
  }
)

export const config = {
  matcher: [
    '/admin/:path*',
    '/trainer/:path*',
    '/member/:path*',
  ],
}