
import { NextResponse } from "next/server";
import { sendTelegram, isBot } from "@/lib/telegram";

async function getIPLocation(ip) {
  try {
    if (
      !ip ||
      ip === "unknown" ||
      ip === "::1" ||
      ip === "127.0.0.1"
    ) {
      return null;
    }

    const response = await fetch(
      `https://api.ipwho.org/ip/${encodeURIComponent(ip)}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.IPWHO_API_KEY}`,
        },
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) {
      console.error("IPWho API Error:", response.status);
      return null;
    }

    const result = await response.json();

    if (!result.success || !result.data) return null;

    const data = result.data;
    const geo = data.geoLocation || {};
    const conn = data.connection || {};
    const security = data.security || {};
    const timezone = data.timezone || {};

    return {
      country: geo.country,
      region: geo.region,
      city: geo.city,
      latitude: geo.latitude,
      longitude: geo.longitude,
      accuracy: geo.accuracy_radius,

      isp: conn.isp,
      organization: conn.org,
      asnOrg: conn.asn_org,
      asn: conn.asn_number,
      domain: conn.domain,
      connectionType: conn.connection_type,

      timezone: timezone.time_zone,
      localTime: timezone.current_time,

      vpn: security.isVpn,
      tor: security.isTor,
      threat: security.isThreat,
    };
  } catch (error) {
    console.error("IP Location Error:", error);
    return null;
  }
}

export async function POST(req) {
  try {
    const ua = req.headers.get("user-agent") ?? "";

    if (isBot(ua)) {
      return NextResponse.json({ skipped: true });
    }

    const d = await req.json().catch(() => ({}));

    const forwardedIP = req.headers
      .get("x-forwarded-for")
      ?.split(",")[0]
      ?.trim();

    const ip =
      forwardedIP ||
      req.headers.get("x-real-ip") ||
      "unknown";

    // Existing Vercel location data
    const country =
      req.headers.get("x-vercel-ip-country") ?? "?";

    const region =
      req.headers.get("x-vercel-ip-country-region") ?? "?";

    const rawCity =
      req.headers.get("x-vercel-ip-city") ?? "?";

    let vercelCity = rawCity;

    try {
      vercelCity = decodeURIComponent(rawCity);
    } catch {}

    // IPWho lookup
    const location = await getIPLocation(ip);

    // Prefer IPWho, fallback to Vercel
    const city = location?.city || vercelCity;
    const finalRegion = location?.region || region;
    const finalCountry = location?.country || country;

    const lines = [
      `👀 New portfolio visit`,
      `🏷 ref: ${d.ref ?? "none"}`,
      ``,

      `📍 ${city}, ${finalRegion}, ${finalCountry}`,
      `🌐 IP: ${ip}`,

      ``,
      `🏢 ISP: ${location?.isp || "Unknown"}`,
      `🏛 Organization: ${location?.organization || "Unknown"}`,
      `🌐 ASN: ${location?.asn || "Unknown"}`,
      `🏷 ASN Org: ${location?.asnOrg || "Unknown"}`,
      `🔗 Domain: ${location?.domain || "Unknown"}`,
      `📶 Connection: ${location?.connectionType || "Unknown"}`,

      ``,
      `🗺 Coordinates: ${
        location?.latitude ?? "?"
      }, ${location?.longitude ?? "?"}`,
      `🎯 Accuracy Radius: ${
        location?.accuracy != null
          ? `${location.accuracy} km`
          : "Unknown"
      }`,
      `🕒 IP Timezone: ${location?.timezone || "Unknown"}`,

      ``,
      `🛡 VPN: ${
        location?.vpn == null
          ? "Unknown"
          : location.vpn ? "Yes" : "No"
      }`,
      `🕵️ Tor: ${
        location?.tor == null
          ? "Unknown"
          : location.tor ? "Yes" : "No"
      }`,
      `⚠️ Threat Level: ${location?.threat || "Unknown"}`,

      ``,
      `🕒 Visitor Time: ${d.localTime ?? "Unknown"} (${d.timezone ?? "Unknown"})`,
      `🔗 From: ${d.referrer ?? "Direct"}`,

      ``,
      `📱 ${d.mobile ? "Mobile" : "Desktop"} | ${
        d.model ??
        (d.platform?.includes("iPhone")
          ? "iPhone (model hidden by Apple)"
          : "model n/a")
      }`,
      `💻 ${d.platform ?? "Unknown"} ${d.osVersion ?? ""} ${d.arch ?? ""}`,
      `🧭 ${d.browser ?? d.userAgent ?? "Unknown"}`,
      `🖥 Screen ${d.screen ?? "?"} | Viewport ${d.viewport ?? "?"} | DPR ${d.pixelRatio ?? "?"}`,
      `⚙️ CPU ${d.cpuCores ?? "?"} cores | RAM ~${d.ramGB ?? "?"}GB | Touch ${d.touchPoints ?? "?"}`,
      `🎮 GPU: ${d.gpu ?? "n/a"}`,
      `🔋 Battery: ${d.battery ?? "n/a"}`,
      `📶 Network: ${d.network ?? "n/a"}`,
      `🌍 Lang: ${d.languages ?? "?"} | Theme: ${d.theme ?? "?"}`,
      `📄 ${d.url ?? "Unknown"}`,
      `💾 Storage: ${d.storageUsedMB ?? "?"}MB used / ${d.storageQuotaGB ?? "?"}GB quota`,
      `🕵️ Incognito: ${d.possiblyIncognito ?? "unknown"}`,
      `🧭 Orientation: ${d.orientation ?? "?"} | Online: ${d.online ?? "?"} | DNT: ${d.doNotTrack ?? "?"}`,
      `🔌 Local IP: ${d.localIPs ?? "n/a"}`,
    ];

    const ok = await sendTelegram(lines.join("\n"));

    return NextResponse.json(
      {
        ok,
        locationFound: !!location,
      },
      { status: ok ? 200 : 502 }
    );
  } catch (error) {
    console.error("Notify API Error:", error);

    return NextResponse.json(
      { error: "Notification failed" },
      { status: 500 }
    );
  }
}
