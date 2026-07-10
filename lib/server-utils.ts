import crypto from 'crypto';

export function getClientIp(req: { headers: { get: (name: string) => string | null } }): string {
  const realIp = req.headers.get('x-real-ip');
  const forwarded = req.headers.get('x-forwarded-for');
  return realIp || (forwarded ? forwarded.split(',')[0].trim() : '127.0.0.1');
}

export function maskIp(ip: string): string {
  const hash = crypto.createHash('sha256').update(ip).digest('hex').slice(0, 12);
  return `ip_${hash}`;
}
