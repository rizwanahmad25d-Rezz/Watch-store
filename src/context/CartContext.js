'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('watchCart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('watchCart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (product) => {
    // REPLACE the entire cart with just this one product
    const cartItem = {
      ...product,
      quantity: 1,
      image: getValidImageUrl(product)
    }
    
    setCart([cartItem]) // Always set cart to contain only this one product
    setIsOpen(true) // Open cart drawer
  }

  // Helper function to get valid image URL
  const getValidImageUrl = (product) => {
    return product.image || 
           (product.images && product.images[0] && product.images[0].url) || 
           (product.images && product.images[0]) || 
           'https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=400'
  }

  const removeFromCart = (productId) => {
    setCart([]) // Clear the entire cart
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId)
      return
    }
    
    setCart(prevCart =>
      prevCart.map(item =>
        item._id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartItemsCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  return (
    <CartContext.Provider value={{
      cart,
      isOpen,
      setIsOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartItemsCount
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}