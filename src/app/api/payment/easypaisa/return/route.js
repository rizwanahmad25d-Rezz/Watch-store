import { NextResponse } from "next/server";
import crypto from 'crypto';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const responseData = Object.fromEntries(formData);

    // Verify response (you'd implement proper verification)
    const transactionId = responseData.orderId;
    const status = responseData.responseCode;

    if (status === '0000') {
      // Success
      console.log('EasyPaisa Payment Success:', transactionId);
      
      // Update your database here
      
      return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/payment/success?gateway=easypaisa&txn=${transactionId}`);
    } else {
      // Failed
      console.log('EasyPaisa Payment Failed:', responseData.responseDesc);
      return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/payment/failed?gateway=easypaisa&reason=${responseData.responseDesc}`);
    }

  } catch (error) {
    console.error('EasyPaisa return error:', error);
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/payment/failed?reason=server_error`);
  }
}