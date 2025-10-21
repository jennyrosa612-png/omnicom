"use client"
import {
  ClerkProvider,
  SignInButton,
  SignedIn,
  SignedOut,
  UserButton,
  SignOutButton,
  RedirectToSignIn,
  useUser 
} from '@clerk/nextjs'

export default function AuthButton() {
  const { isLoaded, isSignedIn, user } = useUser();
  
  if (!isLoaded) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <RedirectToSignIn />;
  }

  return (
    <div className="flex items-center gap-2 font-serif">
      <SignedIn>
        <UserButton />
      </SignedIn>
      <div className="hidden md:flex md:flex-col align-middle items-start">
        <p>Investor {" "}    
          {user && user.username
            ? user.username
            : user
              ? user.firstName
              : " FX User"}
        </p>
        Plan 101
      </div>
       
      <div>
        <SignedOut>
          <SignInButton>
            <div className="p-2 justify-center align-middle items-center bg-green-700">
              <svg width="40px" height="40px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#000000">
                {/* SVG path content */}
              </svg>
            </div>
          </SignInButton>
        </SignedOut>
      </div>
    </div>
  ) 
}
