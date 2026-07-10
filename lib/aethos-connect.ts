const WEBHOOK_URL = process.env.AETHOS_WEBHOOK_URL;
const API_KEY = process.env.AETHOS_API_KEY;

export interface AethosEventData {
  amount?: number;
  email?: string;
  url?: string;
  scores?: Record<string, number>;
  reportId?: string;
  [key: string]: unknown;
}

export async function tellAethos(event: string, data: AethosEventData): Promise<void> {
  if (!WEBHOOK_URL || !API_KEY) {
    return;
  }

  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'x-api-key': API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        app: 'roastmypage',
        event,
        data,
      }),
    });
  } catch {
    // Fire-and-forget: don't throw on network errors
  }
}