import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return NextResponse.json({ error: "GOOGLE_SHEET_WEBHOOK_URL manquant" }, { status: 500 });

  const { name, answers, questions } = await req.json();
  // Une ligne par envoi : colonnes = date, nom, puis (réponse, commentaire) par question
  const row: Record<string, string> = { date: new Date().toISOString(), nom: name ?? "" };
  for (const q of questions as { id: string; text: string }[]) {
    row[`${q.text} — réponse`] = answers[q.id]?.value ?? "";
    row[`${q.text} — commentaire`] = answers[q.id]?.comment ?? "";
  }

  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(row) });
  return res.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Sheet error" }, { status: 502 });
}
