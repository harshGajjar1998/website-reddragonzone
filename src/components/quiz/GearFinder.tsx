"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { compareGroup, compareGroupLabel, productHref } from "@/data/gaming";
import { QUIZ, recommendGear, type Answers } from "@/data/gearQuiz";
import { useCatalogue } from "@/lib/catalogue";
import { addToCompare, clearCompare, setCompareReturn } from "@/lib/compare";

const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M1 6h16M12 1l5 5-5 5" />
    </svg>
  );
}

function CircleArrow() {
  return (
    <svg viewBox="0 0 56 56" fill="none" stroke="#e60012" strokeWidth="2" aria-hidden className="size-14 shrink-0 transition-transform group-hover:-rotate-45">
      <circle cx="28" cy="28" r="21" />
      <path d="M21 28h14M29 22l6 6-6 6" />
    </svg>
  );
}

function Tick({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`flex size-[18px] shrink-0 items-center justify-center rounded-[3px] border ${on ? "border-[#e60012] bg-[#e60012]" : "border-[#6b6a70]"}`}>
      {on && (
        <svg viewBox="0 0 12 10" fill="none" stroke="white" strokeWidth="1.8" className="w-2.5">
          <path d="M1 5l3.5 3.5L11 1" />
        </svg>
      )}
    </span>
  );
}

/**
 * Find Your Gear: usage → category → up to 2 features → gear level, then 2–3 products from the rules in
 * data/gearQuiz.ts. Layout from Figma "PERFECT GEAR QUIZ" (3332:2269): an 800px dark question panel beside a
 * 640px art panel (1440×720 below the header); phones and tablets put the art above. Questions with more than
 * 3 answers use a 2-column grid of shorter rows (approved by the owner, 21 Dec 2026). Results: dark band, then
 * 2–3 product cards of 416×432 with "View Product", and Compare These.
 */
export default function GearFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [done, setDone] = useState(false);
  const { catalogue, loaded } = useCatalogue();
  const router = useRouter();
  const top = useRef<HTMLDivElement>(null);

  const q = QUIZ[step];
  const options = q.answers(answers);
  const picked: string[] = q.pick ? (answers.features ?? []) : answers[q.id] ? [answers[q.id] as string] : [];
  const full = !!q.pick && picked.length >= q.pick;
  const grid = options.length > 3;

  const go = (next: number) => {
    if (next >= QUIZ.length) setDone(true);
    else setStep(next);
    top.current?.scrollIntoView({ block: "start" });
  };
  const restart = () => {
    setAnswers({});
    setStep(0);
    setDone(false);
    top.current?.scrollIntoView({ block: "start" });
  };

  const choose = (id: string) =>
    setAnswers((x) => {
      if (q.id === "features") {
        const now = x.features ?? [];
        const features = id === "none" ? ["none"] : now.includes(id) ? now.filter((f) => f !== id) : [...now.filter((f) => f !== "none"), id].slice(0, q.pick);
        return { ...x, features };
      }
      // A new usage can hide a category (no gamepads for work); a new category has other features
      if (q.id === "use") {
        const next = { ...x, use: id };
        return QUIZ[1].answers(next).some((c) => c.id === x.category) ? next : { ...next, category: undefined, features: undefined };
      }
      if (q.id === "category") return x.category === id ? x : { ...x, category: id, features: undefined };
      return { ...x, [q.id]: id };
    });

  if (done) {
    const { matches, closest } = loaded ? recommendGear(catalogue, answers) : { matches: [], closest: false };
    const compare = () => {
      clearCompare();
      for (const { product } of matches) addToCompare(productHref(product), compareGroup(product), compareGroupLabel(product));
      setCompareReturn("/find-your-gear/");
      router.push("/compare/");
    };
    return (
      <div ref={top} className="scroll-mt-28 bg-white">
        <section className="bg-[#161619] px-4 py-12 text-center lg:flex lg:h-64 lg:flex-col lg:items-center lg:justify-center lg:py-0">
          <h1 className="font-lexend-giga text-[28px] font-bold leading-none tracking-[-0.2em] text-[rgba(230,0,18,0.8)] lg:text-[40px]">
            YOUR GEAR. FOUND.
          </h1>
          <p className="mx-auto mt-3 max-w-[845px] font-lexend-exa text-[16px] font-semibold leading-[1.3] text-white lg:mt-2 lg:text-[22px] lg:leading-[1.2]">
            {closest ? "No model ticks every box, so here are the closest matches." : "A shortlist based on your answers. Explore the models below."}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={restart}
              className="h-12 cursor-pointer rounded-[4px] bg-[#e01a22] px-8 font-lexend-deca text-[14px] font-bold text-white transition-colors hover:bg-[#c3151c]"
            >
              Start Again
            </button>
            {matches.length >= 2 && (
              <button
                type="button"
                onClick={compare}
                className="h-12 cursor-pointer rounded-[4px] border border-white/40 px-8 font-lexend-deca text-[14px] font-bold text-white transition-colors hover:border-white"
              >
                Compare These
              </button>
            )}
          </div>
        </section>

        <section aria-live="polite" className="page-frame px-4 pt-10 pb-16 md:px-8 lg:px-20 lg:pt-[119px] lg:pb-[120px]">
          {!loaded ? (
            <p className="py-20 text-center font-lexend-deca text-[16px] text-ink/60">Finding your gear…</p>
          ) : matches.length === 0 ? (
            <div className="py-16 text-center">
              <h2 className="font-lexend text-[22px] font-medium text-ink">No match yet</h2>
              <p className="mx-auto mt-3 max-w-[480px] font-lexend-deca text-[16px] leading-[1.5] text-ink/70">
                We couldn’t find a model for these answers. Try different answers, or browse the full range.
              </p>
              <div className="mt-6 flex justify-center gap-4 font-lexend-deca text-[14px] font-medium">
                <Link href="/gaming/" className="text-[#e60012] underline underline-offset-4">Gaming range</Link>
                <Link href="/office/" className="text-[#e60012] underline underline-offset-4">Office range</Link>
              </div>
            </div>
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:flex lg:justify-center">
              {matches.map(({ product, categoryLabel, why }, i) => (
                <li key={`${product.range}-${product.slug}`} className="lg:w-[416px]">
                  <Link
                    href={productHref(product)}
                    className="group relative flex h-[432px] flex-col rounded-[2px] border-[1.2px] border-white bg-[#f6f6f6] p-6 transition-shadow hover:shadow-card-hover"
                  >
                    <span className="flex items-start justify-between gap-4">
                      <span className="min-w-0">
                        {i === 0 && <span className="mb-2 block font-jetbrains text-[11px] font-medium leading-none text-[#e60012]">BEST MATCH</span>}
                        <span className="line-clamp-2 font-lexend text-[20px] font-medium leading-[1.2] tracking-[-0.05em] text-ink">{product.name}</span>
                      </span>
                      {categoryLabel && <span className="shrink-0 pt-1 font-lexend text-[12px] leading-[1.2] text-ink">{categoryLabel}</span>}
                    </span>
                    {/* Image slot: the photo is fitted inside, never past the card's padding */}
                    <span className="relative mt-4 min-h-0 flex-1">
                      <Image src={product.image.src} alt={product.image.alt ?? product.name} fill sizes="(max-width: 640px) 90vw, 368px" className="object-contain" />
                    </span>
                    <span className="mt-4 block">
                      <span className="block font-jetbrains text-[11px] font-medium leading-none text-[#e60012]">WHY THIS SUITS YOU</span>
                      <span className="mt-1.5 line-clamp-2 block font-lexend text-[12px] font-light leading-[1.2] tracking-[0.06em] text-ink/75">{why}</span>
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-4 border-t border-ink/10 pt-3">
                      <span className="font-lexend-deca text-[14px] font-bold text-ink">View Product</span>
                      <CircleArrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    );
  }

  const row = (selected: boolean, disabled: boolean) =>
    `group relative flex w-full items-center justify-between border border-[#444348] px-5 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e60012] lg:px-8 lg:py-0 ${
      grid ? "lg:h-[76px] lg:px-6" : "lg:h-[92px]"
    } ${selected ? "bg-white/5" : ""} ${disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer hover:bg-white/5"}`;

  return (
    <div ref={top} className="scroll-mt-28 bg-[#161619] lg:bg-[#f4f2ed]">
      <div className="page-frame flex flex-col-reverse lg:h-[720px] lg:flex-row">
        {/* Question */}
        <section aria-labelledby="quiz-question" className="flex flex-col bg-[#161619] px-4 pt-8 pb-10 md:px-10 lg:w-[800px] lg:shrink-0 lg:px-20 lg:pt-12 lg:pb-0">
          <p className="font-lexend-giga text-[28px] font-bold leading-[1.2] tracking-[-0.2em] text-[rgba(230,0,18,0.8)] lg:text-[40px]">Find Gear</p>
          <h1 id="quiz-question" className="mt-4 font-audiowide text-[32px] leading-[1.2] text-white lg:mt-6 lg:text-[48px]">
            {q.title[0]}
            <br />
            {q.title[1]}
          </h1>
          {q.pick && <p className="mt-3 font-lexend-deca text-[13px] text-[#a6a5aa]">Pick up to {q.pick}.</p>}

          <fieldset className={`${q.pick ? "mt-5 lg:mt-6" : "mt-8 lg:mt-10"} lg:w-[640px]`}>
            <legend className="sr-only">{`${q.title[0]} ${q.title[1]}`}</legend>
            <div
              role={q.pick ? "group" : "radiogroup"}
              aria-labelledby="quiz-question"
              className={grid ? "grid gap-2 sm:grid-cols-2" : "flex flex-col"}
            >
              {options.map((a, i) => {
                const selected = picked.includes(a.id);
                const disabled = full && !selected && a.id !== "none";
                return (
                  <button
                    key={a.id}
                    type="button"
                    role={q.pick ? "checkbox" : "radio"}
                    aria-checked={selected}
                    aria-disabled={disabled || undefined}
                    onClick={() => !disabled && choose(a.id)}
                    onDoubleClick={() => !q.pick && go(step + 1)}
                    className={`${row(selected, disabled)} ${!grid && i > 0 ? "-mt-px" : ""}`}
                  >
                    {selected && <span aria-hidden className="absolute inset-y-0 left-0 w-1.5 rounded-[1px] bg-[#e60012]" />}
                    <span className={`flex items-start ${grid ? "gap-4" : "gap-6"}`}>
                      <span className="font-jetbrains text-[14px] font-medium leading-[25px] text-[#a6a5aa]">{pad(i + 1)}</span>
                      <span>
                        <span className={`block font-lexend-exa font-medium leading-[25px] text-white ${grid ? "text-[15px] lg:text-[16px]" : "text-[17px] lg:text-[20px]"}`}>{a.label}</span>
                        <span className={`block font-lexend-deca text-[12px] leading-none text-[#a6a5aa] ${grid ? "mt-1.5" : "mt-2 lg:mt-3"}`}>{a.hint}</span>
                      </span>
                    </span>
                    {q.pick ? (
                      <Tick on={selected} />
                    ) : (
                      <Arrow className={`h-3.5 w-[17px] shrink-0 transition-[color,translate] group-hover:translate-x-1 ${selected ? "text-[#e60012]" : "text-[#b7b7bc]"}`} />
                    )}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className={`flex items-center justify-between lg:w-[640px] ${grid ? "mt-6 lg:mt-6" : "mt-8 lg:mt-10"}`}>
            {step > 0 ? (
              <button type="button" onClick={() => go(step - 1)} className="flex h-10 cursor-pointer items-center gap-3 px-2 font-lexend-deca text-[14px] font-medium text-white/50 transition-colors hover:text-white">
                <Arrow className="h-3 w-[18px] rotate-180 text-[#e60012]" />
                Back
              </button>
            ) : (
              <span />
            )}
            <button
              type="button"
              disabled={!picked.length}
              onClick={() => go(step + 1)}
              className="flex h-10 cursor-pointer items-center gap-3 rounded-[8px] border border-[#e60012] pr-2 pl-3 font-lexend-deca text-[14px] font-medium text-white transition-colors hover:bg-[#e60012] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
            >
              {step === QUIZ.length - 1 ? "SEE MY GEAR" : "CONTINUE"}
              <Arrow className="h-3 w-[18px]" />
            </button>
          </div>

          <div className="mt-10 flex items-center justify-between gap-6 lg:mt-auto lg:mb-[46px] lg:w-[640px]">
            <p className="font-jetbrains text-[11px] font-medium text-[#a6a5aa]">
              YOUR SIGNAL&nbsp; / &nbsp;{pad(step + 1)} OF {pad(QUIZ.length)}
            </p>
            <div className="flex gap-2 lg:gap-4" aria-hidden>
              {QUIZ.map((_, i) => (
                <span key={i} className={`h-1 w-8 rounded-full lg:w-14 ${i <= step ? "bg-[#e60012]" : "bg-[#444348]"}`} />
              ))}
            </div>
          </div>
        </section>

        {/* Art: oversized step number, radar rings and the step's artwork */}
        <div aria-hidden className="relative h-[260px] overflow-hidden bg-[#f4f2ed] sm:h-[360px] lg:h-full lg:w-[640px] lg:shrink-0">
          <span className="absolute -top-2 left-4 font-audiowide text-[120px] leading-[1.2] text-[#e4e1db] lg:top-[-11px] lg:left-7 lg:text-[206px]">{pad(step + 1)}</span>
          <div className="absolute top-1/2 left-1/2 aspect-square h-[88%] -translate-x-1/2 -translate-y-1/2 lg:top-[153px] lg:left-[70px] lg:h-[500px] lg:translate-x-0 lg:translate-y-0">
            <svg viewBox="0 0 500 500" fill="none" stroke="#b8b6b1" className="size-full">
              <circle cx="250" cy="250" r="249.5" />
              <circle cx="250" cy="250" r="218" />
              <circle cx="250" cy="250" r="177" />
              <circle cx="250" cy="250" r="118" />
              <path d="M250 0v500M0 250h500" strokeDasharray="4 6" />
            </svg>
          </div>
          <div key={q.image.src} className="absolute inset-6 animate-[fade-in_300ms_ease-out] lg:inset-[72px]" style={{ opacity: q.image.opacity }}>
            <Image src={q.image.src} alt="" fill sizes="(max-width: 1024px) 90vw, 500px" className="object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
}
