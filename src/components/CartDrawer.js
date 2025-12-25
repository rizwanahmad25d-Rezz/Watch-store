'use client'

import { useCart } from '@/context/CartContext'
import { useState } from 'react'

export default function CartDrawer() {
  const { 
    cart, 
    isOpen, 
    setIsOpen, 
    removeFromCart, 
    updateQuantity, 
    getCartTotal,
    getCartItemsCount,
    clearCart 
  } = useCart()

  const [paymentMethod, setPaymentMethod] = useState('jazzcash')
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStep, setPaymentStep] = useState('details')
  const [mobileNumber, setMobileNumber] = useState('')
  const [email, setEmail] = useState('')

  // Calculate order totals
  const subtotal = getCartTotal()
  const shipping = subtotal > 500 ? 0 : 15
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  const handleJazzCashPayment = async () => {
    if (cart.length === 0 || !mobileNumber) return
    
    setIsProcessing(true)
    setPaymentStep('processing')

    try {
      const product = cart[0]
      
      // Store order details
      localStorage.setItem('lastOrder', JSON.stringify({
        productName: product.name,
        quantity: product.quantity,
        totalAmount: total.toFixed(2),
        mobileNumber: mobileNumber,
        gateway: 'jazzcash'
      }))

      const response = await fetch('/api/payment/jazzcash', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product: product,
          quantity: product.quantity,
          totalAmount: total,
          mobileNumber: mobileNumber
        }),
      })

      const data = await response.json()

      if (data.success) {
        // For demonstration, we'll show a mock form
        // In production, you'd redirect to JazzCash
        setTimeout(() => {
          setPaymentStep('complete')
          // Simulate successful payment
          setTimeout(() => {
            clearCart()
            setIsOpen(false)
            window.location.href = `/payment/success?gateway=jazzcash&txn=${data.transactionId}`
          }, 2000)
        }, 3000)
        
        // In production, you would:
        // 1. Create a form with all postData
        // 2. Auto-submit to JazzCash URL
        // submitToJazzCash(data.postData, data.redirectUrl);
        
      } else {
        alert('JazzCash payment failed: ' + data.error)
        setPaymentStep('details')
      }
    } catch (error) {
      console.error('JazzCash error:', error)
      alert('Payment failed. Please try again.')
      setPaymentStep('details')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleEasyPaisaPayment = async () => {
    if (cart.length === 0 || !mobileNumber) return
    
    setIsProcessing(true)
    setPaymentStep('processing')

    try {
      const product = cart[0]
      
      localStorage.setItem('lastOrder', JSON.stringify({
        productName: product.name,
        quantity: product.quantity,
        totalAmount: total.toFixed(2),
        mobileNumber: mobileNumber,
        gateway: 'easypaisa'
      }))

      const response = await fetch('/api/payment/easypaisa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          product: product,
          quantity: product.quantity,
          totalAmount: total,
          mobileNumber: mobileNumber
        }),
      })

      const data = await response.json()

      if (data.success) {
        // Mock EasyPaisa payment flow
        setTimeout(() => {
          setPaymentStep('complete')
          setTimeout(() => {
            clearCart()
            setIsOpen(false)
            window.location.href = `/payment/success?gateway=easypaisa&txn=${data.transactionId}`
          }, 2000)
        }, 3000)
        
        // In production:
        // submitToEasyPaisa(data.postData, data.redirectUrl);
        
      } else {
        alert('EasyPaisa payment failed: ' + data.error)
        setPaymentStep('details')
      }
    } catch (error) {
      console.error('EasyPaisa error:', error)
      alert('Payment failed. Please try again.')
      setPaymentStep('details')
    } finally {
      setIsProcessing(false)
    }
  }

  const handlePayment = () => {
    if (paymentMethod === 'jazzcash') {
      handleJazzCashPayment()
    } else if (paymentMethod === 'easypaisa') {
      handleEasyPaisaPayment()
    }
  }

  const resetPayment = () => {
    setPaymentStep('details')
    setIsProcessing(false)
    setMobileNumber('')
    setEmail('')
  }

  // Function to auto-submit form (for production)
  const submitToGateway = (postData, url) => {
    const form = document.createElement('form')
    form.method = 'POST'
    form.action = url
    form.style.display = 'none'

    Object.keys(postData).forEach(key => {
      const input = document.createElement('input')
      input.type = 'hidden'
      input.name = key
      input.value = postData[key]
      form.appendChild(input)
    })

    document.body.appendChild(form)
    form.submit()
  }

  if (!isOpen) return null
  const currentProduct = cart.length > 0 ? cart[0] : null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-white">
        {/* Header */}
        <div className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-10 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {paymentStep === 'details' ? (
                  <button
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 rounded-lg px-4 py-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span className="font-semibold">Back to Shopping</span>
                  </button>
                ) : (
                  <button
                    onClick={resetPayment}
                    className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 rounded-lg px-4 py-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    <span className="font-semibold">Back</span>
                  </button>
                )}
              </div>
              
              <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-900">
                  {paymentStep === 'details' ? 'Checkout' : 
                   paymentStep === 'processing' ? 'Processing Payment' : 
                   'Payment Complete'}
                </h1>
                <p className="text-sm text-gray-600">
                  {paymentStep === 'details' ? 'Complete your purchase' :
                   paymentStep === 'processing' ? 'Please wait...' :
                   'Thank you for your order!'}
                </p>
              </div>

              <div className="w-24"></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="pt-20 pb-32 h-screen overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {!currentProduct ? (
              <div className="text-center py-20">
                <div className="text-8xl mb-6">🛒</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-xl font-semibold text-lg"
                >
                  Browse Watches
                </button>
              </div>
            ) : paymentStep === 'processing' ? (
              <div className="text-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-yellow-500 mx-auto mb-6"></div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {paymentMethod === 'jazzcash' ? 'Redirecting to JazzCash...' : 
                   paymentMethod === 'easypaisa' ? 'Redirecting to EasyPaisa...' : 
                   'Processing Payment...'}
                </h2>
                <p className="text-gray-600">Please wait while we redirect you to secure payment gateway...</p>
              </div>
            ) : paymentStep === 'complete' ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Payment Successful!</h2>
                <p className="text-gray-600 mb-8">Thank you for your purchase. Redirecting...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Product & Payment Details */}
                <div className="space-y-6">
                  {/* Product Summary */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
                    <div className="flex items-center space-x-4">
                      <img
                        src={currentProduct.image || 'https://images.unsplash.com/photo-1523170335258-f5ed6ed53cbb?w=200'}
                        alt={currentProduct.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{currentProduct.name}</h3>
                        <p className="text-gray-600">Quantity: {currentProduct.quantity}</p>
                        <p className="text-lg font-bold text-yellow-600">${currentProduct.price} each</p>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="bg-white rounded-2xl border border-gray-200 p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Method</h2>
                    
                    <div className="space-y-4">
                      {/* JazzCash Option */}
                      <div className={`flex items-center space-x-4 p-4 border-2 rounded-xl transition-colors ${
                        paymentMethod === 'jazzcash' ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300'
                      }`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="jazzcash"
                          checked={paymentMethod === 'jazzcash'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-5 h-5 text-green-500"
                        />
                        <div className="flex-1">
                          <label className="font-semibold text-gray-900">JazzCash</label>
                          <p className="text-sm text-gray-600">Pay via JazzCash Wallet</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <div className="w-6 h-6 bg-green-500 rounded flex items-center justify-center">
                              <span className="text-white text-xs font-bold">J</span>
                            </div>
                            <span className="text-xs text-gray-600">Fast & Secure</span>
                          </div>
                        </div>
                      </div>

                      {/* EasyPaisa Option */}
                      <div className={`flex items-center space-x-4 p-4 border-2 rounded-xl transition-colors ${
                        paymentMethod === 'easypaisa' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-300'
                      }`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="easypaisa"
                          checked={paymentMethod === 'easypaisa'}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-5 h-5 text-blue-500"
                        />
                        <div className="flex-1">
                          <label className="font-semibold text-gray-900">EasyPaisa</label>
                          <p className="text-sm text-gray-600">Pay via EasyPaisa Wallet</p>
                          <div className="flex items-center space-x-2 mt-2">
                            <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
                              <span className="text-white text-xs font-bold">E</span>
                            </div>
                            <span className="text-xs text-gray-600">Easy & Reliable</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Number Input */}
                    <div className="mt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        required
                      />
                      <p className="text-sm text-gray-500 mt-1">
                        Enter your {paymentMethod === 'jazzcash' ? 'Jazz' : 'Telenor'} number
                      </p>
                    </div>

                    {/* Email Input (Optional) */}
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-24">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Order Total</h2>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-3">
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span className="text-yellow-600">${total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm text-gray-600 mt-1">
                        <span>In PKR:</span>
                        <span>₨{(total * 280).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Button */}
                  <button
                    onClick={handlePayment}
                    disabled={isProcessing || !mobileNumber}
                    className={`w-full font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                      paymentMethod === 'jazzcash' 
                        ? 'bg-green-500 hover:bg-green-600 text-white' 
                        : 'bg-blue-500 hover:bg-blue-600 text-white'
                    }`}
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center space-x-2">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Processing...</span>
                      </div>
                    ) : (
                      `Pay with ${paymentMethod === 'jazzcash' ? 'JazzCash' : 'EasyPaisa'}`
                    )}
                  </button>

                  {/* Security Notice */}
                  <div className="mt-6 text-center">
                    <p className="text-xs text-gray-500">
                      🔒 Your payment is secure and encrypted
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Exchange rate: $1 = ₨280 (approximate)
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}