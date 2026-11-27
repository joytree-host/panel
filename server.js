
const express = require('express');
const fetch   = require('node-fetch');
const app     = express();
const PORT    = process.env.PORT || 3000;

// ─── Parse JSON bodies so POST/PUT payloads arrive as objects ─────────────────
// IMPORTANT: These MUST be registered before any routes or they won't work
app.use(express.raw({ type: 'application/octet-stream', limit: '500mb' }));
app.use(express.json({ limit: '50mb' }));

// ─── CORS – allow every origin so your Vercel / Render / localhost front-end works ─
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization, X-API-Key');
  if (req.method === 'OPTIONS') return res.sendStatus(204);   // preflight
  next();
});

// ─── Resend email (OTP + Welcome) ─────────────────────────────────────────────
const { Resend } = require('resend');
const resend = new Resend(process.env.RESEND_API_KEY || 're_XWuWcnMy_GkqGQcucsGerjtUhzokLkF8p');

// Since you have no custom domain, use Resend's shared dev sender
// (onboarding@resend.dev is whitelisted for testing — only delivers to verified emails)
const FROM_EMAIL = 'Treetrodactly <onboarding@resend.dev>';
const SITE_NAME  = 'Treetrodactly';
const SITE_URL   = 'https://joytree-hosting.onrender.com';
const SITE_LOGO  = 'https://joytree-hosting.onrender.com/logo.png';

// Image URLs for emails — hosted on postimg.cc (permanent CDN)
const IMG_LOGO    = 'https://i.postimg.cc/d3vTSdgF/IMG-20260328-WA0006(3).jpg'; // logo/icon
const IMG_WELCOME = 'https://i.postimg.cc/d3vTSdgF/IMG-20260328-WA0006(3).jpg'; // welcome logo variant
const IMG_HERO    = 'https://i.postimg.cc/d3vTSdgF/IMG-20260328-WA0006(3).jpg'; // hero banner

// In-memory OTP store: { email -> { code, expiresAt, userData } }
// This is fine for a single-instance server (Render free tier = 1 instance)
const _otpStore = new Map();

// ── Generate + store a 6-digit OTP ────────────────────────────────────────────
function _genOTP(email, userData) {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  _otpStore.set(email.toLowerCase(), {
    code,
    expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    userData,
    attempts: 0
  });
  return code;
}

// ── Send OTP email via Resend ──────────────────────────────────────────────────
async function _sendOTPEmail(email, name, code) {
  // Split code into individual digits for stylised display
  const digits = String(code).split('');
  const digitBoxes = digits.map(d =>
    `<td style="padding:0 4px;">
       <div style="width:44px;height:56px;background:#020617;border:2px solid #10b981;border-radius:10px;
                   display:inline-block;line-height:56px;text-align:center;
                   font-size:1.9rem;font-weight:900;color:#10b981;font-family:'Courier New',monospace;
                   letter-spacing:0;box-shadow:0 0 14px rgba(16,185,129,0.25);">${d}</div>
     </td>`
  ).join('');

  const { data, error } = await resend.emails.send({
    from: FROM_EMAIL,
    to:   [email],
    subject: `${code} is your ${SITE_NAME} verification code`,

    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="dark">
  <title>Verify your ${SITE_NAME} account</title>
</head>
<body style="margin:0;padding:0;background:#020617;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;-webkit-font-smoothing:antialiased;">

  <!-- Outer wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#020617;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">

          <!-- ── LOGO HEADER ─────────────────────────────────────────── -->
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <!-- Logo image — full URL, no base64, renders in all major email clients -->
              <a href="${SITE_URL}" style="text-decoration:none;display:inline-block;">
                <img src="${IMG_LOGO}"
                     alt="${SITE_NAME}"
                     width="110" height="110"
                     style="display:block;border-radius:22px;border:2px solid rgba(16,185,129,0.4);
                            box-shadow:0 8px 32px rgba(16,185,129,0.25);margin:0 auto 14px;">
                <!-- Text fallback below the image -->
                <div style="background:#10b981;border-radius:12px;padding:10px 22px;display:inline-block;margin-top:2px;">
                  <span style="font-size:1.25rem;font-weight:900;color:#fff;letter-spacing:-0.01em;
                               text-transform:uppercase;font-family:Arial,sans-serif;">${SITE_NAME}</span>
                </div>
              </a>
            </td>
          </tr>

          <!-- ── MAIN CARD ───────────────────────────────────────────── -->
          <tr>
            <td style="background:#0f172a;border:1px solid rgba(16,185,129,0.18);border-radius:20px;
                        padding:40px 36px;text-align:center;
                        box-shadow:0 24px 64px rgba(0,0,0,0.5);">

              <!-- Shield icon row -->
              <div style="width:52px;height:52px;background:rgba(16,185,129,0.1);border:1.5px solid rgba(16,185,129,0.3);
                          border-radius:14px;margin:0 auto 20px;line-height:52px;font-size:1.5rem;">&#x1F510;</div>

              <h1 style="margin:0 0 8px;color:#f1f5f9;font-size:1.45rem;font-weight:800;letter-spacing:-0.02em;">
                Your Verification Code
              </h1>
              <p style="margin:0 0 28px;color:#64748b;font-size:0.9rem;line-height:1.6;">
                Hi <strong style="color:#94a3b8;">${name}</strong> &mdash; enter this code to verify<br>
                your <span style="color:#10b981;font-weight:700;">${SITE_NAME}</span> account.
              </p>

              <!-- ── OTP DIGIT BOXES ──────────────────────────────── -->
              <table cellpadding="0" cellspacing="0" style="margin:0 auto 28px;">
                <tr>${digitBoxes}</tr>
              </table>

              <!-- Divider -->
              <div style="height:1px;background:rgba(148,163,184,0.08);margin:0 0 20px;"></div>

              <!-- Expiry notice -->
              <table cellpadding="0" cellspacing="0" style="margin:0 auto;">
                <tr>
                  <td style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);
                              border-radius:10px;padding:10px 20px;text-align:center;">
                    <span style="color:#f59e0b;font-size:0.8rem;font-weight:700;letter-spacing:0.02em;">
                      &#x23F1; Expires in 10 minutes
                    </span>
                  </td>
                </tr>
              </table>

              <p style="margin:20px 0 0;color:#334155;font-size:0.72rem;line-height:1.6;">
                Didn't request this? You can safely ignore this email.<br>
                Your account won't be created until the code is entered.
              </p>
            </td>
          </tr>

          <!-- ── SECURITY NOTE ───────────────────────────────────────── -->
          <tr>
            <td style="padding:20px 0 0;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:rgba(15,23,42,0.6);border:1px solid rgba(148,163,184,0.08);
                              border-radius:12px;padding:16px 20px;">
                    <table cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding-right:12px;vertical-align:top;font-size:1rem;">&#x1F512;</td>
                        <td>
                          <div style="color:#94a3b8;font-size:0.75rem;font-weight:700;
                                      text-transform:uppercase;letter-spacing:0.06em;margin-bottom:4px;">
                            Security Tip
                          </div>
                          <div style="color:#475569;font-size:0.75rem;line-height:1.55;">
                            ${SITE_NAME} will never ask for this code over chat or phone.
                            Do not share it with anyone.
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ── FOOTER ──────────────────────────────────────────────── -->
          <tr>
            <td style="padding:28px 0 8px;text-align:center;">
              <p style="margin:0 0 6px;color:#1e293b;font-size:0.68rem;">
                &copy; ${new Date().getFullYear()} ${SITE_NAME} &middot; Cloud Hosting Platform
              </p>
              <a href="${SITE_URL}" style="color:#10b981;font-size:0.68rem;text-decoration:none;">
                ${SITE_URL}
              </a>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`
  });
  if (error) {
    console.error('[Resend] OTP email error:', JSON.stringify(error));
    throw new Error(error.message || JSON.stringify(error));
  }
  console.log('[Resend] OTP email sent, id:', data?.id);
  return data;
}

// ── Send welcome email via Resend ──────────────────────────────────────────────
async function _sendWelcomeEmail(email, name, username) {
  const year = new Date().getFullYear();

  const { data, error } = await resend.emails.send({
    from: FROM_EMAIL,
    to:   [email],
    subject: `Welcome to ${SITE_NAME}, ${name} — you're in! 🎉`,

    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Welcome to ${SITE_NAME}</title>
</head>
<body style="margin:0;padding:0;background:#020617;font-family:Arial,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#020617;padding:0;">
<tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">

  <!-- ══ FULL-WIDTH HERO BANNER (top, no padding, no border-radius) ══ -->
  <tr><td style="padding:0;line-height:0;font-size:0;">
    <img src="${IMG_HERO}"
         alt="${SITE_NAME} — Free Cloud Hosting Platform"
         width="600"
         style="display:block;width:100%;max-width:600px;height:auto;border:0;outline:0;">
  </td></tr>

  <!-- ══ LOGO + BRAND BAR ══ -->
  <tr><td align="center" style="background:#0a0f1e;padding:22px 20px 18px;border-bottom:1px solid rgba(16,185,129,0.18);">
    <table cellpadding="0" cellspacing="0"><tr>
      <td style="vertical-align:middle;padding-right:14px;">
        <img src="${IMG_LOGO}" alt="${SITE_NAME}" width="56" height="56"
             style="display:block;border-radius:14px;border:2px solid rgba(16,185,129,0.5);">
      </td>
      <td style="vertical-align:middle;text-align:left;">
        <div style="color:#10b981;font-size:1.35rem;font-weight:900;letter-spacing:0.08em;text-transform:uppercase;font-family:Arial,sans-serif;">${SITE_NAME}</div>
        <div style="color:#475569;font-size:0.72rem;letter-spacing:0.04em;margin-top:2px;">Free Cloud Hosting Platform</div>
      </td>
    </tr></table>
  </td></tr>

  <!-- ══ WELCOME HERO CARD ══ -->
  <tr><td style="background:linear-gradient(180deg,#0f172a 0%,#060e1f 100%);padding:36px 32px 28px;text-align:center;border-left:1px solid rgba(16,185,129,0.12);border-right:1px solid rgba(16,185,129,0.12);">

    <!-- Verified badge -->
    <div style="display:inline-block;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.35);border-radius:50px;padding:7px 20px;margin-bottom:20px;">
      <span style="color:#10b981;font-size:0.72rem;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;">&#x2705; Account Verified</span>
    </div>

    <h1 style="margin:0 0 10px;color:#f1f5f9;font-size:2rem;font-weight:900;letter-spacing:-0.03em;line-height:1.15;font-family:Arial,sans-serif;">
      Welcome aboard,<br><span style="color:#10b981;">${name}!</span>
    </h1>
    <p style="margin:0 0 10px;color:#64748b;font-size:0.9rem;line-height:1.7;">
      Your account <strong style="color:#34d399;font-family:'Courier New',monospace;background:rgba(16,185,129,0.1);padding:2px 8px;border-radius:5px;border:1px solid rgba(16,185,129,0.2);">@${username}</strong> is live and ready.
    </p>
    <p style="margin:0 0 28px;color:#475569;font-size:0.85rem;line-height:1.7;">
      You now have full access to <strong style="color:#94a3b8;">Treetrodactly</strong> &mdash; the all-in-one
      <em style="color:#10b981;">free</em> hosting platform for bots, websites &amp; game servers.
    </p>

    <a href="${SITE_URL}" style="display:inline-block;background:linear-gradient(135deg,#10b981,#059669);color:#fff;text-decoration:none;padding:16px 48px;border-radius:14px;font-weight:900;font-size:1.05rem;font-family:Arial,sans-serif;letter-spacing:0.01em;">
      &#x1F680; Go to Dashboard &rarr;
    </a>

  </td></tr>

  <!-- ══ WHAT YOU CAN HOST ══ -->
  <tr><td style="background:#080f1d;border:1px solid rgba(16,185,129,0.1);border-top:0;padding:28px 24px;">

    <p style="margin:0 0 18px;color:#94a3b8;font-size:0.68rem;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;text-align:center;">&#x26A1; What You Can Host</p>

    <!-- 2x2 service grid -->
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <!-- WhatsApp -->
        <td width="50%" style="padding:0 6px 12px 0;vertical-align:top;">
          <div style="background:#0a1628;border:1px solid rgba(37,211,102,0.22);border-radius:14px;padding:16px 14px;">
            <table cellpadding="0" cellspacing="0"><tr>
              <td style="vertical-align:middle;padding-right:10px;">
                <!-- WhatsApp SVG icon -->
                <div style="width:36px;height:36px;background:#25D366;border-radius:9px;text-align:center;line-height:36px;">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" width="22" height="22" alt="WA" style="vertical-align:middle;margin-top:7px;">
                </div>
              </td>
              <td style="vertical-align:middle;">
                <div style="color:#f1f5f9;font-size:0.82rem;font-weight:700;margin-bottom:3px;">WhatsApp Bots</div>
                <div style="color:#475569;font-size:0.68rem;line-height:1.5;">Baileys &bull; WPP-Connect &bull; whatsapp-web.js</div>
              </td>
            </tr></table>
          </div>
        </td>
        <!-- Telegram -->
        <td width="50%" style="padding:0 0 12px 6px;vertical-align:top;">
          <div style="background:#0a1628;border:1px solid rgba(34,158,217,0.22);border-radius:14px;padding:16px 14px;">
            <table cellpadding="0" cellspacing="0"><tr>
              <td style="vertical-align:middle;padding-right:10px;">
                <div style="width:36px;height:36px;background:linear-gradient(135deg,#37BBFE,#007DBB);border-radius:9px;text-align:center;line-height:36px;">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" width="22" height="22" alt="TG" style="vertical-align:middle;margin-top:7px;">
                </div>
              </td>
              <td style="vertical-align:middle;">
                <div style="color:#f1f5f9;font-size:0.82rem;font-weight:700;margin-bottom:3px;">Telegram Bots</div>
                <div style="color:#475569;font-size:0.68rem;line-height:1.5;">Pyrogram &bull; Grammy &bull; Telethon</div>
              </td>
            </tr></table>
          </div>
        </td>
      </tr>
      <tr>
        <!-- Discord -->
        <td width="50%" style="padding:0 6px 0 0;vertical-align:top;">
          <div style="background:#0a1628;border:1px solid rgba(88,101,242,0.22);border-radius:14px;padding:16px 14px;">
            <table cellpadding="0" cellspacing="0"><tr>
              <td style="vertical-align:middle;padding-right:10px;">
                <div style="width:36px;height:36px;background:#5865F2;border-radius:9px;text-align:center;line-height:36px;">
                  <img src="https://upload.wikimedia.org/wikipedia/en/9/98/Discord_logo.svg" width="22" height="22" alt="DC" style="vertical-align:middle;margin-top:7px;">
                </div>
              </td>
              <td style="vertical-align:middle;">
                <div style="color:#f1f5f9;font-size:0.82rem;font-weight:700;margin-bottom:3px;">Discord Bots</div>
                <div style="color:#475569;font-size:0.68rem;line-height:1.5;">discord.js &bull; discord.py &bull; JDA</div>
              </td>
            </tr></table>
          </div>
        </td>
        <!-- Websites -->
        <td width="50%" style="padding:0 0 0 6px;vertical-align:top;">
          <div style="background:#0a1628;border:1px solid rgba(16,185,129,0.18);border-radius:14px;padding:16px 14px;">
            <table cellpadding="0" cellspacing="0"><tr>
              <td style="vertical-align:middle;padding-right:10px;">
                <div style="width:36px;height:36px;background:rgba(16,185,129,0.18);border:1px solid rgba(16,185,129,0.4);border-radius:9px;text-align:center;line-height:34px;font-size:1.2rem;">
                  &#x1F310;
                </div>
              </td>
              <td style="vertical-align:middle;">
                <div style="color:#f1f5f9;font-size:0.82rem;font-weight:700;margin-bottom:3px;">Site Hosting</div>
                <div style="color:#475569;font-size:0.68rem;line-height:1.5;">Node.js &bull; Python &bull; PHP &bull; Static</div>
              </td>
            </tr></table>
          </div>
        </td>
      </tr>
    </table>

    <div style="height:1px;background:rgba(148,163,184,0.08);margin:22px 0 20px;"></div>

    <!-- Game Servers row -->
    <div style="background:#0a1628;border:1px solid rgba(239,68,68,0.18);border-radius:14px;padding:15px 14px;margin-bottom:18px;">
      <table width="100%" cellpadding="0" cellspacing="0"><tr>
        <td style="vertical-align:middle;width:40px;font-size:1.3rem;">&#x1F3AE;</td>
        <td style="vertical-align:middle;padding-left:12px;text-align:left;">
          <div style="color:#f1f5f9;font-size:0.82rem;font-weight:700;margin-bottom:2px;">Game Servers</div>
          <div style="color:#475569;font-size:0.68rem;">Minecraft &bull; CS2 &bull; Rust &bull; FiveM &bull; Valheim &mdash; Full Pterodactyl control panel</div>
        </td>
      </tr></table>
    </div>

    <!-- Feature highlights -->
    <div style="background:rgba(139,92,246,0.07);border:1px solid rgba(139,92,246,0.2);border-radius:12px;padding:14px 16px;margin-bottom:12px;">
      <table width="100%" cellpadding="0" cellspacing="0"><tr>
        <td style="vertical-align:middle;width:28px;font-size:1.1rem;">&#x1F512;</td>
        <td style="vertical-align:middle;padding-left:10px;">
          <div style="color:#c4b5fd;font-size:0.78rem;font-weight:700;margin-bottom:2px;">Cloudflare Tunnel SSL</div>
          <div style="color:#475569;font-size:0.68rem;line-height:1.4;">HTTPS on <em>any</em> port &mdash; no port numbers in your URL, DDoS protection included</div>
        </td>
      </tr></table>
    </div>

    <div style="background:rgba(16,185,129,0.05);border:1px solid rgba(16,185,129,0.15);border-radius:12px;padding:14px 16px;margin-bottom:18px;">
      <table width="100%" cellpadding="0" cellspacing="0"><tr>
        <td style="vertical-align:middle;width:28px;font-size:1.1rem;">&#x1F30D;</td>
        <td style="vertical-align:middle;padding-left:10px;">
          <div style="color:#10b981;font-size:0.78rem;font-weight:700;margin-bottom:2px;">Free Subdomain Included</div>
          <div style="color:#475569;font-size:0.68rem;line-height:1.4;">yourname.joytreehostingserver.dpdns.org &mdash; instant, no setup needed</div>
        </td>
      </tr></table>
    </div>

    <!-- Tickets banner -->
    <div style="background:#0f172a;border:1px solid rgba(16,185,129,0.18);border-radius:14px;padding:18px 20px;margin-bottom:18px;">
      <table width="100%" cellpadding="0" cellspacing="0"><tr>
        <td style="vertical-align:middle;width:32px;font-size:1.3rem;">&#x1F3AB;</td>
        <td style="vertical-align:middle;padding-left:12px;">
          <div style="color:#f1f5f9;font-size:0.82rem;font-weight:700;margin-bottom:2px;">10 Free Tickets Added</div>
          <div style="color:#475569;font-size:0.7rem;line-height:1.4;">Each server creation costs 10 tickets. You get 10 new tickets every week &mdash; forever free.</div>
        </td>
        <td style="vertical-align:middle;padding-left:12px;white-space:nowrap;">
          <div style="background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);border-radius:8px;padding:7px 14px;color:#10b981;font-size:0.82rem;font-weight:900;">10 &#x1F33F;</div>
        </td>
      </tr></table>
    </div>

    <!-- Stats strip -->
    <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:18px;"><tr>
      <td width="33%" style="padding-right:5px;">
        <div style="background:#0f172a;border:1px solid rgba(16,185,129,0.12);border-radius:12px;padding:13px 8px;text-align:center;">
          <div style="color:#10b981;font-size:1.05rem;font-weight:900;margin-bottom:2px;">Free</div>
          <div style="color:#475569;font-size:0.65rem;">Forever tier</div>
        </div>
      </td>
      <td width="33%" style="padding:0 3px;">
        <div style="background:#0f172a;border:1px solid rgba(99,102,241,0.12);border-radius:12px;padding:13px 8px;text-align:center;">
          <div style="color:#818cf8;font-size:1.05rem;font-weight:900;margin-bottom:2px;">5+</div>
          <div style="color:#475569;font-size:0.65rem;">Hosting types</div>
        </div>
      </td>
      <td width="33%" style="padding-left:5px;">
        <div style="background:#0f172a;border:1px solid rgba(239,68,68,0.12);border-radius:12px;padding:13px 8px;text-align:center;">
          <div style="color:#f87171;font-size:1.05rem;font-weight:900;margin-bottom:2px;">24/7</div>
          <div style="color:#475569;font-size:0.65rem;">Uptime</div>
        </div>
      </td>
    </tr></table>

    <!-- Quick links -->
    <table width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="padding-right:5px;">
        <a href="${SITE_URL}" style="display:block;background:#0f172a;border:1px solid rgba(16,185,129,0.22);border-radius:12px;padding:12px;text-align:center;text-decoration:none;">
          <div style="color:#10b981;font-size:0.74rem;font-weight:700;">&#x1F4CA; Dashboard</div>
        </a>
      </td>
      <td style="padding:0 3px;">
        <a href="${SITE_URL}" style="display:block;background:#0f172a;border:1px solid rgba(88,101,242,0.22);border-radius:12px;padding:12px;text-align:center;text-decoration:none;">
          <div style="color:#818cf8;font-size:0.74rem;font-weight:700;">&#x1F916; Host a Bot</div>
        </a>
      </td>
      <td style="padding-left:5px;">
        <a href="${SITE_URL}" style="display:block;background:#0f172a;border:1px solid rgba(239,68,68,0.22);border-radius:12px;padding:12px;text-align:center;text-decoration:none;">
          <div style="color:#f87171;font-size:0.74rem;font-weight:700;">&#x1F3AE; Game Server</div>
        </a>
      </td>
    </tr></table>

  </td></tr>

  <!-- ══ FOOTER ══ -->
  <tr><td style="background:#020617;padding:24px 20px 16px;text-align:center;border-top:1px solid rgba(16,185,129,0.1);">
    <p style="margin:0 0 5px;color:#334155;font-size:0.68rem;">&copy; ${year} ${SITE_NAME} &middot; All-in-One Cloud Hosting Platform</p>
    <a href="${SITE_URL}" style="color:#10b981;font-size:0.68rem;text-decoration:none;">${SITE_URL}</a>
    <p style="margin:8px 0 0;color:#1e293b;font-size:0.62rem;">You received this because you just created a ${SITE_NAME} account.</p>
  </td></tr>

</table>
</td></tr>
</table>

</body>
</html>`,
    text: `Welcome to ${SITE_NAME}, ${name}! Your account @${username} is ready. Visit ${SITE_URL}`
  });
  if (error) {
    console.error('[Resend] Welcome email error:', JSON.stringify(error));
    throw new Error(error.message || JSON.stringify(error));
  }
  console.log('[Resend] Welcome email sent, id:', data?.id);
  return data;
}

// ─── Panel registry (keys live ONLY here, never sent to the browser) ─────────
const PANELS = {
  'tree.joytreehostingserver.dpdns.org': {
    baseUrl: 'https://tree.joytreehostingserver.dpdns.org',
    apiKey:  'ptla_tAdjWAa7dXJzqoiF4cyWzi6gbP4f0XHcFaGNPhFxbo1'
  }
};

// (Logo images served directly from uguu.se CDN — no local routes needed)

// ─── Health check (Render needs this) ────────────────────────────────────────
// ─── Single sign-on from the main JOYTREE site ───────────────────────────────
// The browser gets a one-time ticket from the main site (via sso-bridge.html);
// we redeem it server-to-server with a shared secret, so the email we act on is
// the one the main site verified. Then we find (or create) the Pterodactyl user.
//   env: SSO_SHARED_SECRET  (same value as on the main site)   MAIN_SITE_URL
const crypto = require('crypto');
const MAIN_SITE_URL    = String(process.env.MAIN_SITE_URL || 'https://joytree.site').replace(/\/+$/, '');
const SSO_SHARED_SECRET = String(process.env.SSO_SHARED_SECRET || '');
const _ssoHits = new Map(); // ip -> [timestamps]

async function _pteroFindUser(p, email) {
  const r = await fetch(`${p.baseUrl}/api/application/users?filter[email]=${encodeURIComponent(email)}`, {
    headers: { Accept: 'application/json', Authorization: `Bearer ${p.apiKey}` }
  });
  if (!r.ok) throw new Error('lookup_http_' + r.status);
  const j = await r.json();
  const hit = (j.data || []).find(d => String(d.attributes.email).toLowerCase() === email);
  return hit ? hit.attributes : null;
}

async function _pteroCreateUser(p, email, name) {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  const first = (parts[0] || email.split('@')[0] || 'Joytree').slice(0, 60);
  const last  = (parts.slice(1).join(' ') || 'User').slice(0, 60);
  let base = email.split('@')[0].replace(/[^a-z0-9_.-]/gi, '').toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
  if (base.length < 3) base = 'jt' + base;
  base = base.slice(0, 40);
  // random password nobody knows: the account is only ever reached through SSO / the panel's own OTP login
  const password = crypto.randomBytes(24).toString('base64url') + 'Aa1!';
  for (let attempt = 0; attempt < 4; attempt++) {
    const username = attempt === 0 ? base : base + '_' + crypto.randomBytes(2).toString('hex');
    const r = await fetch(`${p.baseUrl}/api/application/users`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', Authorization: `Bearer ${p.apiKey}` },
      body: JSON.stringify({ email, username, first_name: first, last_name: last, password })
    });
    if (r.ok) { const j = await r.json(); return j.attributes; }
    if (r.status !== 422) throw new Error('create_http_' + r.status);
    // 422 = username (or email) already taken. If the email now exists, use it; else retry with a suffix.
    const existing = await _pteroFindUser(p, email).catch(() => null);
    if (existing) return existing;
  }
  throw new Error('create_failed');
}

app.post('/auth/sso', async (req, res) => {
  try {
    if (!SSO_SHARED_SECRET) return res.status(503).json({ success: false, error: 'sso_not_configured' });
    const ip = req.headers['x-forwarded-for'] ? String(req.headers['x-forwarded-for']).split(',')[0].trim() : req.ip;
    const now = Date.now();
    const hits = (_ssoHits.get(ip) || []).filter(t => now - t < 60000);
    if (hits.length >= 20) return res.status(429).json({ success: false, error: 'rate_limited' });
    hits.push(now); _ssoHits.set(ip, hits);

    const ticket = String((req.body && req.body.ticket) || '');
    if (!/^[a-f0-9]{64}$/.test(ticket)) return res.status(400).json({ success: false, error: 'bad_ticket' });

    const r = await fetch(`${MAIN_SITE_URL}/api/auth/sso/redeem`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-SSO-Secret': SSO_SHARED_SECRET },
      body: JSON.stringify({ ticket })
    });
    if (!r.ok) return res.status(401).json({ success: false, error: 'ticket_rejected' });
    const who = await r.json();
    const email = String(who.email || '').trim().toLowerCase();
    if (!who.ok || !who.emailVerified || !email.includes('@')) return res.status(401).json({ success: false, error: 'ticket_rejected' });

    let user = null, isNew = false;
    for (const p of Object.values(PANELS)) {
      try {
        let u = await _pteroFindUser(p, email);
        if (!u) { u = await _pteroCreateUser(p, email, who.name); if (!user) isNew = true; }
        if (!user) user = u;           // first panel is the primary
      } catch (e) { console.error('[SSO] panel', p.baseUrl, e.message); }
    }
    if (!user) return res.status(502).json({ success: false, error: 'panel_unavailable' });
    console.log('[SSO] signed in', email, isNew ? '(new account)' : '');
    res.json({ success: true, isNew, user });
  } catch (err) {
    console.error('[SSO] error:', err.message);
    res.status(500).json({ success: false, error: 'sso_failed' });
  }
});

app.get('/health', (req, res) => res.json({ ok: true }));

// ─── Cloudflare DNS endpoint (Smart detection) ───────────────────────────────
app.post('/cloudflare', async (req, res) => {
  try {
    const { apiToken, zoneId, subdomain, target, comment, port } = req.body;

    if (!apiToken || !zoneId || !subdomain) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    console.log('Creating Cloudflare DNS record:', subdomain);
    console.log('Target:', target, 'Port:', port);

    // Smart detection: IP or domain?
    const isIP = /^(\d{1,3}\.){3}\d{1,3}$/.test(target);
    const recordType    = isIP ? 'A' : 'CNAME';
    const recordContent = isIP ? target : (target || 'tree.joytreehostingserver.dpdns.org');

    // Detect private / CGNAT IPs — Cloudflare refuses to proxy these
    const isPrivateOrCGNAT = isIP && (() => {
      const p = target.split('.').map(Number);
      return (
        p[0] === 10 ||
        (p[0] === 172 && p[1] >= 16 && p[1] <= 31) ||
        (p[0] === 192 && p[1] === 168) ||
        (p[0] === 100 && p[1] >= 64 && p[1] <= 127) || // CGNAT / Tailscale
        p[0] === 127
      );
    })();

    // Cloudflare only proxies on these ports
    const cfCompatiblePorts = [80, 443, 8080, 8443, 8880, 2052, 2053, 2082, 2083, 2086, 2087, 2095, 2096];
    const portNum      = port ? parseInt(port) : null;
    const portOk       = !portNum || cfCompatiblePorts.includes(portNum);
    const shouldProxy  = !isPrivateOrCGNAT && portOk;

    console.log('Private/CGNAT:', isPrivateOrCGNAT, '| Port OK:', portOk, '| Will proxy:', shouldProxy);

    const response = await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        type:    recordType,
        name:    subdomain,
        content: recordContent,
        proxied: shouldProxy,
        comment: comment || 'Site hosting'
      })
    });

    const data = await response.json();
    console.log('Cloudflare response:', data.success ? 'Success' : 'Failed');

    if (!data.success) {
      const errorMsg = data.errors && data.errors[0] ? data.errors[0].message : 'Failed';
      return res.json({ success: false, error: errorMsg });
    }

    res.json({ success: true, proxied: shouldProxy, data: data.result });

    // ── Ensure zone anchor exists so DNS-only records resolve ─────────
    // Cloudflare zones need at least 1 proxied record to be "active".
    // We silently create/keep a hidden anchor record if none exists yet.
    if (!shouldProxy) {
      try {
        const anchorName = '_anchor';
        // Check if anchor already exists
        const checkRes = await fetch(
          `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records?name=${encodeURIComponent(anchorName + '.joytreehostingserver.dpdns.org')}&per_page=1`,
          { headers: { 'Authorization': `Bearer ${apiToken}`, 'Content-Type': 'application/json' } }
        );
        const checkData = await checkRes.json();
        if (checkData.success && (!checkData.result || checkData.result.length === 0)) {
          // No anchor — create one (proxied A record pointing to a public IP)
          await fetch(`https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records`, {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${apiToken}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
              type: 'A',
              name: anchorName,
              content: recordContent, // use same IP as the subdomain
              proxied: true,
              comment: 'Zone anchor — keeps zone active for DNS-only records'
            })
          });
          console.log('Zone anchor created to keep Cloudflare zone active');
        }
      } catch(anchorErr) {
        console.warn('Zone anchor check failed (non-critical):', anchorErr.message);
      }
    }

  } catch (err) {
    console.error('Cloudflare error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── Cloudflare DNS Delete endpoint ──────────────────────────────────────────
app.post('/cloudflare-delete', async (req, res) => {
  try {
    const { apiToken, zoneId, subdomain, recordId } = req.body;

    if (!apiToken || !zoneId || !subdomain) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    console.log('Deleting Cloudflare DNS record:', subdomain);

    let id = recordId;

    // If no recordId saved, look it up by subdomain name first
    if (!id) {
      const fullName = subdomain.includes('.')
        ? subdomain
        : `${subdomain}.joytreehostingserver.dpdns.org`;

      const listRes = await fetch(
        `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records?name=${encodeURIComponent(fullName)}&per_page=5`,
        { headers: { 'Authorization': `Bearer ${apiToken}`, 'Content-Type': 'application/json' } }
      );
      const listData = await listRes.json();

      if (!listData.success || !listData.result || listData.result.length === 0) {
        // Record doesn't exist in Cloudflare — treat as already deleted
        console.log('No DNS record found for', fullName, '— already deleted or never existed');
        return res.json({ success: true, alreadyGone: true });
      }
      id = listData.result[0].id;
      console.log('Found record ID:', id);
    }

    const delRes = await fetch(
      `https://api.cloudflare.com/client/v4/zones/${zoneId}/dns_records/${id}`,
      {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${apiToken}`, 'Content-Type': 'application/json' }
      }
    );
    const delData = await delRes.json();

    if (!delData.success) {
      const errorMsg = delData.errors && delData.errors[0] ? delData.errors[0].message : 'Delete failed';
      console.error('Cloudflare delete failed:', errorMsg);
      return res.json({ success: false, error: errorMsg });
    }

    console.log('DNS record deleted successfully:', subdomain);
    res.json({ success: true });

  } catch (err) {
    console.error('Cloudflare delete error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── Cloudflare Tunnel endpoint (SSL on any port) ────────────────────────────
app.post('/cloudflare-tunnel', async (req, res) => {
  try {
    const { accountId, apiToken, tunnelId, subdomain, serverIp, comment } = req.body;

    if (!accountId || !apiToken || !tunnelId || !subdomain || !serverIp) {
      return res.status(400).json({ success: false, error: 'Missing required fields: accountId, apiToken, tunnelId, subdomain, serverIp' });
    }

    const fullDomain = `${subdomain}.joytreehostingserver.dpdns.org`;
    console.log(`[tunnel] Creating route: ${fullDomain} → ${serverIp}`);

    // ── Step 1: Create CNAME pointing to the tunnel (not the raw IP) ──────
    const dnsRes = await fetch(
      `https://api.cloudflare.com/client/v4/zones/0e6ebcb918b58f7e5449762ce9630d4e/dns_records`,
      {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${apiToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type:    'CNAME',
          name:    subdomain,
          content: `${tunnelId}.cfargotunnel.com`,
          proxied: true,
          ttl:     1,
          comment: comment || `Tunnel → ${serverIp}`
        })
      }
    );
    const dnsData = await dnsRes.json();

    if (!dnsData.success) {
      const err = dnsData.errors && dnsData.errors[0] ? dnsData.errors[0].message : 'DNS creation failed';
      // Treat "already exists" as non-fatal so we still update the ingress
      if (!err.toLowerCase().includes('already exists')) {
        return res.json({ success: false, error: `DNS: ${err}` });
      }
      console.log('[tunnel] DNS record already exists — continuing to ingress update');
    } else {
      console.log('[tunnel] DNS CNAME created:', fullDomain);
    }

    // ── Step 2: GET current tunnel ingress (so we don't overwrite other routes) ──
    const getRes = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/cfd_tunnel/${tunnelId}/configurations`,
      { headers: { 'Authorization': `Bearer ${apiToken}`, 'Content-Type': 'application/json' } }
    );
    const getData = await getRes.json();

    if (!getData.success) {
      const err = getData.errors && getData.errors[0] ? getData.errors[0].message : 'Could not read tunnel config';
      return res.json({ success: false, error: `GET config: ${err}` });
    }

    // Current ingress list, minus any catch-all at the end
    const existingIngress = (getData.result?.config?.ingress || [])
      .filter(rule => rule.hostname); // strips the catch-all { service: 'http_status:404' }

    // Remove any stale rule for this same subdomain (prevents duplicates)
    const filteredIngress = existingIngress.filter(rule => rule.hostname !== fullDomain);

    // Build the new ingress: new rule first, existing rules after, catch-all last
    const newIngress = [
      { hostname: fullDomain, service: `http://${serverIp}` },
      ...filteredIngress,
      { service: 'http_status:404' }   // catch-all MUST always be last
    ];

    console.log(`[tunnel] Ingress will have ${newIngress.length} rules`);

    // ── Step 3: PUT updated config back ──────────────────────────────────
    const putRes = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/cfd_tunnel/${tunnelId}/configurations`,
      {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${apiToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ config: { ingress: newIngress } })
      }
    );
    const putData = await putRes.json();

    if (!putData.success) {
      const err = putData.errors && putData.errors[0] ? putData.errors[0].message : 'Config update failed';
      // DNS was already created — report partial success so caller knows
      return res.json({
        success: false,
        error:   `Ingress config: ${err}`,
        dnsCreated: true,
        data: { dns: dnsData.result || null }
      });
    }

    console.log(`[tunnel] Ingress updated — ${fullDomain} → ${serverIp}`);

    res.json({
      success: true,
      data: {
        dns:             dnsData.result || null,
        domain:          fullDomain,
        tunnelConfigured: true
      }
    });

  } catch (err) {
    console.error('[tunnel] Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ─── Catch-all proxy route ────────────────────────────────────────────────────
// The front-end will call:
//   POST /proxy/https%3A%2F%2Fhosting3.joytreehostingserver.dpdns.org%2Fapi%2Fapplication%2Fservers
// We decode the path, look up which panel owns it, attach the key, and forward.
app.all('/proxy/*', async (req, res) => {
  try {
    // Everything after /proxy/ is the URL-encoded target
    const encoded = req.params[0];
    
    // Decode the URL BUT keep %2F in query parameters
    let target = decodeURIComponent(encoded);
    
    // Re-encode the file parameter if it exists (Pterodactyl needs %2F not /)
    if (target.includes('file=/')) {
      target = target.replace('file=/', 'file=%2F');
    }

    console.log('=== PROXY REQUEST ===');
    console.log('Encoded:', encoded);
    console.log('Target URL:', target);
    console.log('Method:', req.method);
    console.log('Content-Type:', req.headers['content-type']);

    // Try to match a known panel first
    let panel = null;
    for (const [hostname, p] of Object.entries(PANELS)) {
      if (target.includes(hostname)) {
        panel = p;
        console.log('Matched panel:', hostname);
        break;
      }
    }

    // For /api/client/ routes we ALWAYS use the Authorization header the browser sends.
    // This means any Pterodactyl panel works — no whitelist needed for client requests.
    // For /api/application/ routes we still need a known panel (admin key required).
    let apiKey;
    if (target.includes('/api/client/')) {
      const authHeader = req.headers['authorization'];
      apiKey = authHeader ? authHeader.replace('Bearer ', '') : (panel ? panel.apiKey : '');
      console.log('Client API — using browser Authorization header');
    } else if (panel) {
      apiKey = req.headers['x-api-key'] || panel.apiKey;
      console.log('Application API — using panel key');
    } else {
      // Unknown panel for application API — reject
      console.error('No panel found for application API target:', target);
      return res.status(400).json({ error: 'Unknown panel target: ' + target, available: Object.keys(PANELS) });
    }
    
    const headers = {
      'Accept':        req.headers['accept']        || 'application/json',
      'Content-Type':  req.headers['content-type']  || 'application/json',
      'Authorization': `Bearer ${apiKey}`
    };

    // Determine body based on content type
    let body;
    if (['GET','HEAD'].includes(req.method)) {
      body = undefined;
    } else if (req.headers['content-type'] === 'application/octet-stream') {
      // Binary file upload - send raw buffer
      body = req.body;
      console.log('Binary upload, size:', req.body ? req.body.length : 0, 'bytes');
    } else {
      // JSON data - stringify
      body = req.body ? JSON.stringify(req.body) : undefined;
    }

    // Forward the request
    console.log('Forwarding to:', target);
    const upstream = await fetch(target, {
      method:  req.method,
      headers: headers,
      body:    body,
      timeout: 120000  // 2 minute timeout for large uploads
    });

    console.log('Response status:', upstream.status);
    console.log('Response headers:', Object.fromEntries(upstream.headers.entries()));

    // Pipe status & body straight back
    res.status(upstream.status);
    const text = await upstream.text();
    res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/json');
    res.send(text);

  } catch (err) {
    console.error('Proxy error:', err);
    res.status(502).json({ error: 'Proxy failed', detail: err.message });
  }
});


// ─── GitHub OAuth ─────────────────────────────────────────────────────────────
// Client ID is public; client secret lives only in this proxy env var
const GITHUB_CLIENT_ID     = 'Iv23li9zxtpoEhNUdcPL';
const GITHUB_CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET || 'b3498076b31e75d9c7178428197e85226f546d07';

// Exchange GitHub OAuth code for access token
app.post('/github/token', async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) return res.status(400).json({ error: 'Missing code' });
    const resp = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: GITHUB_CLIENT_ID, client_secret: GITHUB_CLIENT_SECRET, code })
    });
    const data = await resp.json();
    if (data.error) return res.status(400).json({ error: data.error_description || data.error });
    res.json({ access_token: data.access_token, token_type: data.token_type, scope: data.scope });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// Get GitHub user info
app.get('/github/user', async (req, res) => {
  try {
    const token = (req.headers['authorization'] || '').replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'No token' });
    const resp = await fetch('https://api.github.com/user', {
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/vnd.github+json', 'User-Agent': 'JoyTreeHost/1.0' }
    });
    const data = await resp.json();
    res.json(data);
  } catch (err) { res.status(502).json({ error: err.message }); }
});

// Get user's GitHub repos (authenticated) — fetches ALL repos including private
app.get('/github/repos', async (req, res) => {
  try {
    const token = (req.headers['authorization'] || '').replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'No token' });

    // Paginate through ALL pages so we never miss repos
    let allRepos = [];
    let page = 1;
    while (true) {
      const resp = await fetch(
        `https://api.github.com/user/repos?per_page=100&sort=updated&type=all&page=${page}`,
        { headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/vnd.github+json', 'User-Agent': 'JoyTreeHost/1.0' } }
      );
      const data = await resp.json();
      if (!Array.isArray(data)) return res.status(400).json({ error: data.message || 'Failed to fetch repos' });
      allRepos = allRepos.concat(data);
      // If we got fewer than 100, we've reached the last page
      if (data.length < 100) break;
      page++;
    }

    // Return complete list with all fields the frontend needs
    res.json(allRepos.map(r => ({
      id: r.id, name: r.name, full_name: r.full_name, private: r.private,
      description: r.description, default_branch: r.default_branch || 'main',
      updated_at: r.updated_at, html_url: r.html_url,
      clone_url: r.clone_url,
      language: r.language || null,
      topics: r.topics || [],
      stargazers_count: r.stargazers_count || 0,
      forks_count: r.forks_count || 0,
      size: r.size || 0,
      fork: r.fork || false,
      visibility: r.visibility || (r.private ? 'private' : 'public')
    })));
  } catch (err) { res.status(502).json({ error: err.message }); }
});

// Download a repo as ZIP buffer and forward it (so browser never touches GitHub directly)
app.get('/github/download-zip', async (req, res) => {
  try {
    const token   = (req.headers['authorization'] || '').replace('Bearer ', '');
    const owner   = req.query.owner;
    const repo    = req.query.repo;
    const branch  = req.query.branch || 'main';
    if (!token || !owner || !repo) return res.status(400).json({ error: 'Missing params' });

    // GitHub returns a redirect to the actual zip
    const zipUrl = `https://api.github.com/repos/${owner}/${repo}/zipball/${branch}`;
    const resp = await fetch(zipUrl, {
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/vnd.github+json', 'User-Agent': 'JoyTreeHost/1.0' },
      redirect: 'follow'
    });
    if (!resp.ok) return res.status(resp.status).json({ error: 'GitHub zip download failed: ' + resp.status });

    const buffer = await resp.buffer();
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${repo}-${branch}.zip"`);
    res.send(buffer);
  } catch (err) { res.status(502).json({ error: err.message }); }
});

// ─── Google OAuth — verify ID token and return profile ───────────────────────
// The front-end already decodes the JWT client-side (trusted, since Google's
// GSI library hands it back). This endpoint is a thin server-side helper that
// can be used for extra verification or to fetch additional profile data.
const GOOGLE_CLIENT_ID_SERVER = process.env.GOOGLE_CLIENT_ID || '949654816316-po7kf2tk9cnmkv6t5qtticbmbsichfcg.apps.googleusercontent.com';

// Verify a Google ID token and return the decoded payload
app.post('/google/verify', async (req, res) => {
  try {
    const { credential } = req.body;
    if (!credential) return res.status(400).json({ error: 'Missing credential' });

    // Decode JWT payload (parts[1]) — do NOT skip sig verification in production;
    // for extra safety call Google's tokeninfo endpoint.
    const parts = credential.split('.');
    if (parts.length < 2) return res.status(400).json({ error: 'Invalid token format' });

    // Verify via Google tokeninfo
    const verifyResp = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    );
    const tokenData = await verifyResp.json();

    if (tokenData.error || tokenData.aud !== GOOGLE_CLIENT_ID_SERVER) {
      return res.status(401).json({ error: tokenData.error || 'Token audience mismatch' });
    }

    res.json({
      sub:     tokenData.sub,
      email:   tokenData.email,
      name:    tokenData.name,
      picture: tokenData.picture,
      given_name:  tokenData.given_name,
      family_name: tokenData.family_name
    });
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

// Get Google user info using an access token (for apps that use the full OAuth flow)
app.get('/google/userinfo', async (req, res) => {
  try {
    const token = (req.headers['authorization'] || '').replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'No token' });
    const resp = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await resp.json();
    res.json(data);
  } catch (err) { res.status(502).json({ error: err.message }); }
});

// ─── OTP: Send verification code ─────────────────────────────────────────────
// Called by frontend BEFORE creating user in panel.
// Body: { email, name, userData }   userData = everything needed to create the user later
app.post('/auth/send-otp', async (req, res) => {
  try {
    const { email, name, userData } = req.body;
    if (!email) return res.status(400).json({ ok: false, error: 'Missing email' });

    // Rate-limit: only allow 1 OTP request per email per 60 seconds
    const existing = _otpStore.get(email.toLowerCase());
    if (existing && existing.expiresAt - Date.now() > 9 * 60 * 1000) {
      // Code was generated less than 1 min ago
      return res.json({ ok: true, rateLimited: true, message: 'Code already sent — check your inbox (or spam folder)' });
    }

    const displayName = name || email.split('@')[0];
    const code = _genOTP(email, userData || {});

    console.log(`[OTP] Generated code for ${email} — attempting Resend delivery`);

    try {
      await _sendOTPEmail(email, displayName, code);
      console.log(`[OTP] Email delivered to ${email}`);
      res.json({ ok: true, message: 'Verification code sent to ' + email });
    } catch (emailErr) {
      // Email delivery failed — still log the code so you can test locally
      console.error('[OTP] Resend delivery FAILED:', emailErr.message);
      console.log(`[OTP][DEV FALLBACK] Code for ${email} is: ${code}`);
      // Still return ok:true in dev so the OTP screen shows — the code is in server logs
      const isDev = !process.env.RESEND_API_KEY || process.env.NODE_ENV === 'development';
      if (isDev) {
        res.json({ ok: true, dev: true, message: 'Dev mode: code logged to server console' });
      } else {
        res.json({ ok: false, error: 'Failed to send verification email: ' + emailErr.message });
      }
    }
  } catch (err) {
    console.error('[OTP] send-otp handler error:', err);
    res.status(500).json({ ok: false, error: err.message || 'Internal server error' });
  }
});

// ─── OTP: Verify code ─────────────────────────────────────────────────────────
// Body: { email, code }
// Returns: { success, verified, userData } — frontend uses userData to create user
app.post('/auth/verify-otp', async (req, res) => {
  try {
    const { email, code } = req.body;
    if (!email || !code) return res.status(400).json({ error: 'Missing email or code' });

    const key   = email.toLowerCase();
    const entry = _otpStore.get(key);

    if (!entry) {
      return res.json({ success: false, error: 'No verification code found for this email. Please request a new one.' });
    }
    if (Date.now() > entry.expiresAt) {
      _otpStore.delete(key);
      return res.json({ success: false, error: 'Verification code has expired. Please request a new one.' });
    }

    entry.attempts = (entry.attempts || 0) + 1;
    if (entry.attempts > 5) {
      _otpStore.delete(key);
      return res.json({ success: false, error: 'Too many incorrect attempts. Please request a new code.' });
    }

    if (entry.code !== String(code).trim()) {
      return res.json({ success: false, error: `Incorrect code. ${5 - entry.attempts} attempt(s) remaining.` });
    }

    // ✅ Code correct — remove from store and return stored userData
    const userData = entry.userData;
    _otpStore.delete(key);

    res.json({ success: true, verified: true, userData });
  } catch (err) {
    console.error('[OTP] Verify error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── Send login welcome-back email ──────────────────────────────────────────────
async function _sendLoginEmail(email, name, username) {
  const { data, error } = await resend.emails.send({
    from: FROM_EMAIL,
    to:   [email],
    subject: `Welcome back to ${SITE_NAME}, ${name}!`,

    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="dark">
  <title>Welcome back to ${SITE_NAME}</title>
</head>
<body style="margin:0;padding:0;background:#020617;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;-webkit-font-smoothing:antialiased;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#020617;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:500px;">

          <!-- LOGO -->
          <tr>
            <td align="center" style="padding-bottom:28px;">
              <a href="${SITE_URL}" style="text-decoration:none;display:inline-block;">
                <img src="${IMG_LOGO}" alt="${SITE_NAME}" width="110" height="110"
                     style="display:block;border-radius:18px;border:2px solid rgba(16,185,129,0.4);
                            box-shadow:0 8px 28px rgba(16,185,129,0.25);margin:0 auto 12px;">
                <div style="background:#10b981;border-radius:10px;padding:8px 20px;display:inline-block;">
                  <span style="font-size:1.1rem;font-weight:900;color:#fff;letter-spacing:-0.01em;
                               text-transform:uppercase;font-family:Arial,sans-serif;">${SITE_NAME}</span>
                </div>
              </a>
            </td>
          </tr>

          <!-- CARD -->
          <tr>
            <td style="background:#0f172a;border:1px solid rgba(16,185,129,0.15);border-radius:18px;
                        padding:36px 32px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.5);">

              <h1 style="margin:0 0 8px;color:#f1f5f9;font-size:1.4rem;font-weight:800;letter-spacing:-0.02em;">
                Welcome back, <span style="color:#10b981;">${name}!</span>
              </h1>
              <p style="margin:0 0 6px;color:#64748b;font-size:0.85rem;line-height:1.6;">
                You just logged into <strong style="color:#34d399;font-family:'Courier New',monospace;">@${username}</strong>.
              </p>
              <p style="margin:0 0 24px;color:#475569;font-size:0.8rem;line-height:1.6;">
                Not you? Secure your account immediately by changing your password.
              </p>

              <a href="${SITE_URL}"
                 style="display:inline-block;background:#10b981;color:#fff;text-decoration:none;
                         padding:12px 32px;border-radius:10px;font-weight:800;font-size:0.9rem;
                         box-shadow:0 4px 16px rgba(16,185,129,0.3);">
                Go to Dashboard &rarr;
              </a>

              <div style="height:1px;background:rgba(148,163,184,0.07);margin:24px 0;"></div>

              <!-- Login info -->
              <table cellpadding="0" cellspacing="0" style="margin:0 auto;">
                <tr>
                  <td style="background:rgba(15,23,42,0.7);border:1px solid rgba(148,163,184,0.08);
                              border-radius:10px;padding:12px 20px;text-align:left;">
                    <div style="color:#475569;font-size:0.72rem;margin-bottom:4px;">Logged in as</div>
                    <div style="color:#94a3b8;font-size:0.8rem;font-weight:700;">${email}</div>
                    <div style="color:#334155;font-size:0.68rem;margin-top:4px;">
                      ${new Date().toUTCString()}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="padding:24px 0 8px;text-align:center;">
              <p style="margin:0 0 6px;color:#1e293b;font-size:0.66rem;">
                &copy; ${new Date().getFullYear()} ${SITE_NAME} &middot; Cloud Hosting Platform
              </p>
              <a href="${SITE_URL}" style="color:#10b981;font-size:0.66rem;text-decoration:none;">
                ${SITE_URL}
              </a>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`
  });
  if (error) {
    console.error('[Resend] Login email error:', JSON.stringify(error));
    // Login email failure is non-critical — don't throw
    return null;
  }
  console.log('[Resend] Login email sent, id:', data?.id);
  return data;
}
// ─── Send welcome email (called by frontend after user is created in panel) ───
// Body: { email, name, username }
app.post('/auth/welcome-email', async (req, res) => {
  try {
    const { email, name, username } = req.body;
    if (!email) return res.status(400).json({ ok: false, error: 'Missing email' });
    console.log(`[Welcome] Sending welcome email to ${email}`);
    await _sendWelcomeEmail(email, name || username || 'there', username || email.split('@')[0]);
    console.log(`[Welcome] Sent successfully to ${email}`);
    res.json({ ok: true, success: true });
  } catch (err) {
    console.error('[Welcome] Error:', err.message);
    res.json({ ok: false, success: false, error: err.message });
  }
});

// ─── Send login notification email (call this from frontend after each login) ─
// Body: { email, name, username }
app.post('/auth/login-email', async (req, res) => {
  try {
    const { email, name, username } = req.body;
    if (!email) return res.status(400).json({ ok: false, error: 'Missing email' });
    console.log(`[Login] Sending login notification to ${email}`);
    await _sendLoginEmail(email, name || username || 'there', username || email.split('@')[0]);
    console.log(`[Login] Sent successfully to ${email}`);
    res.json({ ok: true, success: true });
  } catch (err) {
    console.error('[Login] Error:', err.message);
    // Login email is non-critical — don't block user
    res.json({ ok: false, success: false, error: err.message });
  }
});



// ─── Resend test endpoint (GET /resend-test?email=you@example.com) ────────────
// Use this to confirm Resend is working: visit the URL in your browser
app.get('/resend-test', async (req, res) => {
  const testEmail = req.query.email;
  if (!testEmail) return res.send('Usage: /resend-test?email=your@email.com');
  try {
    const code = '123456'; // fixed test code
    const { data, error } = await resend.emails.send({
      from: FROM_EMAIL,
      to:   [testEmail],
      subject: `[TEST] ${SITE_NAME} email test`,
      html: `<p>Resend is working! Test code: <strong>${code}</strong></p><p>From: ${FROM_EMAIL}</p>`
    });
    if (error) {
      return res.json({ ok: false, error, tip: 'With onboarding@resend.dev you can only send to your own verified Resend account email' });
    }
    res.json({ ok: true, emailId: data?.id, message: `Test email sent to ${testEmail}` });
  } catch (err) {
    res.json({ ok: false, error: err.message });
  }
});
// ═══════════════════════════════════════════════════════════════════════════════
// DOMAIN REGISTRATION — NameSilo + Paystack
// NameSilo docs: https://www.namesilo.com/api_reference.php
// ═══════════════════════════════════════════════════════════════════════════════
const xml2js = require('xml2js');
const xmlParser = new xml2js.Parser({ explicitArray: false, ignoreAttrs: true });

const NS_KEY        = process.env.NAMESILO_API_KEY || '1365f4b6ab71094e562146a';
const NS_BASE       = 'https://www.namesilo.com/api';
const PS_SECRET     = process.env.PAYSTACK_SECRET  || 'sk_test_3c96af9a015cced53a46f7fe932ad968002f6883';
const RETAIL_MARKUP = parseFloat(process.env.RETAIL_MARKUP || '5.00'); // USD markup over cost

// GHS exchange rate (update periodically or use an env var)
const USD_TO_GHS    = parseFloat(process.env.USD_TO_GHS || '15.5');

// In-memory store: paystack reference → { domain, customerInfo }
const _pendingDomains = new Map();

// ── NameSilo helper: GET request + XML parse ──────────────────────────────────
async function nsCall(operation, params = {}) {
  const qs = new URLSearchParams({ version: '1', type: 'xml', key: NS_KEY, ...params });
  const url = `${NS_BASE}/${operation}?${qs}`;
  console.log('[NS] GET', url.replace(NS_KEY, '***'));
  const resp = await fetch(url);
  const xml  = await resp.text();
  console.log('[NS] XML:', xml.slice(0, 600));
  const parsed = await xmlParser.parseStringPromise(xml);
  const reply  = parsed?.namesilo?.reply;
  if (!reply) throw new Error('NameSilo: unexpected response structure');
  const code = String(reply.code || '');
  if (code !== '300') throw new Error(`NameSilo error ${code}: ${reply.detail || 'unknown'}`);
  return reply;
}

// ── Test endpoint: GET /api/domain/ping ──────────────────────────────────────
app.get('/api/domain/ping', (req, res) => {
  res.json({ ok: true, message: 'NameSilo domain routes are live', ts: new Date().toISOString() });
});

// ── Test endpoint: GET /api/domain/test-namesilo ─────────────────────────────
app.get('/api/domain/test-namesilo', async (req, res) => {
  try {
    const reply = await nsCall('checkRegisterAvailability', { domains: 'example.com' });
    res.json({ ok: true, reply });
  } catch(err) {
    res.json({ ok: false, error: err.message });
  }
});

// ── Domain search: GET /api/domain/search?domain=mybiz ───────────────────────
// Checks all TLDs in parallel and returns availability + price in GHS
app.get('/api/domain/search', async (req, res) => {
  const { domain } = req.query;
  if (!domain) return res.status(400).json({ error: 'domain param required' });

  // domain can be bare name (mybiz) or full (mybiz.com) — extract base
  const base = domain.split('.')[0].toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!base) return res.status(400).json({ error: 'invalid domain name' });

  const TLDS = [
    '.com','.net','.org','.io','.co','.app','.dev','.store',
    '.info','.biz','.online','.site','.me','.tech','.shop',
    '.club','.xyz','.us','.mobi','.tv'
  ];
  const domainList = TLDS.map(t => base + t).join(',');

  try {
    const reply = await nsCall('checkRegisterAvailability', { domains: domainList });

    // NameSilo returns available/unavailable lists
    const available_raw   = reply.available?.domain   || [];
    const unavailable_raw = reply.unavailable?.domain || [];
    const availableArr    = Array.isArray(available_raw)   ? available_raw   : [available_raw];
    const unavailableArr  = Array.isArray(unavailable_raw) ? unavailable_raw : [unavailable_raw];

    // Build results map: domain → { available, price }
    const results = {};
    for (const d of availableArr) {
      if (!d || !d._ && !d) continue;
      const name  = d._ || d;
      const price = parseFloat(d.$ && d.$.price ? d.$.price : d.price || 0);
      results[name] = { available: true, usdPrice: price };
    }
    for (const d of unavailableArr) {
      const name = d._ || d;
      results[name] = { available: false, usdPrice: 0 };
    }

    // Build final array with GHS retail prices
    const out = TLDS.map(tld => {
      const fullDomain = base + tld;
      const info = results[fullDomain] || { available: false, usdPrice: 0 };
      const ghsRetail = info.available
        ? parseFloat(((info.usdPrice + RETAIL_MARKUP) * USD_TO_GHS).toFixed(2))
        : 0;
      return { domain: fullDomain, tld, available: info.available, price: ghsRetail, currency: 'GHS' };
    });

    res.json({ base, results: out });
  } catch (err) {
    console.error('[NS Search] Error:', err.message);
    res.status(500).json({ error: 'Domain search failed', detail: err.message });
  }
});

// ── Payment init: POST /api/domain/pay ───────────────────────────────────────
app.post('/api/domain/pay', async (req, res) => {
  const { email, domain, price, currency, customerInfo } = req.body;
  if (!email || !domain || !price)
    return res.status(400).json({ error: 'email, domain and price are required' });
  try {
    const amountUnits = Math.round(parseFloat(price) * 100);
    const resp = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${PS_SECRET}` },
      body: JSON.stringify({
        email,
        amount: amountUnits,
        currency: currency || 'GHS',
        callback_url: `${SITE_URL}?domain_success=1`,
        metadata: {
          domain, customerInfo,
          custom_fields: [{ display_name: 'Domain', variable_name: 'domain', value: domain }]
        }
      })
    });
    const data = await resp.json();
    if (!data.status) {
      console.error('[Domain Pay] Paystack error:', data.message);
      return res.status(500).json({ error: 'Paystack init failed', detail: data.message });
    }
    _pendingDomains.set(data.data.reference, { domain, customerInfo });
    res.json(data);
  } catch (err) {
    console.error('[Domain Pay]', err.message);
    res.status(500).json({ error: 'Payment setup failed', detail: err.message });
  }
});

// ═══════════════════════════════════════════════════════════════════════════════
// PLAN UPGRADES — Pro (₵55) & Custom (₵90) via Paystack
// ═══════════════════════════════════════════════════════════════════════════════

// In-memory plan store: email → { plan, paidAt, reference }
// Survives restarts via the webhook re-confirming on payment
const _userPlans = new Map();

// Plan prices in Ghana Pesewas (100 pesewas = ₵1)
const PLAN_PRICES = { pro: 5500, custom: 9000 }; // ₵55 and ₵90

// ── Initialize plan payment ───────────────────────────────────────────────────
// POST /api/plan/pay   body: { email, plan }
app.post('/api/plan/pay', async (req, res) => {
  const { email, plan } = req.body;
  if (!email || !PLAN_PRICES[plan]) {
    return res.status(400).json({ error: 'email and valid plan (pro|custom) required' });
  }
  try {
    const resp = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${PS_SECRET}` },
      body: JSON.stringify({
        email,
        amount: PLAN_PRICES[plan],
        currency: 'GHS',
        callback_url: `${SITE_URL}?plan_success=${plan}`,
        metadata: {
          plan,
          userEmail: email,
          custom_fields: [{ display_name: 'Plan', variable_name: 'plan', value: plan }]
        }
      })
    });
    const data = await resp.json();
    if (!data.status) {
      console.error('[Plan Pay] Paystack error:', data.message);
      return res.status(500).json({ error: 'Paystack init failed', detail: data.message });
    }
    console.log(`[Plan Pay] Initialized ${plan} payment for ${email}, ref: ${data.data.reference}`);
    res.json(data);
  } catch (err) {
    console.error('[Plan Pay]', err.message);
    res.status(500).json({ error: 'Payment setup failed', detail: err.message });
  }
});

// ── Check plan status ─────────────────────────────────────────────────────────
// GET /api/plan/status?email=user@example.com
app.get('/api/plan/status', (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ error: 'email required' });
  const planData = _userPlans.get(email.toLowerCase());
  if (planData) {
    res.json({ plan: planData.plan, paidAt: planData.paidAt });
  } else {
    res.json({ plan: 'free' });
  }
});

// ── UNIFIED Paystack webhook → handles BOTH plan upgrades AND domain registration
// Set this single URL in your Paystack dashboard:
//   https://joytree-proxy.onrender.com/webhook/paystack
app.post('/webhook/paystack', async (req, res) => {
  // 1. Verify HMAC signature
  const sig  = req.headers['x-paystack-signature'];
  const hash = require('crypto').createHmac('sha512', PS_SECRET)
    .update(JSON.stringify(req.body)).digest('hex');
  if (hash !== sig) {
    console.error('[Webhook] Invalid signature — rejected');
    return res.sendStatus(400);
  }

  // Always respond 200 immediately so Paystack doesn't retry
  res.sendStatus(200);

  const event = req.body;
  if (event.event !== 'charge.success') return;

  const data = event.data;
  const ref  = data.reference;
  const meta = data.metadata || {};

  console.log(`[Webhook] 💳 charge.success ref=${ref} meta=`, JSON.stringify(meta));

  // ── Route by payment type ─────────────────────────────────────────────────
  // Plan payments have meta.plan set; domain payments have meta.domain set
  const plan   = meta.plan;
  const domain = meta.domain;

  if (plan && PLAN_PRICES[plan]) {
    // ── PLAN UPGRADE ────────────────────────────────────────────────────────
    const email = (meta.userEmail || data.customer.email || '').toLowerCase();
    if (!email) {
      console.error('[Webhook/Plan] No email found in metadata or customer');
      return;
    }

    _userPlans.set(email, { plan, paidAt: new Date().toISOString(), reference: ref });
    console.log(`[Webhook/Plan] ✅ ${email} upgraded to ${plan}`);

    const planNames  = { pro: 'Pro', custom: 'Custom' };
    const planPrices = { pro: '₵55', custom: '₵90' };
    try {
      await resend.emails.send({
        from: FROM_EMAIL,
        to:   [email],
        subject: `🎉 Welcome to ${SITE_NAME} ${planNames[plan]} Plan!`,
        html: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Plan Upgraded</title></head>
<body style="margin:0;padding:0;background:#020617;font-family:'Inter',-apple-system,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#020617;padding:40px 16px;">
  <tr><td align="center">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
      <tr><td align="center" style="padding-bottom:28px;">
        <img src="${IMG_LOGO}" alt="${SITE_NAME}" width="90" height="90"
             style="display:block;border-radius:18px;border:2px solid rgba(16,185,129,0.4);margin:0 auto 12px;">
        <div style="background:#10b981;border-radius:10px;padding:8px 20px;display:inline-block;">
          <span style="font-size:1.1rem;font-weight:900;color:#fff;text-transform:uppercase;">${SITE_NAME}</span>
        </div>
      </td></tr>
      <tr><td style="background:#0f172a;border:1px solid rgba(16,185,129,0.18);border-radius:20px;padding:36px;text-align:center;">
        <div style="width:56px;height:56px;background:rgba(16,185,129,0.12);border:1.5px solid rgba(16,185,129,0.3);
                    border-radius:16px;margin:0 auto 20px;line-height:56px;font-size:1.8rem;">🚀</div>
        <h1 style="margin:0 0 8px;color:#f1f5f9;font-size:1.4rem;font-weight:800;">You're on the ${planNames[plan]} Plan!</h1>
        <p style="margin:0 0 24px;color:#64748b;font-size:0.9rem;line-height:1.6;">
          Your payment of <strong style="color:#10b981;">${planPrices[plan]}/month</strong> was successful.
          Your account has been upgraded immediately.
        </p>
        <div style="background:#020617;border:1.5px solid rgba(16,185,129,0.25);border-radius:12px;padding:18px 24px;margin-bottom:24px;text-align:left;">
          <div style="color:#64748b;font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:10px;">Your ${planNames[plan]} Plan Includes</div>
          ${plan === 'pro'
            ? `<div style="color:#94a3b8;font-size:0.82rem;line-height:2;">✅ Unlimited Tickets<br>✅ Up to 8GB RAM per server<br>✅ Up to 400GB Disk per server<br>✅ Up to 400% CPU per server<br>✅ Priority Support<br>✅ Custom Domains<br>✅ Advanced Analytics<br>✅ Auto Backups</div>`
            : `<div style="color:#94a3b8;font-size:0.82rem;line-height:2;">✅ Everything in Pro<br>✅ Up to 16GB RAM per server<br>✅ Up to 800GB Disk per server<br>✅ Up to 800% CPU per server<br>✅ Dedicated Resources<br>✅ 24/7 Priority Support<br>✅ Custom Integration<br>✅ 99.99% Uptime SLA</div>`}
        </div>
        <a href="${SITE_URL}" style="display:inline-block;background:linear-gradient(135deg,#10b981,#059669);color:#fff;text-decoration:none;padding:14px 40px;border-radius:12px;font-weight:800;font-size:1rem;">
          Go to Dashboard →
        </a>
        <p style="margin:20px 0 0;color:#334155;font-size:0.72rem;">
          Questions? Contact us at <a href="mailto:support@treetrodactly.com" style="color:#10b981;">support@treetrodactly.com</a>
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`
      });
      console.log(`[Webhook/Plan] 📧 Confirmation email sent to ${email}`);
    } catch (emailErr) {
      console.error('[Webhook/Plan] Email failed:', emailErr.message);
    }

  } else if (domain) {
    // ── DOMAIN REGISTRATION ─────────────────────────────────────────────────
    const pending    = _pendingDomains.get(ref) || {};
    const ci         = meta.customerInfo || pending.customerInfo || {};
    const custEmail  = ci.email || data.customer.email;

    if (!custEmail) {
      console.error('[Webhook/Domain] No customer email for ref', ref);
      return;
    }

    console.log(`[Webhook/Domain] 💳 Payment confirmed for ${domain} (ref: ${ref})`);

    try {
      await nsCall('registerDomain', {
        domain,
        years:   1,
        private: 1,
        fn:  ci.firstName || 'N/A',
        ln:  ci.lastName  || 'N/A',
        ad:  ci.address   || 'N/A',
        cy:  ci.city      || 'N/A',
        st:  ci.state     || 'N/A',
        zp:  ci.zip       || '00000',
        ct:  ci.country   || 'US',
        em:  custEmail,
        ph:  (ci.phone    || '0000000000').replace(/\D/g, '')
      });

      console.log(`[Webhook/Domain] ✅ Registered ${domain} for ${custEmail}`);
      _pendingDomains.delete(ref);

      try {
        await resend.emails.send({
          from:    FROM_EMAIL,
          to:      [custEmail],
          subject: `✅ Your domain ${domain} is registered! — ${SITE_NAME}`,
          html: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Domain Registered</title></head>
<body style="margin:0;padding:0;background:#020617;font-family:'Inter',-apple-system,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#020617;padding:40px 16px;">
  <tr><td align="center">
    <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
      <tr><td align="center" style="padding-bottom:28px;">
        <img src="${IMG_LOGO}" alt="${SITE_NAME}" width="90" height="90"
             style="display:block;border-radius:18px;border:2px solid rgba(16,185,129,0.4);margin:0 auto 12px;">
        <div style="background:#10b981;border-radius:10px;padding:8px 20px;display:inline-block;">
          <span style="font-size:1.1rem;font-weight:900;color:#fff;text-transform:uppercase;">${SITE_NAME}</span>
        </div>
      </td></tr>
      <tr><td style="background:#0f172a;border:1px solid rgba(16,185,129,0.18);border-radius:20px;padding:36px;text-align:center;">
        <div style="width:56px;height:56px;background:rgba(16,185,129,0.12);border:1.5px solid rgba(16,185,129,0.3);
                    border-radius:16px;margin:0 auto 20px;line-height:56px;font-size:1.8rem;">🎉</div>
        <h1 style="margin:0 0 8px;color:#f1f5f9;font-size:1.4rem;font-weight:800;">Your Domain is Live!</h1>
        <p style="margin:0 0 24px;color:#64748b;font-size:0.9rem;line-height:1.6;">
          Hi <strong style="color:#94a3b8;">${ci.firstName || custEmail}</strong>, your domain has been successfully registered.
        </p>
        <div style="background:#020617;border:1.5px solid rgba(16,185,129,0.25);border-radius:12px;padding:18px 24px;margin-bottom:24px;">
          <div style="color:#64748b;font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;margin-bottom:6px;">Your Domain</div>
          <div style="color:#10b981;font-size:1.5rem;font-weight:900;font-family:monospace;">${domain}</div>
          <div style="color:#475569;font-size:0.78rem;margin-top:6px;">Registered for 1 year · WHOIS Privacy enabled</div>
        </div>
        <div style="background:rgba(16,185,129,0.06);border:1px solid rgba(16,185,129,0.15);border-radius:10px;padding:14px 18px;text-align:left;margin-bottom:20px;">
          <div style="color:#94a3b8;font-size:0.8rem;font-weight:700;margin-bottom:8px;">📋 What happens next?</div>
          <div style="color:#64748b;font-size:0.78rem;line-height:1.8;">
            ✅ Your domain is now registered and active<br>
            🔒 WHOIS privacy is enabled — your personal info is protected<br>
            🌐 DNS propagation takes up to 24–48 hours<br>
            📧 Manage your domain at <a href="${SITE_URL}" style="color:#10b981;">${SITE_URL}</a>
          </div>
        </div>
        <p style="margin:0;color:#334155;font-size:0.72rem;">
          Questions? Contact us at <a href="mailto:support@treetrodactly.com" style="color:#10b981;">support@treetrodactly.com</a>
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`
        });
        console.log(`[Webhook/Domain] 📧 Confirmation email sent to ${custEmail}`);
      } catch (emailErr) {
        console.error('[Webhook/Domain] Email send failed:', emailErr.message);
      }

    } catch (regErr) {
      console.error(`[Webhook/Domain] ❌ Registration FAILED for ${domain}:`, regErr.message);
      try {
        await resend.emails.send({
          from:    FROM_EMAIL,
          to:      ['joygood@treetrodactly.com'],
          subject: `🚨 MANUAL ACTION NEEDED: Domain registration failed for ${domain}`,
          html: `<p>Payment collected (ref: <b>${ref}</b>) but NameSilo registration failed.</p>
                 <p><b>Domain:</b> ${domain}</p>
                 <p><b>Customer:</b> ${custEmail}</p>
                 <p><b>Error:</b> ${regErr.message}</p>
                 <p>Please register this domain manually on NameSilo and contact the customer.</p>`
        });
      } catch(e) { console.error('Admin alert email failed:', e.message); }
    }

  } else {
    console.log(`[Webhook] Unrecognised payment type for ref=${ref} — ignoring`);
  }
});

// Keep old-path aliases so any already-configured Paystack URL still works
app.post('/webhook/paystack/domain', (req, res, next) => {
  req.url = '/webhook/paystack';
  app._router.handle(req, res, next);
});
app.post('/webhook/paystack/plan', (req, res, next) => {
  req.url = '/webhook/paystack';
  app._router.handle(req, res, next);
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => console.log(`Joy Tree Proxy listening on port ${PORT}`));
