// server/index.js
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
});

const app = express();

// allow your Vite dev app
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.post('/api/create-checkout-session', async (req, res) => {
  const { items } = req.body;
  // items: [{ name, amount, quantity, image? }]

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: items.map((i) => ({
        price_data: {
          currency: 'usd',
          unit_amount: i.amount,      // cents
          product_data: {
            name: i.name,
            images: i.image ? [i.image] : [],
          },
        },
        quantity: i.quantity,
      })),
      // Collect shipping (optional)
      shipping_address_collection: { allowed_countries: ['US', 'CA'] },

      // Where to send your customer after pay/cancel
      success_url: 'http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: 'http://localhost:5173/checkout',
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Stripe error' });
  }
});

app.listen(8787, () => {
  console.log('✅ Stripe server running http://localhost:8787');
});
