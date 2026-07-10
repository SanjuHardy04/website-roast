export function getCurrency() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return (tz === 'Asia/Calcutta' || tz === 'Asia/Kolkata') ? 'INR' : 'USD';
  } catch {
    return 'USD';
  }
}

export function formatPrice(currency: 'INR' | 'USD'): string {
  return currency === 'INR' ? '₹199' : '$5';
}

export function formatPriceLabel(currency: 'INR' | 'USD'): string {
  return currency === 'INR' ? '₹199' : '$5';
}
