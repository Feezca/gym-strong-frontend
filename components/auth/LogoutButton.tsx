// components/auth/LogoutButton.tsx
'use client'

import { signOut } from 'next-auth/react'
import { Button } from '@/components/ui/button'

export function LogoutButton() {
  return (
    <Button
      onClick={() =>
        signOut({
          callbackUrl: '/login',
          redirect: true,
        })
      }
      variant="outline"
    >
      Logout
    </Button>
  )
}