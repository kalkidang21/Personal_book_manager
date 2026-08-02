'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { Sidebar } from '@/components/Sidebar'

export const RootLayoutClient: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname()
  const isAuthPage = pathname === '/login' || pathname === '/signup'

  return (
    <>
      {isAuthPage ? (
        children
      ) : (
        <div className="flex">
          <Sidebar />
          <div className="flex-1">{children}</div>
        </div>
      )}
    </>
  )
}
