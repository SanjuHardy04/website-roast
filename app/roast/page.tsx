'use client';

import { Suspense, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { InputPanel } from '@/components/roast/InputPanel';
import { PaymentButton } from '@/components/roast/PaymentButton';
import { ScanningScreen } from '@/components/roast/ScanningScreen';
import { toast } from '@/components/ui/Toast';

function RoastPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlParam = searchParams?.get('url') || '';

  const [phase, setPhase] = useState<'input' | 'payment' | 'analysis'>('input');
  const [inputData, setInputData] = useState({ url: urlParam, text: '' });
  const [streamText, setStreamText] = useState('');

  useEffect(() => {
    if (urlParam) {
      setInputData({ url: urlParam, text: '' });
    }
  }, [urlParam]);

  const handleProceedToPayment = (data: { url: string; text: string }) => {
    setInputData(data);
    setPhase('payment');
  };

  const handlePaymentSuccess = async (token: string) => {
    setPhase('analysis');
    
    try {
      const res = await fetch('/api/roast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          analysis_token: token,
          page_url: inputData.url,
          page_text: inputData.text
        })
      });

      if (!res.body) throw new Error("No response body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;

      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        const chunkValue = decoder.decode(value, { stream: true });
        
        const lines = chunkValue.split('\n');
        for (const line of lines) {
          if (!line.trim()) continue;
          try {
            const data = JSON.parse(line);
            if (data.type === 'delta') {
              setStreamText(prev => prev + data.text);
            } else if (data.type === 'error') {
              toast({ title: 'Analysis Error', message: data.message, type: 'error' });
              setPhase('input'); // fallback
              return;
            } else if (data.type === 'complete') {
              router.push(`/report/${data.report_id}`);
              return;
            }
          } catch (e) {}
        }
      }

    } catch (err: any) {
      toast({ title: 'Error', message: err.message, type: 'error' });
      setPhase('input');
    }
  };

  return (
    <>
      {phase === 'input' && (
        <InputPanel initialUrl={inputData.url} onProceed={handleProceedToPayment} />
      )}
      
      {phase === 'payment' && (
        <div className="w-full flex justify-center mt-8">
          <PaymentButton inputData={inputData} onPaymentSuccess={handlePaymentSuccess} />
        </div>
      )}

      {phase === 'analysis' && (
        <ScanningScreen streamText={streamText} />
      )}
    </>
  );
}

export default function RoastPage() {
  return (
    <div className="container mx-auto px-4 py-16 min-h-[80vh] flex flex-col items-center justify-center">
      <Suspense fallback={<div>Loading...</div>}>
        <RoastPageContent />
      </Suspense>
    </div>
  );
}
