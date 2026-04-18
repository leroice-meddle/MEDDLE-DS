"use client";

import { useEffect, useRef, useState } from "react";

// ─── Chapter data ─────────────────────────────────────────────────────────────
const chapters = [
  {
    id: "slave",
    num: "I",
    year: "32 BBY",
    title: "The Slave of Tatooine",
    subtitle: "I am a person and my name is Anakin.",
    narrative:
      "Born of no father. A mother's love and desert sand. A boy who dreams of stars while the twin suns burn the horizon amber. The Force moves through him like breath — uncontrolled, immeasurable, inevitable.",
    quote: "I had a dream I was a Jedi. I came back and freed all the slaves.",
    stats: [
      { label: "Age", value: "9" },
      { label: "Origin", value: "Tatooine" },
      { label: "Status", value: "Slave" },
      { label: "Midi-chlorians", value: "20,000+" },
    ],
    bg: "radial-gradient(ellipse at 65% 85%, #c97b3f 0%, #8b4a1f 28%, #3d1f0a 58%, #180c04 100%)",
    starOpacity: 0.2,
    accent: "#c97b3f",
    accentRgb: "201,123,63",
    cardBg: "rgba(201,123,63,0.08)",
    cardBorder: "rgba(201,123,63,0.25)",
    layout: "left",
  },
  {
    id: "chosen",
    num: "II",
    year: "32 BBY",
    title: "The Chosen One",
    subtitle: "There was no father — the Force created him.",
    narrative:
      "Qui-Gon Jinn saw what others could not: a vergence in the Force, a child with no father, a boy whose blood sang with potential beyond all reckoning. The Jedi Council was afraid. They were right to be.",
    quote: "The Force is unusually strong with him. I have never encountered a field this strong.",
    stats: [
      { label: "Test Score", value: "Highest Known" },
      { label: "Discovered by", value: "Qui-Gon Jinn" },
      { label: "Council Vote", value: "Denied" },
      { label: "Prophecy", value: "The Chosen One" },
    ],
    bg: "radial-gradient(ellipse at 35% 40%, #1e3a5c 0%, #0d2040 42%, #060e24 72%, #020510 100%)",
    starOpacity: 0.7,
    accent: "#51afba",
    accentRgb: "81,175,186",
    cardBg: "rgba(81,175,186,0.08)",
    cardBorder: "rgba(81,175,186,0.22)",
    layout: "right",
  },
  {
    id: "padawan",
    num: "III",
    year: "32–22 BBY",
    title: "The Padawan",
    subtitle: "Why do I get the feeling you'll be the death of me?",
    narrative:
      "Ten years under the tutelage of a man who became his brother. He grew faster than the Council wished and slower than he demanded. Arrogance was his shadow. Brilliance, his light. Obi-Wan gave him everything and Anakin wanted more.",
    quote: "You're the closest thing I have to a father. I love you.",
    stats: [
      { label: "Master", value: "Obi-Wan Kenobi" },
      { label: "Order", value: "Jedi" },
      { label: "Years Training", value: "10" },
      { label: "Bond", value: "Brotherhood" },
    ],
    bg: "radial-gradient(ellipse at 55% 30%, #1c3860 0%, #0d2245 42%, #071528 72%, #030812 100%)",
    starOpacity: 0.5,
    accent: "#7ac2cb",
    accentRgb: "122,194,203",
    cardBg: "rgba(122,194,203,0.07)",
    cardBorder: "rgba(122,194,203,0.20)",
    layout: "center",
  },
  {
    id: "general",
    num: "IV",
    year: "22–19 BBY",
    title: "The Hero With No Fear",
    subtitle: "General Skywalker. The most dangerous man in the galaxy.",
    narrative:
      "The Clone Wars forged him — part Jedi, part warlord, all conviction. He fought like a man who believed that enough skill could hold back fate itself. A thousand campaigns. A legend built on sand.",
    quote: "I am the most powerful Jedi. I can overthrow the Chancellor.",
    stats: [
      { label: "Rank", value: "General" },
      { label: "Campaigns", value: "1,000+" },
      { label: "Casualties (enemy)", value: "Countless" },
      { label: "Losses", value: "None" },
    ],
    bg: "radial-gradient(ellipse at 70% 55%, #1a3040 0%, #0c1f2e 42%, #060f18 72%, #020508 100%)",
    starOpacity: 0.35,
    accent: "#a3d6db",
    accentRgb: "163,214,219",
    cardBg: "rgba(163,214,219,0.06)",
    cardBorder: "rgba(163,214,219,0.18)",
    layout: "left",
  },
  {
    id: "temptation",
    num: "V",
    year: "19 BBY",
    title: "The Temptation",
    subtitle: "Fear is the path to the dark side.",
    narrative:
      "He saw her die in his dreams. Night after night — Padmé, dying, and he powerless to stop it. Palpatine offered a way out of the nightmare. No Jedi had ever loved this much. No Jedi had ever been this afraid. The Emperor had waited his entire life for exactly this moment.",
    quote: "What if I told you that the Force could unlock the secret to preventing death?",
    stats: [
      { label: "Catalyst", value: "Vision of Padmé" },
      { label: "Manipulator", value: "Palpatine" },
      { label: "Weakness", value: "Love / Fear" },
      { label: "Decision", value: "Betrayal" },
    ],
    bg: "radial-gradient(ellipse at 42% 65%, #4a1c0a 0%, #2a0d05 40%, #150703 70%, #060201 100%)",
    starOpacity: 0.15,
    accent: "#e8a840",
    accentRgb: "232,168,64",
    cardBg: "rgba(232,168,64,0.08)",
    cardBorder: "rgba(232,168,64,0.22)",
    layout: "right",
  },
  {
    id: "mustafar",
    num: "VI",
    year: "19 BBY",
    title: "Mustafar",
    subtitle: "You were my brother, Anakin. I loved you.",
    narrative:
      "Lava is a fitting witness. A world that burns forever, consuming itself in endless violence. He had already burned — the temple, the younglings, everything he was. Obi-Wan was the last thing left. After the duel, Anakin Skywalker ceased to exist. There was only the breath, the suit, and the dark.",
    quote: "I hate you!",
    stats: [
      { label: "Limbs Lost", value: "4" },
      { label: "Burns", value: "~90% Body" },
      { label: "Opponent", value: "Obi-Wan Kenobi" },
      { label: "Outcome", value: "Death of Anakin" },
    ],
    bg: "radial-gradient(ellipse at 50% 80%, #7a1c0a 0%, #480c05 32%, #200504 62%, #0c0202 100%)",
    starOpacity: 0,
    accent: "#ff7f5c",
    accentRgb: "255,127,92",
    cardBg: "rgba(255,127,92,0.09)",
    cardBorder: "rgba(255,127,92,0.28)",
    layout: "center",
  },
  {
    id: "vader",
    num: "VII",
    year: "19 BBY – 4 ABY",
    title: "Lord Vader",
    subtitle: "The suit breathes for him. He cannot breathe for himself.",
    narrative:
      "For twenty-three years, every breath is a reminder of what he lost. He crushed the galaxy in a black fist and called it order. Deep in that black armor, in the small hours between campaigns, Anakin Skywalker waited — silent, patient, extinguished. Almost.",
    quote: "I find your lack of faith... disturbing.",
    stats: [
      { label: "Title", value: "Dark Lord of the Sith" },
      { label: "Years Active", value: "23" },
      { label: "Apprentice to", value: "Palpatine" },
      { label: "Anakin", value: "Still There" },
    ],
    bg: "radial-gradient(ellipse at 30% 60%, #16161e 0%, #0c0c14 42%, #06060a 72%, #020203 100%)",
    starOpacity: 0.1,
    accent: "#8a8985",
    accentRgb: "138,137,133",
    cardBg: "rgba(138,137,133,0.08)",
    cardBorder: "rgba(138,137,133,0.18)",
    layout: "left",
  },
  {
    id: "redemption",
    num: "VIII",
    year: "4 ABY",
    title: "There Is Good In Him",
    subtitle: "I have to save you.",
    narrative:
      "Luke saw what no one else dared to see — that the darkness was never the whole story. A son's love did what a galaxy's hatred could not. In the end, Anakin Skywalker returned. Not for long. Just long enough. The Force was balanced. The chosen one fulfilled his destiny at last.",
    quote: "Tell your sister... you were right.",
    stats: [
      { label: "Act", value: "Saved Luke" },
      { label: "Cost", value: "His Life" },
      { label: "Balance", value: "Restored" },
      { label: "Prophecy", value: "Fulfilled" },
    ],
    bg: "radial-gradient(ellipse at 50% 35%, #0f2535 0%, #071828 42%, #040c18 72%, #020408 100%)",
    starOpacity: 0.6,
    accent: "#51afba",
    accentRgb: "81,175,186",
    cardBg: "rgba(81,175,186,0.10)",
    cardBorder: "rgba(81,175,186,0.28)",
    layout: "right",
  },
];

// ─── Stars ────────────────────────────────────────────────────────────────────
function Stars({ opacity }: { opacity: number }) {
  if (opacity === 0) return null;
  const positions = [
    [10, 15], [23, 8], [37, 22], [52, 5], [68, 18], [84, 12], [92, 30],
    [5, 45], [18, 60], [31, 38], [45, 52], [58, 42], [72, 55], [88, 48],
    [15, 75], [28, 85], [42, 70], [56, 80], [70, 72], [82, 88], [95, 65],
    [8, 35], [63, 28], [77, 40], [50, 68], [35, 90], [90, 78], [20, 50],
    [46, 15], [74, 5], [12, 90], [85, 62], [38, 55], [60, 95], [25, 30],
  ];
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ opacity }}>
      {positions.map(([x, y], i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${x}%`, top: `${y}%`,
            width: i % 5 === 0 ? "2px" : "1px",
            height: i % 5 === 0 ? "2px" : "1px",
            opacity: 0.3 + (i % 4) * 0.2,
          }}
        />
      ))}
    </div>
  );
}

// ─── Stat pill ────────────────────────────────────────────────────────────────
function StatPill({ label, value, accent, accentRgb }: {
  label: string; value: string; accent: string; accentRgb: string;
}) {
  return (
    <div
      className="flex flex-col gap-0.5 px-4 py-3 rounded-2xl"
      style={{
        background: `rgba(${accentRgb}, 0.08)`,
        border: `1px solid rgba(${accentRgb}, 0.20)`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <span className="mona-semi uppercase tracking-widest" style={{ fontSize: "9px", color: accent }}>
        {label}
      </span>
      <span className="mona-semi-md text-sm leading-tight" style={{ color: "var(--meddle-text-primary)" }}>
        {value}
      </span>
    </div>
  );
}

// ─── Chapter section ──────────────────────────────────────────────────────────
function ChapterSection({ chapter }: { chapter: (typeof chapters)[0] }) {
  return (
    <section
      data-chapter
      className="relative flex-shrink-0 w-screen overflow-hidden"
      style={{ background: chapter.bg, scrollSnapAlign: "start", height: "100dvh" }}
    >
      <Stars opacity={chapter.starOpacity} />

      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "600px", height: "600px", borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(${chapter.accentRgb}, 0.12) 0%, transparent 70%)`,
          top: "50%", left: "50%", transform: "translate(-50%, -50%)",
          filter: "blur(40px)",
        }}
      />

      {/* Decorative chapter number */}
      <div
        className="absolute select-none pointer-events-none"
        style={{
          fontFamily: "var(--font-mona-sans)",
          fontVariationSettings: '"wdth" 112.5, "wght" 700',
          fontSize: "clamp(120px, 22vw, 360px)",
          lineHeight: 0.85,
          color: `rgba(${chapter.accentRgb}, 0.05)`,
          right: chapter.layout === "left" ? "-0.05em" : "auto",
          left: chapter.layout === "right" ? "-0.05em" : "auto",
          bottom: "-0.1em",
          letterSpacing: "-0.04em",
          userSelect: "none",
          ...(chapter.layout === "center" && { left: "50%", transform: "translateX(-50%)" }),
        }}
      >
        {chapter.num}
      </div>

      {/* ─── MOBILE: single-column vertical layout ─── */}
      <div className="md:hidden flex flex-col h-full">
        {/* Meta bar */}
        <div className="flex items-center justify-between px-5 pt-7 pb-2 flex-shrink-0">
          <div className="flex items-center gap-2">
            <span
              className="mona-semi uppercase tracking-widest text-[10px]"
              style={{ color: `rgba(${chapter.accentRgb}, 0.7)` }}
            >
              Ch. {chapter.num}
            </span>
            <span className="w-6 h-px" style={{ background: `rgba(${chapter.accentRgb}, 0.3)` }} />
            <span
              className="mona-semi uppercase tracking-widest text-[10px]"
              style={{ color: "var(--meddle-text-tertiary)" }}
            >
              {chapter.year}
            </span>
          </div>
          <span
            className="mona-semi text-[9px] uppercase tracking-widest"
            style={{ color: "var(--meddle-text-tertiary)" }}
          >
            Anakin Skywalker
          </span>
        </div>

        {/* Content — fills remaining height, scrolls if needed */}
        <div className="flex-1 overflow-y-auto px-4 pb-24 flex flex-col gap-3">
          {/* Quote */}
          <div
            className="px-5 py-4 rounded-2xl"
            style={{
              background: `rgba(${chapter.accentRgb}, 0.05)`,
              border: `1px solid rgba(${chapter.accentRgb}, 0.12)`,
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            <span
              className="italic leading-relaxed block text-center"
              style={{
                fontFamily: "var(--font-source-serif)",
                fontSize: "clamp(15px, 4vw, 18px)",
                color: "var(--meddle-text-primary)",
                fontWeight: 300,
              }}
            >
              &ldquo;{chapter.quote}&rdquo;
            </span>
          </div>

          {/* Hero card */}
          <div
            className="rounded-[22px] p-5 flex flex-col gap-3"
            style={{
              background: chapter.cardBg,
              border: `1px solid ${chapter.cardBorder}`,
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              boxShadow: `0 8px 48px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(${chapter.accentRgb}, 0.1) inset`,
            }}
          >
            <div
              className="flex items-center gap-2 pb-3"
              style={{ borderBottom: `1px solid rgba(${chapter.accentRgb}, 0.15)` }}
            >
              <div className="w-2 h-2 rounded-full" style={{ background: chapter.accent }} />
              <span className="mona-semi uppercase tracking-widest text-[9px]" style={{ color: chapter.accent }}>
                {chapter.year}
              </span>
            </div>
            <h2
              className="mona-display leading-tight"
              style={{ fontSize: "clamp(22px, 6vw, 30px)", color: "var(--meddle-text-primary)", letterSpacing: "-0.02em" }}
            >
              {chapter.title}
            </h2>
            <p
              className="leading-relaxed"
              style={{
                fontFamily: "var(--font-source-serif)",
                fontSize: "clamp(13px, 3.5vw, 15px)",
                color: "var(--meddle-text-secondary)",
                fontWeight: 300,
              }}
            >
              {chapter.narrative}
            </p>
            <p className="mona-semi text-xs italic" style={{ color: `rgba(${chapter.accentRgb}, 0.7)` }}>
              {chapter.subtitle}
            </p>
          </div>

          {/* Stats 2×2 grid */}
          <div className="grid grid-cols-2 gap-2">
            {chapter.stats.map((s) => (
              <StatPill key={s.label} label={s.label} value={s.value} accent={chapter.accent} accentRgb={chapter.accentRgb} />
            ))}
          </div>
        </div>
      </div>

      {/* ─── DESKTOP: absolute-positioned layout ─── */}
      <div className="hidden md:block">
        {/* Top meta bar */}
        <div className="absolute top-8 left-10 right-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="mona-semi uppercase tracking-widest text-[10px]" style={{ color: `rgba(${chapter.accentRgb}, 0.7)` }}>
              Chapter {chapter.num}
            </span>
            <span className="w-8 h-px" style={{ background: `rgba(${chapter.accentRgb}, 0.3)` }} />
            <span className="mona-semi uppercase tracking-widest text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>
              {chapter.year}
            </span>
          </div>
          <span className="mona-semi text-[10px] uppercase tracking-widest" style={{ color: "var(--meddle-text-tertiary)" }}>
            The Story of Anakin Skywalker
          </span>
        </div>

        {/* Quote */}
        <div className="absolute left-1/2 -translate-x-1/2" style={{ top: "clamp(80px, 15vh, 140px)", width: "min(700px, 80vw)" }}>
          <div
            className="px-8 py-6 rounded-3xl text-center"
            style={{
              background: `rgba(${chapter.accentRgb}, 0.05)`,
              border: `1px solid rgba(${chapter.accentRgb}, 0.12)`,
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            <span
              className="italic leading-relaxed block"
              style={{
                fontFamily: "var(--font-source-serif)",
                fontSize: "clamp(16px, 2.2vw, 22px)",
                color: "var(--meddle-text-primary)",
                fontWeight: 300,
              }}
            >
              &ldquo;{chapter.quote}&rdquo;
            </span>
          </div>
        </div>

        {/* Bottom content — 3 columns */}
        <div className="absolute bottom-0 left-0 right-0" style={{ height: "55vh" }}>
          <div className="h-full px-10 pb-10 flex gap-5 items-end">
            {/* Hero card */}
            <div
              className="flex-1 max-w-xl rounded-[28px] p-7 flex flex-col gap-4"
              style={{
                background: chapter.cardBg,
                border: `1px solid ${chapter.cardBorder}`,
                backdropFilter: "blur(28px)",
                WebkitBackdropFilter: "blur(28px)",
                boxShadow: `0 8px 48px rgba(0,0,0,0.4), 0 0 0 0.5px rgba(${chapter.accentRgb}, 0.1) inset`,
              }}
            >
              <div className="flex items-center gap-2 pb-3" style={{ borderBottom: `1px solid rgba(${chapter.accentRgb}, 0.15)` }}>
                <div className="w-2 h-2 rounded-full" style={{ background: chapter.accent }} />
                <span className="mona-semi uppercase tracking-widest text-[9px]" style={{ color: chapter.accent }}>{chapter.year}</span>
              </div>
              <h2 className="mona-display leading-tight" style={{ fontSize: "clamp(22px, 3vw, 34px)", color: "var(--meddle-text-primary)", letterSpacing: "-0.02em" }}>
                {chapter.title}
              </h2>
              <p className="leading-relaxed" style={{ fontFamily: "var(--font-source-serif)", fontSize: "clamp(13px, 1.4vw, 15px)", color: "var(--meddle-text-secondary)", fontWeight: 300 }}>
                {chapter.narrative}
              </p>
              <p className="mona-semi text-xs italic" style={{ color: `rgba(${chapter.accentRgb}, 0.7)` }}>{chapter.subtitle}</p>
            </div>

            {/* Stats column */}
            <div className="flex flex-col gap-2.5 w-52 flex-shrink-0">
              <p className="mona-semi uppercase tracking-widest text-[9px] mb-1" style={{ color: "var(--meddle-text-tertiary)" }}>Data</p>
              {chapter.stats.map((s) => (
                <StatPill key={s.label} label={s.label} value={s.value} accent={chapter.accent} accentRgb={chapter.accentRgb} />
              ))}
              <div className="mt-1 px-4 py-3 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)" }}>
                <span className="mona-semi uppercase tracking-widest text-[9px]" style={{ color: "var(--meddle-text-tertiary)" }}>Heavy blur overlay</span>
                <div className="mt-1 h-1 rounded-full overflow-hidden" style={{ background: `rgba(${chapter.accentRgb}, 0.15)` }}>
                  <div className="h-full rounded-full" style={{ width: "80%", background: chapter.accent }} />
                </div>
              </div>
            </div>

            {/* Layers panel */}
            <div className="flex flex-col gap-2.5 w-44 flex-shrink-0 self-stretch justify-end">
              <p className="mona-semi uppercase tracking-widest text-[9px]" style={{ color: "var(--meddle-text-tertiary)" }}>Layers</p>
              <div className="flex-1 rounded-2xl p-4 flex flex-col gap-2" style={{ background: `rgba(${chapter.accentRgb}, 0.04)`, border: `1px solid rgba(${chapter.accentRgb}, 0.10)`, backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}>
                <div className="rounded-xl p-3" style={{ background: `rgba(${chapter.accentRgb}, 0.08)`, border: `1px solid rgba(${chapter.accentRgb}, 0.15)`, backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)" }}>
                  <div className="rounded-lg p-2" style={{ background: `rgba(${chapter.accentRgb}, 0.14)`, border: `1px solid rgba(${chapter.accentRgb}, 0.22)` }}>
                    <span className="mona-semi-md text-[11px]" style={{ color: chapter.accent }}>3× depth</span>
                  </div>
                  <p className="mona-semi text-[10px] mt-2" style={{ color: "var(--meddle-text-tertiary)" }}>16px blur</p>
                </div>
                <p className="mona-semi text-[10px]" style={{ color: "var(--meddle-text-tertiary)" }}>8px blur</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `rgba(${chapter.accentRgb}, 0.2)` }} />
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AnakinPage() {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  // IntersectionObserver — works for both vertical (mobile) and horizontal (desktop)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const sections = Array.from(el.querySelectorAll("[data-chapter]")) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio >= 0.5) {
            const idx = sections.indexOf(e.target as HTMLElement);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { root: el, threshold: 0.5 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (i: number) => {
    const el = containerRef.current;
    if (!el) return;
    const mobile = window.innerWidth < 768;
    el.scrollTo({
      [mobile ? "top" : "left"]: i * (mobile ? window.innerHeight : window.innerWidth),
      behavior: "smooth",
    });
  };

  const current = chapters[active];

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background: "#020202" }}>

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 z-50 h-[2px]" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div
          className="h-full transition-all duration-500"
          style={{ width: `${((active + 1) / chapters.length) * 100}%`, background: current.accent, boxShadow: `0 0 12px ${current.accent}` }}
        />
      </div>

      {/* Nav dots — right edge, desktop only */}
      <nav className="absolute right-3 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-2.5">
        {chapters.map((ch, i) => (
          <button key={ch.id} onClick={() => scrollTo(i)} title={ch.title} className="relative flex items-center justify-end gap-2 group">
            <span
              className="mona-semi text-[9px] uppercase tracking-widest transition-all duration-200 opacity-0 group-hover:opacity-100 pr-1"
              style={{ color: i === active ? ch.accent : "var(--meddle-text-tertiary)" }}
            >
              {ch.num}
            </span>
            <div
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? "20px" : "6px", height: "6px",
                background: i === active ? current.accent : "rgba(255,255,255,0.2)",
                boxShadow: i === active ? `0 0 8px ${current.accent}` : "none",
              }}
            />
          </button>
        ))}
      </nav>

      {/* Prev / counter / Next */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3">
        <button
          onClick={() => scrollTo(Math.max(0, active - 1))}
          disabled={active === 0}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 disabled:opacity-20 min-h-[44px]"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", color: "var(--meddle-text-tertiary)" }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M8 2L4 6L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="mona-semi text-[10px] uppercase tracking-widest">Prev</span>
        </button>
        <div
          className="px-4 py-2 rounded-xl min-h-[44px] flex items-center"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)" }}
        >
          <span className="mona-semi text-[10px] uppercase tracking-widest" style={{ color: "var(--meddle-text-tertiary)" }}>
            {active + 1} / {chapters.length}
          </span>
        </div>
        <button
          onClick={() => scrollTo(Math.min(chapters.length - 1, active + 1))}
          disabled={active === chapters.length - 1}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all duration-200 disabled:opacity-20 min-h-[44px]"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.10)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", color: "var(--meddle-text-tertiary)" }}
        >
          <span className="mona-semi text-[10px] uppercase tracking-widest">Next</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M4 2L8 6L4 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Scroll container — vertical on mobile, horizontal on desktop */}
      <div ref={containerRef} className="anakin-scroll-container">
        {chapters.map((ch) => (
          <ChapterSection key={ch.id} chapter={ch} />
        ))}
      </div>

      <style>{`
        div::-webkit-scrollbar { display: none; }

        .anakin-scroll-container {
          display: flex;
          flex-direction: column;
          width: 100vw;
          height: 100dvh;
          overflow-x: hidden;
          overflow-y: scroll;
          scroll-snap-type: y mandatory;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        @media (min-width: 768px) {
          .anakin-scroll-container {
            flex-direction: row;
            overflow-x: scroll;
            overflow-y: hidden;
            scroll-snap-type: x mandatory;
          }
        }
      `}</style>
    </div>
  );
}
