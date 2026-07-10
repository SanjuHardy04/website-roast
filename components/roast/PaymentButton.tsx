'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/Button';
import { LoadingDots } from '@/components/ui/LoadingDots';
import { toast } from '@/components/ui/Toast';
import { generateHash } from '@/lib/utils';
import { getCurrency, formatPriceLabel } from '@/lib/currency';
import { buildUpiUrl } from '@/lib/upi';
import { Lock, Smartphone, CreditCard, Clock, Check, ExternalLink } from 'lucide-react';
import QRCode from 'qrcode';

interface PaymentButtonProps {
  inputData: { url: string; text: string };
  onPaymentSuccess: (token: string) => void;
}

export function PaymentButton({ inputData, onPaymentSuccess }: PaymentButtonProps) {
  const [loading, setLoading] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('USD');
  const [currencyDetected, setCurrencyDetected] = useState(false);
  const [paymentMode, setPaymentMode] = useState<'upi' | 'online'>('upi');
  const [paidClicked, setPaidClicked] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const qrGenerated = useRef(false);

  useEffect(() => {
    setCurrency(getCurrency());
    setCurrencyDetected(true);
  }, []);

  const upiId = process.env.NEXT_PUBLIC_UPI_ID || '';
  const isIndian = currency === 'INR';
  const amount = isIndian ? 199 : 5;
  const upiUrl = isIndian ? buildUpiUrl(amount, 'RoastMyPage Audit') : '';

  useEffect(() => {
    if (upiUrl && !qrGenerated.current) {
      qrGenerated.current = true;
      QRCode.toDataURL(upiUrl, { width: 250, margin: 1, color: { dark: '#000000', light: '#FFFFFF' } })
        .then(url => setQrDataUrl(url))
        .catch(() => {});
    }
  }, [upiUrl]);

  const handleManualConfirm = async () => {
    setPaidClicked(true);
    setLoading(true);
    const content = inputData.url || inputData.text;
    const page_input_hash = generateHash(content);

    try {
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: amount * 100, currency, page_input_hash, is_upi: true }),
      });

      const orderData = await res.json();
      if (!res.ok) throw new Error(orderData.error || 'Failed');

      onPaymentSuccess(orderData.analysis_token);
    } catch (err: any) {
      toast({ title: 'Error', message: err.message, type: 'error' });
      setLoading(false);
      setPaidClicked(false);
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
      <motion.div
        className="absolute -left-24 -bottom-24 w-60 h-60 bg-gradient-to-br from-emerald-500/15 to-transparent rounded-full blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10">
        <div className="mb-5">
          <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5">Unlock Full Audit</h3>
          <p className="text-zinc-400 text-xs sm:text-sm">One-time payment. 3 audits.</p>
        </div>

        {isIndian && (
          <div className="flex mb-6 bg-white/5 rounded-xl p-1">
            <button
              onClick={() => setPaymentMode('upi')}
              className={`flex-1 py-2 text-[10px] sm:text-xs uppercase tracking-widest font-bold rounded-lg transition-colors ${paymentMode === 'upi' ? 'bg-emerald-500 text-black' : 'text-zinc-500 hover:text-white'}`}
            >
              <Smartphone className="w-3.5 h-3.5 inline mr-1.5" />
              UPI
            </button>
            <button
              onClick={() => setPaymentMode('online')}
              className={`flex-1 py-2 text-[10px] sm:text-xs uppercase tracking-widest font-bold rounded-lg transition-colors ${paymentMode === 'online' ? 'bg-emerald-500 text-black' : 'text-zinc-500 hover:text-white'}`}
            >
              <CreditCard className="w-3.5 h-3.5 inline mr-1.5" />
              Card / Netbanking
            </button>
          </div>
        )}

        <div className="flex items-end justify-center mb-6 gap-1">
          <span className="text-3xl sm:text-4xl font-bold text-gradient">
            {formatPriceLabel(currency)}
          </span>
        </div>

        {paymentMode === 'upi' && isIndian && upiId ? (
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 inline-block mx-auto min-w-[220px] min-h-[220px] flex items-center justify-center">
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrDataUrl}
                  alt="UPI QR Code"
                  width={220}
                  height={220}
                  className="mx-auto"
                />
              ) : (
                <LoadingDots />
              )}
            </div>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">
              Scan with GPay, PhonePe, or any UPI app
            </p>

            <a
              href={upiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl hover:bg-emerald-500/20 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open in UPI App
            </a>

            {!paidClicked ? (
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  size="lg"
                  className="w-full font-bold bg-emerald-500 text-black hover:bg-emerald-400 rounded-xl"
                  onClick={handleManualConfirm}
                  disabled={loading}
                >
                  {loading ? <LoadingDots /> : 'I\'ve paid — Verify'}
                </Button>
              </motion.div>
            ) : (
              <div className="flex items-center justify-center gap-2 text-emerald-400 text-xs">
                <Check className="w-4 h-4" />
                Payment recorded. Redirecting...
              </div>
            )}

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-600">
              <Clock className="w-3 h-3" />
              Manual verification — token activates instantly
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {!isIndian && (
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
                <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">International payments</p>
                <p className="text-zinc-400 text-[10px]">Coming soon. Contact support for alternative payment methods.</p>
              </div>
            )}

            {isIndian && (
              <div className="bg-zinc-800/50 rounded-xl p-4 border border-white/5">
                <CreditCard className="w-5 h-5 text-zinc-500 mx-auto mb-2" />
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Coming Soon</p>
                <p className="text-zinc-600 text-[10px]">Credit card & netbanking payments are on the way.</p>
              </div>
            )}

            <Button
              size="lg"
              className="w-full font-bold bg-white/10 text-zinc-500 rounded-xl cursor-not-allowed"
              disabled
            >
              Pay {formatPriceLabel(currency)} securely
            </Button>
          </div>
        )}

        <div className="mt-5 flex items-center justify-center gap-3 sm:gap-4 text-[10px] sm:text-xs text-zinc-500">
          <span className="flex items-center gap-1.5">
            <Lock className="w-3 h-3" />
            Secure checkout
          </span>
          {!isIndian && (
            <>
              <span>•</span>
              <motion.button
                className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors"
                onClick={() => setCurrency('INR')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Pay in INR (₹)
              </motion.button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
