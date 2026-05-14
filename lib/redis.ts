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
