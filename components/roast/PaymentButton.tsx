'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { LoadingDots } from '@/components/ui/LoadingDots';
import { toast } from '@/components/ui/Toast';
import { generateHash } from '@/lib/utils';
import { Lock, RefreshCw } from 'lucide-react';

interface PaymentButtonProps {
  inputData: { url: string; text: string };
  onPaymentSuccess: (token: string) => void;
}

export function PaymentButton({ inputData, onPaymentSuccess }: PaymentButtonProps) {
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('USD');
  const [currencyDetected, setCurrencyDetected] = useState(false);

  useEffect(() => {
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
      const amountStr = currency === 'INR' ? '19900' : '500';
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: parseInt(amountStr, 10), currency, page_input_hash }),
      });

      const orderData = await res.json();

      if (!res.ok) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, 
        amount: orderData.amount,
        currency: orderData.currency,
        name: "RoastMyPage",
        description: "10-Point Landing Page Conversion Audit",
        order_id: orderData.order_id,
        handler: async function (response: any) {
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
            
            onPaymentSuccess(verifyData.analysis_token);
          } catch (err: any) {
            toast({ title: 'Payment Verification Error', message: err.message, type: 'error' });
            setLoading(false);
          }
        },
        prefill: { name: '', email: '', contact: '' },
        theme: { color: "#10b981" },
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
    <motion.div 
      className="w-full max-w-sm mx-auto glass-glow-intense rounded-2xl p-5 sm:p-6 md:p-8 text-center relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Animated background glow */}
      <motion.div
        className="absolute -left-24 -bottom-24 w-60 h-60 bg-gradient-to-br from-emerald-500/15 to-transparent rounded-full blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10">
        <div className="mb-5">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5">Unlock Full Audit</h3>
          <p className="text-zinc-400 text-xs sm:text-sm">One-time payment. Instant results.</p>
        </div>

        <div className="flex items-end justify-center mb-6 gap-1">
          <span className="text-3xl sm:text-4xl font-bold text-gradient">
            {currency === 'INR' ? '₹199' : '$5'}
          </span>
        </div>

        <motion.div
          whileHover={{ scale: loading ? 1 : 1.02 }}
          whileTap={{ scale: loading ? 1 : 0.98 }}
        >
          <Button 
            size="lg" 
            className="w-full font-bold bg-white text-black hover:bg-zinc-200 rounded-xl" 
            onClick={handlePayment} 
            disabled={loading}
          >
            {loading ? <LoadingDots /> : `Pay ${currency === 'INR' ? '₹199' : '$5'} securely`}
          </Button>
        </motion.div>

        <div className="mt-5 flex items-center justify-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-zinc-500">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3 h-3" />
            Secure checkout
          </span>
          <span>•</span>
          <motion.button 
            className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
            onClick={() => setCurrency(currency === 'INR' ? 'USD' : 'INR')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <RefreshCw className="w-3 h-3" />
            Toggle {currency === 'INR' ? 'USD ($)' : 'INR (₹)'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
