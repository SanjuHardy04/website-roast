import { Resend } from 'resend';

let resendClient: Resend | null = null;
export const getResend = () => {
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY || 'dummy_key');
  }
  return resendClient!;
};
