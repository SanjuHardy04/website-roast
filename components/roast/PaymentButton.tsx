'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { LoadingDots } from '@/components/ui/LoadingDots';
import { toast } from '@/components/ui/Toast';
import { generateHash } from '@/lib/utils';

// Using razorpay script manually here or in layout.
// Ensure <script src="https://checkout.razorpay.com/v1/checkout.js"></script> is in layout

interface PaymentButtonProps {
  inputData: { url: string; text: string };
  onPaymentSuccess: (token: string) => void;
}

export function PaymentButton({ inputData, onPaymentSuccess }: PaymentButtonProps) {
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('USD');
  const [currencyDetected, setCurrencyDetected] = useState(false);

  useEffect(() => {
    // Basic timezone detection for pricing
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz === 'Asia/Calcutta' || tz === 'Asia/Kolkata') {
        setCurrency('INR');
      }
      setCurrencyDetected(true);
    } catch (e) {
      setCurrencyDetected(true);
    }
  }, []);

  const handlePayment = async () => {
    setLoading(true);
    const content = inputData.url || inputData.text;
    const page_input_hash = generateHash(content);

    try {
      // 1. Create order
      const amountStr = currency === 'INR' ? '19900' : '500'; // 199 INR or 5 USD
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: parseInt(amountStr, 10), currency, page_input_hash }),
      });

      const orderData = await res.json();

      if (!res.ok) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      // 2. Open Razorpay Modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, 
        amount: orderData.amount,
        currency: orderData.currency,
        name: "RoastMyPage",
        description: "10-Point Landing Page Conversion Audit",
        order_id: orderData.order_id,
        handler: async function (response: any) {
          // 3. Verify Payment
          try {
            toast({ title: 'Verifying payment...' });
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                page_input_hash,
                amount: parseInt(amountStr, 10),
                currency
              }),
            });
            const verifyData = await verifyRes.json();
            
            if (!verifyRes.ok) throw new Error(verifyData.error || 'Verification failed');
            
            // Proceed to analysis
            onPaymentSuccess(verifyData.analysis_token);
          } catch (err: any) {
            toast({ title: 'Payment Verification Error', message: err.message, type: 'error' });
            setLoading(false);
          }
        },
        prefill: { name: '', email: '', contact: '' },
        theme: { color: "#FF4D4D" },
        modal: {
          ondismiss: function() {
            setLoading(false);
            toast({ title: 'Payment cancelled', type: 'info' });
          }
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any){
        toast({ title: 'Payment failed', message: response.error.description, type: 'error' });
        setLoading(false);
      });
      rzp.open();

    } catch (err: any) {
      toast({ title: 'Error', message: err.message, type: 'error' });
      setLoading(false);
    }
  };

  if (!currencyDetected) return null;

  return (
    <div className="w-full max-w-md mx-auto rounded-xl border border-border bg-surface p-8 text-center shadow-xl">
      <div className="mb-6">
        <h3 className="text-xl font-display font-medium text-white mb-2">Unlock Full Audit</h3>
        <p className="text-sm text-zinc-400">One-time payment. Instant results.</p>
      </div>

      <div className="flex items-end justify-center mb-8 gap-2">
        <span className="text-4xl font-display font-bold text-accent">
          {currency === 'INR' ? '₹199' : '$5'}
        </span>
      </div>

      <Button 
        size="lg" 
        className="w-full font-bold bg-white text-black hover:bg-zinc-200" 
        onClick={handlePayment} 
        disabled={loading}
      >
        {loading ? <LoadingDots /> : `Pay ${currency === 'INR' ? '₹199' : '$5'} securely`}
      </Button>

      <div className="mt-6 flex items-center justify-center gap-4 text-xs text-zinc-500">
        <span>🔒 Secure checkout</span>
        <span>•</span>
        <button className="underline" onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}>
          Toggle {currency === 'INR' ? 'USD ($)' : 'INR (₹)'}
        </button>
      </div>
    </div>
  );
}
