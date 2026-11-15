
"use client";

import { useEffect } from "react";

async function collect() {
  const nav = navigator;
  const data = {};

  data.ref = new URLSearchParams(location.search).get("ref");
  data.url = location.href;
  data.referrer = document.referrer || "direct";
  data.localTime = new Date().toString();
  data.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  data.userAgent = nav.userAgent;
  data.platform = nav.platform;
  data.language = nav.language;
  data.languages = nav.languages?.join(", ");
  data.cpuCores = nav.hardwareConcurrency;
  data.ramGB = nav.deviceMemory;
  data.touchPoints = nav.maxTouchPoints;
  data.cookies = nav.cookieEnabled;

  data.screen = `${screen.width}x${screen.height}`;
  data.viewport = `${innerWidth}x${innerHeight}`;
  data.pixelRatio = devicePixelRatio;
  data.colorDepth = screen.colorDepth;
  data.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  data.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  data.doNotTrack = nav.doNotTrack === "1" ? "yes" : "no";
  data.online = nav.onLine;

  try {
    data.orientation = screen.orientation?.type;
  } catch {}

  const c = nav.connection;
  if (c) {
    data.network = `${c.effectiveType ?? "?"}, ${c.downlink ?? "?"}Mbps, rtt ${c.rtt ?? "?"}ms, saveData=${c.saveData}`;
  }

  // Device and browser details
  try {
    if (nav.userAgentData) {
      const h = await nav.userAgentData.getHighEntropyValues([
        "model",
        "platformVersion",
        "architecture",
        "fullVersionList",
      ]);
      data.mobile = nav.userAgentData.mobile;
      data.model = h.model || undefined;
      data.osVersion = h.platformVersion;
      data.arch = h.architecture;
      data.browser = h.fullVersionList
        ?.map((b) => `${b.brand} ${b.version}`)
        .join(" | ");
    }
  } catch (error) {
    console.warn("Device info unavailable:", error);
  }

  // Battery
  try {
    if (nav.getBattery) {
      const b = await nav.getBattery();
      data.battery = `${Math.round(b.level * 100)}%${b.charging ? " (charging)" : ""}`;
    }
  } catch (error) {
    console.warn("Battery info unavailable:", error);
  }

  // GPU
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl");
    const ext = gl?.getExtension("WEBGL_debug_renderer_info");
    if (gl && ext) {
      data.gpu = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
    }
  } catch (error) {
    console.warn("GPU info unavailable:", error);
  }
    // Local network IP via WebRTC
  try {
    const localIPs = await new Promise((resolve) => {
      const pc = new RTCPeerConnection({ iceServers: [] });
      const ips = new Set();
      pc.createDataChannel("");
      pc.createOffer().then((o) => pc.setLocalDescription(o));
      pc.onicecandidate = (e) => {
        if (!e.candidate) {
          pc.close();
          resolve([...ips]);
          return;
        }
        const match = /(\d+\.\d+\.\d+\.\d+)/.exec(e.candidate.candidate);
        if (match) ips.add(match[1]);
      };
      setTimeout(() => { pc.close(); resolve([...ips]); }, 1500);
    });
    if (localIPs.length) data.localIPs = localIPs.join(", ");
  } catch (error) {
    console.warn("Local IP unavailable:", error);
  }

  // Storage
  try {
    if (nav.storage?.estimate) {
      const est = await nav.storage.estimate();
      data.storageUsedMB = est.usage ? (est.usage / 1024 / 1024).toFixed(1) : undefined;
      data.storageQuotaGB = est.quota ? (est.quota / 1024 / 1024 / 1024).toFixed(1) : undefined;
      data.possiblyIncognito = est.quota && est.quota < 120_000_000 ? "maybe" : "no";
    }
  } catch (error) {
    console.warn("Storage info unavailable:", error);
  }

  // Multi-monitor count (Chrome only, usually no popup)
  try {
    data.screenCount = (await nav.getScreenDetails?.())?.screens?.length;
  } catch {}

  return data;
}

const COOLDOWN_MS = 30 * 60 * 1000; // 30 min
let sentThisLoad = false; // Strict Mode double-run guard

export default function VisitNotifier() {
  useEffect(() => {
    if (sentThisLoad) return;
    if (localStorage.getItem("me")) return;

    const isDev = process.env.NODE_ENV === "development";
    const last = Number(localStorage.getItem("lastNotified") || 0);
    if (!isDev && Date.now() - last < COOLDOWN_MS) return;

    sentThisLoad = true;

   async function sendVisit() {
  try {
    const data = await collect();

    const response = await fetch("/api/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).catch((err) => {
      throw new Error(`Fetch failed: ${err.message}`);
    });

    // response undefined hole catch e jabe
    if (!response) throw new Error("No response from server");
    if (!response.ok) throw new Error(`API Error: ${response.status}`);

    localStorage.setItem("lastNotified", String(Date.now()));
  } catch (error) {
    console.error("Visit notification failed:", error);
    sentThisLoad = false;
  }
}

    sendVisit();
  }, []);

  return null;
}
