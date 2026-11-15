// lib/telegram.js
export async function sendTelegram(text) {
  const token = process.env.TG_TOKEN;
  const chatId = process.env.TG_CHAT_ID;

  if (!token || !chatId) {
    console.error("Telegram env missing: TG_TOKEN / TG_CHAT_ID");
    return false;
  }

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: String(text).slice(0, 4000),
          disable_web_page_preview: true,
        }),
      }
    );

    if (!res.ok) {
      console.error("Telegram error:", res.status, await res.text());
      return false;
    }
    return true;
  } catch (e) {
    console.error("telegram failed", e);
    return false;
  }
}

export function isBot(ua = "") {
  return /bot|crawl|spider|preview|facebookexternalhit|slurp|headless|lighthouse|vercel/i.test(
    ua
  );
}