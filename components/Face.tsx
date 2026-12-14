import type { Mood } from "@/lib/questions";

export default function Face({ mood }: { mood: Mood }) {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
      <circle cx="32" cy="32" r="28" />
      {mood === "laugh" ? (
        <>
          <path d="M20 26h6M38 26h6" />
          <path d="M18 38h28c0 8-6 13-14 13s-14-5-14-13z" fill="currentColor" fillOpacity=".5" />
        </>
      ) : (
        <>
          <circle cx="23" cy="26" r="1" fill="currentColor" />
          <circle cx="41" cy="26" r="1" fill="currentColor" />
          {mood === "smile" && <path d="M22 40q10 8 20 0" />}
          {mood === "sad" && <path d="M22 44q10-8 20 0" />}
          {mood === "angry" && (
            <>
              <path d="M18 20l10 3M46 20l-10 3" strokeWidth="3" />
              <path d="M22 46q10-9 20 0" />
            </>
          )}
        </>
      )}
    </svg>
  );
}
