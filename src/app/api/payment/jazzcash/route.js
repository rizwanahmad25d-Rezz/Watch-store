import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { product, quantity, totalAmount, mobileNumber } = body;

    console.log('🎵 JazzCash Payment Request Received:', {
      product: product.name,
      quantity,
      totalAmount: `$${totalAmount} (₨${(totalAmount * 280).toFixed(2)})`,
      mobileNumber,
      timestamp: new Date().toISOString()
    });

    // Validate mobile number
    const cleanMobile = mobileNumber.replace(/-/g, '');
    if (!/^03[0-9]{9}$/.test(cleanMobile)) {
      return NextResponse.json({
        success: false,
        error: 'Invalid Pakistani mobile number format. Use: 03XXXXXXXXX'
      });
    }

    // Simulate API processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate realistic transaction ID
    const transactionId = `JC${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    
    // Mock successful response
    const mockResponse = {
      success: true,
      gateway: 'jazzcash',
      transactionId: transactionId,
      merchantId: process.env.JAZZCASH_MERCHANT_ID,
      amount: totalAmount,
      currency: 'PKR',
      pkrAmount: (totalAmount * 280).toFixed(2),
      mobileNumber: mobileNumber,
      status: 'PENDING',
      message: 'Transaction initiated successfully',
      mock: true,
      simulation: {
        step: 'REDIRECT_TO_JAZZCASH',
        instructions: [
          '1. User would be redirected to JazzCash secure payment page',
          '2. User enters JazzCash MPIN to authorize payment',
          '3. Payment is processed instantly',
          '4. User is redirected back to merchant site with status'
        ],
        testCredentials: {
          testMobile: '03001234567',
          testMPIN: '1234',
          environment: 'SANDBOX'
        }
      }
    };

    // Log transaction for debugging
    console.log('💳 Mock JazzCash Transaction:', {
      transactionId,
      product: product.name,
      amount: totalAmount,
      status: 'PROCESSING'
    });

    return NextResponse.json(mockResponse);

  } catch (error) {
    console.error('❌ Mock JazzCash error:', error);
    return NextResponse.json({
      success: false,
      error: 'Payment processing failed: ' + error.message,
      code: 'PROCESSING_ERROR'
    });
  }
}