import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    return NextResponse.json({
      webhookUrl: 'https://your-aethos.com/api/v1/apps/roastmypage',
      apiKey: 'key_xyz123',
      instructions: '1. Go to https://aethos.com/dashboard\n2. Create a new app "RoastMyPage"\n3. Copy the Webhook URL and API Key\n4. Add to your .env file:\nAETHOS_WEBHOOK_URL=https://your-aethos.com/api/v1/apps/roastmypage\nAETHOS_API_KEY=your-api-key-here',
    });
  } catch (error: unknown) {
    console.error('AethOS Connect Error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}