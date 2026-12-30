import "server-only";
import { put } from "@vercel/blob";

/**
 * Beérkező rendelések, üzenetek és feliratkozások mentése.
 *
 * Ha a projekthez Vercel Blob tároló van kapcsolva (BLOB_READ_WRITE_TOKEN),
 * minden rekord privát JSON-fájlként kerül oda. Enélkül a rekord a szerver
 * naplójába íródik, így fejlesztés közben sem vész el nyomtalanul.
 */
export async function saveRecord(folder: string, id: string, data: unknown): Promise<"blob" | "log"> {
  const body = JSON.stringify(data, null, 2);
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    await put(`${folder}/${id}.json`, body, {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: false,
    });
    return "blob";
  }
  console.log(`[szemenkent:${folder}] ${id}\n${body}`);
  return "log";
}

/** Rövid, olvasható, ütközésbiztos azonosító: 2026-4F7K2Q */
export function shortId(): string {
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const code = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
  return `${new Date().getFullYear()}-${code}`;
}

export const clean = (v: unknown, max = 500): string =>
  typeof v === "string" ? v.replace(/[\u0000-\u0008\u000B-\u001F]/g, "").trim().slice(0, max) : "";
