import { NextResponse } from "next/server";
import crypto from 'crypto';

export async function POST(req) {
  try {
    const body = await req.json();
    const { product, quantity, totalAmount } = body;

    // EasyPaisa credentials
    const storeId = process.env.EASYPAISA_STORE_ID;
    const hashKey = process.env.EASYPAISA_HASH_KEY;
    const returnUrl = process.env.EASYPAISA_RETURN_URL;

    // Generate unique transaction ID
    const transactionId = 'EP' + Date.now();
    
    // EasyPaisa required parameters
    const postData = {
      storeId: storeId,
      orderId: transactionId,
      transactionAmount: totalAmount.toString(),
      transactionType: 'ECOMMERCE',
      mobileAccountNo: '', // Will be filled by user
      emailAddress: '',
      transactionDate: new Date().toISOString().replace(/[-:]/g, '').split('.')[0],
      bankIdentificationNumber: '',
      productDescription: `Luxury Watch: ${product.name}`,
      additionalInformation: JSON.stringify({
        productId: product._id,
        productName: product.name,
        quantity: quantity
      }),
    };

    // Generate hash
    const hashData = `${postData.storeId}&${postData.orderId}&${postData.transactionAmount}&${postData.transactionDate}&${hashKey}`;
    const hash = crypto.createHash('sha256').update(hashData).digest('hex');
    postData.hash = hash;

    // Store transaction
    const transaction = {
      id: transactionId,
      productId: product._id,
      productName: product.name,
      quantity: quantity,
      amount: totalAmount,
      status: 'pending',
      gateway: 'easypaisa',
      createdAt: new Date()
    };

    console.log('EasyPaisa Transaction:', transaction);

    return NextResponse.json({
      success: true,
      gateway: 'easypaisa',
      transactionId: transactionId,
      postData: postData,
      redirectUrl: 'https://easypay.easypaisa.com.pk/easypay/Index.jsf', // EasyPaisa payment URL
    });

  } catch (error) {
    console.error('EasyPaisa error:', error);
    return NextResponse.json({
      success: false,
      error: error.message
    });
  }
}