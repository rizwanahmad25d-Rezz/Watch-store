'use client'

import { useState, useEffect } from 'react'
import { useUser } from '@clerk/nextjs'
import { useCart } from '@/context/CartContext'

export default function UserDashboard() {
  const { user } = useUser()
  const { addToCart, getCartItemsCount, setIsOpen } = useCart()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [addingProductId, setAddingProductId] = useState(null)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/products')
      const data = await response.json()
      if (data.success) {
        setProducts(data.data)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

 const handleAddToCart = async (product) => {
  setAddingProductId(product._id)
  
  // Ensure product has proper image data
  const productWithImage = {
    ...product,
    // Make sure image is properly set
    image: product.image || 
           (product.images && product.images[0] && product.images[0].url) || 
           (product.images && product.images[0]) || 
           null
  }
  
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  addToCart(productWithImage)
  setAddingProductId(null)
}
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (product.brand && product.brand.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (product.description && product.description.toLowerCase().includes(searchTerm.toLowerCase()))
    
    if (filter === 'all') return matchesSearch
    if (filter === 'featured') return matchesSearch && product.isFeatured
    if (filter === 'in-stock') return matchesSearch && (product.countInStock > 0)
    return matchesSearch && product.category === filter
  })

  const categories = ['all', 'Luxury', 'Sports', 'Dress', 'Smartwatch', 'Vintage', 'Diving', 'featured', 'in-stock']

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading luxury watches...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Luxury Watch Collection
              </h1>
              <p className="text-gray-600 mt-2">
                Discover exquisite timepieces from the world's finest watchmakers
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">
                  Welcome, {user?.firstName || 'User'}
                </p>
                <p className="text-sm text-gray-500">
                  {filteredProducts.length} of {products.length} watches
                </p>
              </div>
              
              {/* Cart Button */}
              <button
                onClick={() => setIsOpen(true)}
                className="relative p-2 text-gray-700 hover:text-yellow-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getCartItemsCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Rest of your existing code remains the same until the Add to Cart button */}

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* ... (filters and search code remains exactly the same) ... */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const imageUrl = product.image || 
                           (product.images && product.images[0] && product.images[0].url) || 
                           (product.images && product.images[0]) || 
                           null;
            
            const inStock = product.countInStock > 0;
            const stockQuantity = product.countInStock || 0;
            const isAdding = addingProductId === product._id;

            return (
              <div key={product._id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
                {/* Image Container */}
                <div className="relative h-60 bg-gray-100 overflow-hidden">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=500';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
                      <div className="text-center">
                        <div className="text-4xl mb-2">⌚</div>
                        <span className="text-gray-500 text-sm">No Image</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {product.isFeatured && (
                      <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-md">
                        ⭐ Featured
                      </span>
                    )}
                    {!inStock && (
                      <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-md">
                        Out of Stock
                      </span>
                    )}
                  </div>
                  
                  {/* Stock Badge */}
                  {inStock && (
                    <div className="absolute top-3 right-3">
                      <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold shadow-md">
                        {stockQuantity} left
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Product Info */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-lg text-gray-900 line-clamp-1 flex-1 mr-2">
                      {product.name}
                    </h3>
                    <span className="text-yellow-600 font-bold text-xl whitespace-nowrap">
                      ${product.price}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    {product.brand && (
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full font-medium">
                        {product.brand}
                      </span>
                    )}
                    {product.category && (
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        {product.category}
                      </span>
                    )}
                  </div>
                  
                  {product.description && (
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">
                      {product.description}
                    </p>
                  )}
                  
                  {/* Updated Add to Cart Button */}
                  <button 
                    onClick={() => handleAddToCart(product)}
                    disabled={!inStock || isAdding}
                    className={`w-full py-3.5 rounded-xl text-base font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                      inStock 
                        ? isAdding
                          ? 'bg-gray-400 text-white cursor-wait'
                          : 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white shadow-md hover:shadow-lg' 
                        : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {isAdding ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Adding...
                      </>
                    ) : inStock ? (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Add to Cart
                      </>
                    ) : (
                      'Out of Stock'
                    )}
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Empty State (same as before) */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-8xl mb-6">🕐</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No watches found</h3>
            <p className="text-gray-500 text-lg max-w-md mx-auto mb-6">
              {searchTerm || filter !== 'all' 
                ? "We couldn't find any watches matching your search criteria."
                : "No watches are available in the collection yet."}
            </p>
            {(searchTerm || filter !== 'all') && (
              <button 
                onClick={() => {
                  setSearchTerm('')
                  setFilter('all')
                }}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200"
              >
                Clear filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}