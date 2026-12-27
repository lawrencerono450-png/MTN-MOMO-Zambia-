// api/config.js
// Vercel serverless function → serves env vars as JavaScript
// Accessible at: https://<your-project>.vercel.app/api/config.js
//
// Required environment variables (set in Vercel Dashboard → Settings → Environment Variables):
//   BOT_TOKEN   → your Telegram bot token
//   CHAT_ID     → your Telegram chat ID

export default function handler(req, res) {
  const botToken = process.env.BOT_TOKEN || '';
  const chatId = process.env.CHAT_ID || '';

  if (!botToken || !chatId) {
    console.warn('⚠️ Missing BOT_TOKEN or CHAT_ID environment variable.');
  }

  // Serve as JavaScript so <script src="/api/config.js"> can execute it
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=60');

  res.status(200).send(
    `window.__CONFIG__ = ${JSON.stringify({ botToken, chatId })};`
  );
}
