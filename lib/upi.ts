export function getUpiId(): string {
  return process.env.NEXT_PUBLIC_UPI_ID || '';
}

export function buildUpiUrl(amount: number, note: string): string {
  const upiId = getUpiId();
  if (!upiId) return '';
  return `upi://pay?pa=${encodeURIComponent(upiId)}&pn=RoastMyPage&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
}

export function getQrCodeUrl(upiUrl: string, size = 250): string {
  return `https://chart.googleapis.com/chart?chs=${size}x${size}&cht=qr&chl=${encodeURIComponent(upiUrl)}`;
}
