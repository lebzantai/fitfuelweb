import { NextResponse } from 'next/server';
import { siteConfig } from '@/content/site';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const webhookUrl = process.env[siteConfig.leadCapture.webhookEnv];

    if (webhookUrl) {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sheetName: siteConfig.leadCapture.sheetName,
          notifyEmail: siteConfig.leadCapture.notifyEmail,
          submittedAt: new Date().toISOString(),
          ...body
        })
      });

      if (!response.ok) {
        return NextResponse.json({ ok: false }, { status: 502 });
      }
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
