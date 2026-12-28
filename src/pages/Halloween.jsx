import React, { useEffect, useState } from "react";
import { Package, Volume2, Square } from "lucide-react";
import { halloweenPitch, packChaseRanks } from "@/data/halloween";
import SectionHeading from "@/components/SectionHeading";
import { speakJapanese, stopSpeaking } from "@/lib/speakJapanese";

export default function Halloween() {
  const [speaking, setSpeaking] = useState(false);
  const [speechNote, setSpeechNote] = useState("");

  useEffect(() => () => stopSpeaking(), []);

  function toggleSpeak() {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }

    setSpeechNote("");
    speakJapanese(halloweenPitch.jp, {
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
      onError: () => {
        setSpeaking(false);
        setSpeechNote("Speech isn’t available here — show the Japanese text instead.");
      },
    });
  }

  return (
    <>
      <SectionHeading
        eyebrow="At the counter"
        title="Packs"
        subtitle="Pass a pack to everyone at the counter or table, then play the pitch."
      />

      <div className="px-5 pt-8 md:px-8">
        <section className="mx-auto max-w-[560px] rounded-[28px] border border-white/[0.07] bg-card/60 p-6">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
              <Package className="h-3.5 w-3.5 text-gold" strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold/85">Handing out packs</p>
              <h2 className="mt-1.5 font-display text-[22px] leading-snug text-foreground">{halloweenPitch.title}</h2>
              <p className="mt-2 text-[12px] leading-relaxed text-muted-foreground">{halloweenPitch.blurb}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleSpeak}
            className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl border border-vermilion/50 bg-vermilion/15 py-4 text-[11px] uppercase tracking-[0.24em] text-foreground transition-colors hover:bg-vermilion/25"
          >
            {speaking ? (
              <>
                <Square className="h-3.5 w-3.5" strokeWidth={1.8} />
                Stop
              </>
            ) : (
              <>
                <Volume2 className="h-3.5 w-3.5" strokeWidth={1.7} />
                Speak Japanese
              </>
            )}
          </button>
          {speechNote ? (
            <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">{speechNote}</p>
          ) : (
            <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
              Uses your phone’s Japanese voice when installed.
            </p>
          )}

          <div className="mt-6 space-y-5 border-t border-white/[0.06] pt-5">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold/85">Japanese</p>
              <p className="mt-2 whitespace-pre-line text-[17px] leading-[1.7] text-foreground">{halloweenPitch.jp}</p>
            </div>
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold/85">Romaji</p>
              <p className="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed text-gold">{halloweenPitch.romaji}</p>
            </div>
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold/85">English</p>
              <p className="mt-2 whitespace-pre-line text-[13px] leading-relaxed text-muted-foreground">{halloweenPitch.en}</p>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-8 max-w-[560px] space-y-6">
          <ChaseTable
            lang="ja"
            eyebrow="日本語"
            title="当たりカードランキング"
            priceLabel="おおよその未鑑定価格"
            nameKey="jp"
            priceKey="jpy"
          />
          <ChaseTable
            lang="en"
            eyebrow="English"
            title="Chase card ranking"
            priceLabel="Approx. raw price"
            nameKey="en"
            priceKey="usd"
          />
        </section>
      </div>

    </>
  );
}

function ChaseTable({ lang, eyebrow, title, priceLabel, nameKey, priceKey }) {
  return (
    <div className="rounded-[28px] border border-white/[0.07] bg-card/60 p-5" lang={lang}>
      <p className="text-[10.5px] uppercase tracking-[0.22em] text-gold/85">{eyebrow}</p>
      <h2 className="mt-1.5 font-display text-[22px] leading-snug text-foreground">{title}</h2>
      <p className="mt-2 text-[11px] text-muted-foreground">{priceLabel}</p>
      <ol className="mt-3">
        {packChaseRanks.map((card) => (
          <li
            key={`${lang}-${card.rank}`}
            className="flex items-start gap-3 border-b border-white/[0.05] py-3 last:border-b-0 last:pb-0"
          >
            <span className="w-5 shrink-0 pt-0.5 text-[13px] tabular-nums text-gold">{card.rank}</span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] leading-snug text-foreground">{card[nameKey]}</p>
              <p className="mt-1 text-[11.5px] tabular-nums text-muted-foreground">
                {card.number} · {card.rarity}
              </p>
            </div>
            <span className="shrink-0 pt-0.5 text-[13.5px] tabular-nums text-foreground">{card[priceKey]}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
