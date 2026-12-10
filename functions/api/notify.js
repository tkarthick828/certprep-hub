const TO_EMAIL = 'tkarthick828@gmail.com';

function clean(val, maxLen = 1000) {
  return String(val || '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: 'Invalid JSON payload' }, 400);
  }

  const type = clean(body?.type, 40);
  if (type !== 'youtube_submission' && type !== 'feedback') {
    return jsonResponse({ ok: false, error: 'Unsupported notification type' }, 400);
  }

  let subject = '';
  let text = '';

  if (type === 'youtube_submission') {
    const name = clean(body.name, 120);
    const email = clean(body.email, 160);
    const channel = clean(body.channelName || body.channel, 160);
    const youtubeUrl = clean(body.youtubeUrl || body.url, 400);
    const track = clean(body.certId || body.track, 80);
    const notes = clean(body.notes, 1000);

    if (!name || !youtubeUrl || !track) {
      return jsonResponse({ ok: false, error: 'Missing required YouTube submission fields' }, 400);
    }

    subject = `[AI Mock Certs] New YouTube Creator Link: ${track}`;
    text = [
      `New YouTube Creator Course Submission`,
      `Name: ${name}`,
      `Email: ${email || 'N/A'}`,
      `Channel: ${channel || 'N/A'}`,
      `Track: ${track}`,
      `YouTube URL: ${youtubeUrl}`,
      notes ? `Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  } else {
    const message = clean(body.message, 2000);
    const category = clean(body.category || body.rating, 80);
    const userEmail = clean(body.email, 160);
    const pageUrl = clean(body.pageUrl, 400);

    if (!message || message.length < 3) {
      return jsonResponse({ ok: false, error: 'Feedback message is too short' }, 400);
    }

    subject = `[AI Mock Certs] New User Feedback`;
    text = [
      `New User Feedback`,
      `Category/Rating: ${category || 'General'}`,
      `User Email: ${userEmail || 'Anonymous'}`,
      `Page URL: ${pageUrl || 'N/A'}`,
      ``,
      `Message:`,
      message,
    ].join('\n');
  }

  const resendKey = env?.RESEND_API_KEY;
  const fromEmail = env?.NOTIFY_FROM_EMAIL || 'onboarding@resend.dev';
  const web3Key = env?.WEB3FORMS_ACCESS_KEY;

  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [TO_EMAIL],
        subject,
        text,
      }),
    });
    if (!res.ok) {
      const errTxt = await res.text().catch(() => '');
      return jsonResponse({ ok: false, error: `Resend failed: ${res.status} ${errTxt}` }, 502);
    }
    return jsonResponse({ ok: true, provider: 'resend' });
  }

  if (web3Key) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: web3Key,
        subject,
        message: text,
      }),
    });
    if (!res.ok) {
      return jsonResponse({ ok: false, error: `Web3Forms failed: ${res.status}` }, 502);
    }
    return jsonResponse({ ok: true, provider: 'web3forms' });
  }

  // Graceful no-op when no email provider key is configured yet
  return jsonResponse({ ok: true, provider: 'noop' });
}
