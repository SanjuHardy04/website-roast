import { NextResponse } from 'next/server';

export async function GET() {
  const key = process.env.WEB3FORMS_ACCESS_KEY || '';
  const appUrl = process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || '';

  // Test Web3Forms API directly from Vercel
  let web3formsTest: any = null;
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: key,
        subject: 'Debug test from Vercel',
        from_name: 'RoastMyPage Debug',
        email: 'debug@test.com',
        message: 'Testing from Vercel deployment',
      }),
    });
    const responseText = await res.text();
    web3formsTest = {
      status: res.status,
      statusText: res.statusText,
      body: responseText.slice(0, 500),
    };
  } catch (err: any) {
    web3formsTest = { error: err.message };
  }

  return NextResponse.json({
    web3forms_key_exists: key.length > 0,
    web3forms_key_length: key.length,
    web3forms_key_first4: key.slice(0, 4),
    web3forms_key_last4: key.slice(-4),
    expected_length: 36,
    length_match: key.length === 36,
    app_url: appUrl || '(not set)',
    node_env: process.env.NODE_ENV,
    web3forms_test: web3formsTest,
  });
}
