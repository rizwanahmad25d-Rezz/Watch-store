// components/Header.jsx
'use client';

import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs';

export default function Header() {
  return (
    <header style={{ display: 'flex', gap: 12, padding: 12 }}>
      <div>My App</div>

      <div style={{ marginLeft: 'auto' }}>
        <SignedIn>
          {/* default UserButton dropdown includes a Sign out option */}
          <UserButton />
        </SignedIn>

        <SignedOut>
          <SignInButton>Sign in</SignInButton>
        </SignedOut>
      </div>
    </header>
  );
}
