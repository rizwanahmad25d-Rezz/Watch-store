'use client'

import { CartProvider } from '../../context/CartContext'
import CartDrawer from '../../components/CartDrawer'

export default function DashboardLayout({ children }) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        {children}
        <CartDrawer />
      </div>
    </CartProvider>
  )
}