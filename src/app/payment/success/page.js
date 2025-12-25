'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function PaymentSuccess() {
  const searchParams = useSearchParams()
  const gateway = searchParams.get('gateway')
  const transactionId = searchParams.get('txn')
  const [orderDetails, setOrderDetails] = useState(null)

  useEffect(() => {
    const storedOrder = localStorage.getItem('lastOrder')
    if (storedOrder) {
      setOrderDetails(JSON.parse(storedOrder))
      // Don't remove immediately for demo
      setTimeout(() => {
        localStorage.removeItem('lastOrder')
      }, 5000)
    }
  }, [])

  const getGatewayInfo = () => {
    const gateways = {
      jazzcash: {
        name: 'JazzCash',
        logo: '🎵',
        color: 'bg-green-500',
        support: 'JazzCash Support: 4444',
        description: 'Mobile Wallet Payment'
      },
      easypaisa: {
        name: 'EasyPaisa', 
        logo: '📱',
        color: 'bg-blue-500',
        support: 'EasyPaisa Support: 3737',
        description: 'Mobile Wallet Payment'
      }
    }
    return gateways[gateway] || gateways.jazzcash
  }

  const gatewayInfo = getGatewayInfo()

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        {/* Gateway Logo */}
        <div className={`w-20 h-20 ${gatewayInfo.color} rounded-full flex items-center justify-center mx-auto mb-6 text-3xl text-white`}>
          {gatewayInfo.logo}
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Payment Successful! 🎉
        </h1>
        
        <p className="text-gray-600 mb-2">
          Thank you for your purchase via {gatewayInfo.name}
        </p>
        <p className="text-gray-600 mb-6">
          {gatewayInfo.description}
        </p>

        {/* Order Details */}
        {orderDetails && (
          <div className="bg-gray-50 rounded-xl p-6 mb-6 text-left border border-gray-200">
            <h3 className="font-semibold text-gray-900 mb-3 text-lg border-b pb-2">
              Order Confirmation
            </h3>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Product:</span>
                <span className="font-semibold">{orderDetails.productName}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Quantity:</span>
                <span className="font-semibold">{orderDetails.quantity}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount:</span>
                <span className="font-semibold">${orderDetails.totalAmount}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">PKR Amount:</span>
                <span className="font-semibold">₨{orderDetails.pkrAmount}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Mobile Number:</span>
                <span className="font-semibold">{orderDetails.mobileNumber}</span>
              </div>
              
              {transactionId && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Transaction ID:</span>
                  <span className="font-semibold text-sm">{transactionId}</span>
                </div>
              )}
            </div>

            {/* Demo Notice */}
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-yellow-800 text-sm text-center">
                🚀 <strong>Demo Mode:</strong> This was a simulated payment
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/user/dashboard"
            className="block w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow-md"
          >
            Continue Shopping
          </Link>
          
          <button
            onClick={() => window.print()}
            className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Print Receipt
          </button>

          <Link
            href="/"
            className="block w-full border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Back to Home
          </Link>
        </div>

        {/* Support Information */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-2">
            {gatewayInfo.support}
          </p>
          <p className="text-xs text-gray-400">
            A confirmation SMS has been sent to your mobile number
          </p>
        </div>
      </div>
    </div>
  )
}