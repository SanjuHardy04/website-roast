import Razorpay from 'razorpay';

let razorpayClient: Razorpay | null = null;

export const getRazorpay = () => {
  if (!razorpayClient) {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      console.warn("RAZORPAY keys are missing");
    }
    razorpayClient = new (Razorpay as any)({
      key_id: process.env.RAZORPAY_KEY_ID || 'dummy_key',
      key_secret: process.env.RAZORPAY_KEY_SECRET || 'dummy_secret',
    });
  }
  return razorpayClient!;
};
