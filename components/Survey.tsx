"use client";

import { useEffect, useState } from "react";
import type { Survey as SurveyT } from "@/lib/questions";
import Face from "./Face";

type Answer = { value?: string; comment?: string };
const KEY = "year-end-feedback-draft";
const MAX = 1024;

export default function Survey({ survey }: { survey: SurveyT }) {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "draft" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw);
      setAnswers(d.answers ?? {});
      setName(d.name ?? "");
    }
  }, []);

  const patch = (id: string, p: Answer) => setAnswers((a) => ({ ...a, [id]: { ...a[id], ...p } }));

  const saveDraft = () => {
    localStorage.setItem(KEY, JSON.stringify({ answers, name }));
    setStatus("draft");
  };

  const submit = async () => {
    setStatus("sending");
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, answers, questions: survey.sections.flatMap((s) => s.questions.map((q) => ({ id: q.id, text: q.text }))) }),
    });
    if (res.ok) {
      localStorage.removeItem(KEY);
      setStatus("sent");
    } else setStatus("error");
  };

  if (status === "sent")
    return <main className="mx-auto max-w-3xl p-10 text-2xl font-bold text-brand">Merci, tes réponses ont été envoyées ✅</main>;

  return (
    <>
      <header className="flex h-14 items-center border-b px-6 text-xl">
        <span className="font-black italic text-brand">DECATHLON</span>
        <span className="ml-2 font-medium">People</span>
      </header>
      <main className="mx-auto max-w-3xl px-4 pb-32 pt-6">
        <h1 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">{survey.title}</h1>

        {survey.banner && (
          <p className="mt-8 flex gap-3 bg-tint p-5 text-brand">
            <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full border-2 border-current text-center text-sm font-bold leading-5">i</span>
            {survey.banner}
          </p>
        )}

        <label className="mt-6 block">
          <span className="text-sm text-gray-600">Ton nom (optionnel)</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded border p-2" />
        </label>

        {survey.sections.map((s) => (
          <section key={s.title} className="mt-10">
            <h2 className="bg-brand px-5 py-4 text-xl font-bold uppercase text-white">{s.title}</h2>
            {s.questions.map((q) => {
              const a = answers[q.id] ?? {};
              return (
                <div key={q.id} className="mt-10">
                  <h3 className="px-5 text-xl font-semibold">{q.text}</h3>
                  {q.type === "scale" && (
                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      {q.options!.map((o) => {
                        const on = a.value === o.value;
                        return (
                          <button
                            key={o.value}
                            type="button"
                            onClick={() => patch(q.id, { value: o.value })}
                            style={{ color: o.color, borderColor: o.color, opacity: on || !a.value ? 1 : 0.45, boxShadow: on ? `0 8px 24px ${o.color}40` : undefined }}
                            className={`relative flex h-36 w-32 flex-col items-center justify-center gap-2 rounded-3xl bg-white text-center text-lg transition ${on ? "border-4" : "border-2"}`}
                          >
                            {on && (
                              <span style={{ background: o.color }} className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full text-sm text-white">✓</span>
                            )}
                            <Face mood={o.mood} />
                            {o.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {(q.comment || q.type === "text") && (
                    <div className="mt-6">
                      <textarea
                        maxLength={MAX}
                        placeholder="Mon commentaire"
                        value={a.comment ?? ""}
                        onChange={(e) => patch(q.id, { comment: e.target.value })}
                        className="h-32 w-full resize-none rounded border p-4 placeholder:text-gray-500"
                      />
                      <div className="text-right text-sm text-gray-600">{(a.comment ?? "").length}/{MAX}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        ))}
      </main>

      <footer className="fixed inset-x-0 bottom-0 flex items-center justify-end gap-3 border-t bg-white p-4">
        {status === "draft" && <span className="text-sm text-gray-600">Brouillon enregistré</span>}
        {status === "error" && <span className="text-sm text-red-600">Échec de l'envoi</span>}
        <button onClick={saveDraft} className="rounded-full border-2 border-brand px-6 py-2 font-semibold text-brand">Enregistrer comme brouillon</button>
        <button onClick={submit} disabled={status === "sending"} className="rounded-full bg-brand px-6 py-2 font-semibold text-white disabled:opacity-50">
          {status === "sending" ? "Envoi…" : "Envoyer"}
        </button>
      </footer>
    </>
  );
}
