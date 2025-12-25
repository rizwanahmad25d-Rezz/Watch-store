import { NextResponse } from "next/server";
import crypto from 'crypto';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const responseData = Object.fromEntries(formData);

    // Verify the response
    const salt = process.env.JAZZCASH_INTEGRITY_SALT;
    const sortedValues = Object.values(responseData).sort();
    const hashString = sortedValues.join('&') + '&' + salt;
    const calculatedHash = crypto.createHash('md5').update(hashString).digest('hex');

    if (calculatedHash !== responseData.pp_SecureHash) {
      return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/payment/failed?reason=hash_mismatch`);
    }

    // Process the response
    if (responseData.pp_ResponseCode === '000') {
      // Success
      const transactionId = responseData.pp_TxnRefNo;
      
      // Update your database here
      console.log('JazzCash Payment Success:', transactionId);
      
      return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/payment/success?gateway=jazzcash&txn=${transactionId}`);
    } else {
      // Failed
      console.log('JazzCash Payment Failed:', responseData.pp_ResponseMessage);
      return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/payment/failed?gateway=jazzcash&reason=${responseData.pp_ResponseMessage}`);
    }

  } catch (error) {
    console.error('JazzCash return error:', error);
    return NextResponse.redirect(`${process.env.NEXTAUTH_URL}/payment/failed?reason=server_error`);
  }
}