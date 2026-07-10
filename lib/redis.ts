import { Redis } from '@upstash/redis';

let redisClient: Redis | null = null;
export const getRedis = () => {
  if (!redisClient) {
    redisClient = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL || 'https://dummy.upstash.io',
      token: process.env.UPSTASH_REDIS_REST_TOKEN || 'dummy',
    });
  }
  return redisClient!;
};

// Fail-closed: returns a high sentinel (999) instead of null when Redis is down.
// This causes rate limit checks to conservatively block rather than pass through.
export async function safeRedisIncr(key: string, ttl?: number): Promise<number> {
  try {
    const redis = getRedis();
    const count = await redis.incr(key);
    if (count === 1 && ttl) {
      await redis.expire(key, ttl);
    }
    return count;
  } catch (err) {
    console.error('Redis error:', err);
    return 999;
  }
}

// Simple per-IP rate limit for dashboard endpoints (100 req/min)
export async function checkDashboardRateLimit(ip: string): Promise<boolean> {
  const key = `rl:dash:${ip}:${Math.floor(Date.now() / 60000)}`;
  const count = await safeRedisIncr(key, 60);
  return count <= 100;
}
