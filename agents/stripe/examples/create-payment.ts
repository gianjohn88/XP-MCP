// Example: Create Stripe payment intent
const SECRET_KEY = process.env.STRIPE_SECRET_KEY;

async function createPaymentIntent(amount: number, currency = 'usd') {
  const response = await fetch('https://api.stripe.com/v1/payment_intents', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: `amount=${amount}&currency=${currency}`,
  });
  return response.json();
}

async function main() {
  const paymentIntent = await createPaymentIntent(1000); // $10.00
  console.log(paymentIntent);
}
main().catch(console.error);
