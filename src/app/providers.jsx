// app/providers.jsx
'use client';

import { ClerkProvider } from '@clerk/nextjs';
import React from 'react';

export default function Providers({ children }) {
  return (
    <ClerkProvider
      // app-level default: where users go after sign out
      afterSignOutUrl="/"
    >
      {children}
    </ClerkProvider>
  );
}
