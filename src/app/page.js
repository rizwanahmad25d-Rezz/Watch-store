import Link from 'next/link';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 border-b border-gray-800">
        <div className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
         Zamana_Watches
        </div>
        
        <div className="flex items-center space-x-6">
          <SignedIn>
            <Link href="/user/dashboard" className="hover:text-yellow-400 transition-colors">
              Browse Watches
            </Link>
            <Link href="/admin/dashboard" className="hover:text-yellow-400 transition-colors">
              Admin Dashboard
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <Link href="/sign-in" className="bg-yellow-500 hover:bg-yellow-600 px-6 py-2 rounded-lg font-semibold transition-colors">
              Sign In
            </Link>
          </SignedOut>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="text-center px-6 py-20">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
          Timeless Elegance
        </h1>
        <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
          Discover our exclusive collection of luxury timepieces that combine precision engineering with exquisite craftsmanship.
        </p>
        
        <div className="flex justify-center space-x-4">
          <SignedOut>
            <Link href="/sign-up" className="bg-yellow-500 hover:bg-yellow-600 px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
              Start Your Collection
            </Link>
            <Link href="/sign-in" className="border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
              Sign In
            </Link>
          </SignedOut>
          <SignedIn>
            <Link href="/user/dashboard" className="bg-yellow-500 hover:bg-yellow-600 px-8 py-3 rounded-lg text-lg font-semibold transition-colors">
              Browse Collection
            </Link>
          </SignedIn>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🕐</div>
            <h3 className="text-xl font-semibold mb-2">Precision Timekeeping</h3>
            <p className="text-gray-400">Swiss-made movements with chronometer certification</p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">💎</div>
            <h3 className="text-xl font-semibold mb-2">Premium Materials</h3>
            <p className="text-gray-400">Crafted from the finest stainless steel and sapphire crystal</p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">Worldwide Shipping</h3>
            <p className="text-gray-400">Free insured delivery to your doorstep</p>
          </div>
        </div>
      </section>
    </div>
  );
}