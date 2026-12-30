import { Seed } from "./Icons";

/** A kézzel írt ajándékkártya előnézete – a doboz-összeállítóban és a pénztárnál is ez látszik. */
export function GiftCardPreview({ to, message, className = "" }: { to: string; message: string; className?: string }) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[20rem] -rotate-2 rounded-[0.6rem] bg-[#fbf8f1] px-7 pb-7 pt-9 shadow-[0_22px_50px_-22px_rgba(31,37,30,.55)] transition-transform duration-700 ease-out-expo hover:rotate-0 ${className}`}
      aria-label="Az ajándékkártya előnézete"
    >
      <span className="absolute left-1/2 top-3 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-oat shadow-[inset_0_1px_2px_rgba(0,0,0,.25)]" />
      <p className="serif-italic text-[1.45rem] leading-tight text-ink">{to.trim() ? `${to.trim()},` : "Kedves …,"}</p>
      <p className="serif-italic mt-3 min-h-[4.5rem] whitespace-pre-line text-[1.05rem] leading-snug text-ink/80">
        {message.trim() || "ide kerül az üzeneted – kézzel írjuk rá a kártyára."}
      </p>
      <p className="mt-5 flex items-center gap-2 border-t border-ink/10 pt-3 text-[0.68rem] uppercase tracking-[0.16em] text-ink/55">
        <Seed className="h-3.5 w-3.5 text-clay" style={{ ["--seed-line" as string]: "#fbf8f1" }} /> Szemenként · kézzel csomagolva
      </p>
    </div>
  );
}

export const GIFT_PREFS_KEY = "szemenkent-ajandek-v1";
export const giftWraps = [
  { id: "papir", name: "Kraftpapír zsineggel", detail: "Újrahasznosított papír, szárított ággal" },
  { id: "doboz", name: "Doboz fagyapottal", detail: "Újrahasznált kartondoboz, fa töltőanyag" },
] as const;

export interface GiftPrefs {
  to: string;
  message: string;
  wrap: string;
}
