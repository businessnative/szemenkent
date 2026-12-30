"use client";

import QRCode from "qrcode";
import { useEffect, useState } from "react";

/** QR-kód SVG-ként – a kód egy sima link, bármelyik kamera megnyitja. */
export function Qr({ value, className = "" }: { value: string; className?: string }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    let alive = true;
    QRCode.toString(value, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#1f251e", light: "#ffffff" } })
      .then((s) => alive && setSvg(s))
      .catch(() => alive && setSvg(""));
    return () => {
      alive = false;
    };
  }, [value]);
  return <div data-value={value} className={`overflow-hidden rounded-2xl bg-white p-3 [&>svg]:h-full [&>svg]:w-full ${className}`} dangerouslySetInnerHTML={{ __html: svg }} aria-label="QR-kód" role="img" />;
}

export const encodePayload = (data: unknown) =>
  btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

export function decodePayload<T>(raw: string): T | null {
  try {
    const b64 = raw.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(decodeURIComponent(escape(atob(b64)))) as T;
  } catch {
    return null;
  }
}
