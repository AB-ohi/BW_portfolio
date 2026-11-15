// app/api/notify/route.js
import { NextResponse } from "next/server";
import { sendTelegram, isBot } from "@/lib/telegram";

export async function POST(req) {
  const ua = req.headers.get("user-agent") ?? "";
  if (isBot(ua)) return NextResponse.json({ skipped: true });

  const d = await req.json().catch(() => ({}));

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  const country = req.headers.get("x-vercel-ip-country") ?? "?";
  const region = req.headers.get("x-vercel-ip-country-region") ?? "?";
  const rawCity = req.headers.get("x-vercel-ip-city") ?? "?";
  let city = rawCity;
  try {
    city = decodeURIComponent(rawCity);
  } catch {}

  const lines = [
    `👀 New portfolio visit`,
    `🏷 ref: ${d.ref ?? "none"}`,
    ``,
    `📍 ${city}, ${region}, ${country}`,
    `🌐 IP: ${ip}`,
    `🕒 ${d.localTime} (${d.timezone})`,
    `🔗 From: ${d.referrer}`,
    ``,
    `📱 ${d.mobile ? "Mobile" : "Desktop"} | ${d.model ?? (d.platform?.includes("iPhone") ? "iPhone (model hidden by Apple)" : "model n/a")}`,
    `💻 ${d.platform} ${d.osVersion ?? ""} ${d.arch ?? ""}`,
    `🧭 ${d.browser ?? d.userAgent}`,
    `🖥 Screen ${d.screen} | Viewport ${d.viewport} | DPR ${d.pixelRatio}`,
    `⚙️ CPU ${d.cpuCores} cores | RAM ~${d.ramGB ?? "?"}GB | Touch ${d.touchPoints}`,
    `🎮 GPU: ${d.gpu ?? "n/a"}`,
    `🔋 Battery: ${d.battery ?? "n/a"}`,
    `📶 Network: ${d.network ?? "n/a"}`,
    `🌍 Lang: ${d.languages} | Theme: ${d.theme}`,
    `📄 ${d.url}`,
    `💾 Storage: ${d.storageUsedMB ?? "?"}MB used / ${d.storageQuotaGB ?? "?"}GB quota`,
    `🕵️ Incognito: ${d.possiblyIncognito ?? "unknown"}`,
    `🧭 Orientation: ${d.orientation ?? "?"} | Online: ${d.online} | DNT: ${d.doNotTrack}`,
    `🔌 Local IP: ${d.localIPs ?? "n/a"}`,
  ];

  const ok = await sendTelegram(lines.join("\n"));
  return NextResponse.json({ ok }, { status: ok ? 200 : 502 });
}
