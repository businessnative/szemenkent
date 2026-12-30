import { clean, saveRecord, shortId } from "@/lib/storage";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const record = {
    topic: clean(body.topic, 40),
    name: clean(body.name, 120),
    email: clean(body.email, 160),
    message: clean(body.message, 4000),
    createdAt: new Date().toISOString(),
  };
  const errors: Record<string, string> = {};
  if (!record.name) errors.name = "Add meg a neved.";
  if (!/^\S+@\S+\.\S+$/.test(record.email)) errors.email = "Érvényes e-mail-címet kérünk.";
  if (record.message.length < 5) errors.message = "Írd meg, miben segíthetünk.";
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 });
  try {
    await saveRecord("uzenetek", shortId(), record);
  } catch (err) {
    console.error("[szemenkent:uzenetek] mentési hiba", err);
    return Response.json({ error: "Most nem sikerült elküldeni. Próbáld újra később." }, { status: 503 });
  }
  return Response.json({ ok: true });
}
