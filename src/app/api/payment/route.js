import { NextResponse } from "next/server";
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const body = await req.json();
    const { product, quantity } = body;

    // Calculate total amount
    const unitAmount = Math.round(product.price * 100); // Convert to cents
    const totalAmount = unitAmount * quantity;

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: product.name,
              description: product.description || `Luxury ${product.category} watch`,
              images: product.image ? [product.image] : [],
            },
            unit_amount: unitAmount,
          },
          quantity: quantity,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.NEXTAUTH_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/payment/cancel`,
      metadata: {
        productId: product._id,
        productName: product.name,
        quantity: quantity.toString(),
      },
    });

    return NextResponse.json({ 
      success: true, 
      sessionId: session.id 
    });
  } catch (error) {
    console.error('Payment error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    });
  }
}