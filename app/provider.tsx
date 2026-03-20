"use client"

import React from 'react'
import { ThemeProvider as NextThemesProvider } from "next-themes"

export default function Provider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider attribute="class" {...props}>
      {children}
    </NextThemesProvider>
  )
}
