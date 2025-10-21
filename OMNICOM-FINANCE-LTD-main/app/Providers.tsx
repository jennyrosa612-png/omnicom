'use client'
import { UserRoleProvider } from "@/contexts/UserRoleContext";
import { Providers as TenstackProviders } from "./tenstack-provider";
import {
    ClerkProvider,
    SignInButton,
    SignedIn,
    SignedOut,
    UserButton
  } from '@clerk/nextjs'
import { dark } from "@clerk/themes";
import {NextUIProvider} from "@nextui-org/react";



export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TenstackProviders>
    <ClerkProvider publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
      appearance={{
        baseTheme: dark,
      }}
    >
        <NextUIProvider>
        <UserRoleProvider>
              {children}
              </UserRoleProvider>
        </NextUIProvider>
        </ClerkProvider>
    </TenstackProviders>
  )
}
