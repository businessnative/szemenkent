import { clean, saveRecord, shortId } from "@/lib/storage";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const email = clean(body.email, 160).toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return Response.json({ error: "Érvényes e-mail-címet kérünk." }, { status: 422 });
  }
  try {
    await saveRecord("hirlevel", shortId(), { email, createdAt: new Date().toISOString() });
  } catch (err) {
    console.error("[szemenkent:hirlevel] mentési hiba", err);
    return Response.json({ error: "Most nem sikerült a feliratkozás. Próbáld újra később." }, { status: 503 });
  }
  return Response.json({ ok: true });
}
