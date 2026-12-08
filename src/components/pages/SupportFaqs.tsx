"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import FaqList from "@/components/pages/FaqList";
import SegmentedControl from "@/components/ui/SegmentedControl";
import { contactHref, type Faq } from "@/data/pages";

/** Preferred order of the topic tabs; any other CMS category follows, in the order it first appears */
const ORDER = ["firmware", "setup", "compatibility", "warranty"];

const words = (s: string) => s.toLowerCase().split(/\s+/).filter(Boolean);

/**
 * Support page FAQ block (Figma "Frame 167"): live search, topic filter and accordion.
 * FAQs come from the CMS (via props); a FAQ's CMS category (e.g. "Firmware") is its topic tab.
 */
export default function SupportFaqs({ faqs }: { faqs: Faq[] }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");

  // API: dynamic data – one tab per CMS category that has FAQs
  const topics = useMemo(() => {
    const found = [...new Set(faqs.map((f) => f.topic).filter((t): t is string => !!t))];
    found.sort((a, b) => (ORDER.indexOf(a) + 1 || 99) - (ORDER.indexOf(b) + 1 || 99));
    return [{ value: "all", label: "All" }, ...found.map((t) => ({ value: t, label: t.charAt(0).toUpperCase() + t.slice(1) }))];
  }, [faqs]);

  // Filters as you type: every word must appear in the question or the answer
  const terms = words(query);
  const results = faqs.filter(
    (f) => (topic === "all" || f.topic === topic) && terms.every((w) => `${f.q} ${f.a.join(" ")}`.toLowerCase().includes(w)),
  );
  const filtered = topic !== "all" || terms.length > 0;
  const topicLabel = topics.find((t) => t.value === topic)?.label;

  return (
    <section className="bg-white">
      <div className="page-frame flex flex-col items-center px-6 py-12 lg:px-0 lg:pt-20 lg:pb-16">
        <h2 className="font-lexend-giga text-[32px] leading-[1.2] font-bold tracking-[-2.56px] text-dragon/80 lg:text-[40px] lg:tracking-[-3.2px]">
          FAQs
        </h2>
        <p className="mt-2 text-center font-lexend-exa text-[18px] leading-[1.3] font-semibold text-ink lg:mt-3 lg:text-[22px]">
          Frequently asked questions
        </p>
        <p className="mt-4 w-full text-center font-lexend-deca text-[16px] leading-[1.5] font-light tracking-[0.48px] text-ink/60 lg:mt-5 lg:w-[720px] lg:text-[20px] lg:tracking-[0.6px]">
          Find answers to common questions about Redragon products, software, setup and more.
        </p>

        <form
          role="search"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            // Results already update as you type; this just closes the phone keyboard
            (document.activeElement as HTMLElement | null)?.blur();
          }}
          className="mt-8 flex w-full flex-col gap-3 sm:flex-row lg:mt-10 lg:w-[720px] lg:gap-6"
        >
          <label className="flex h-[50px] min-w-0 items-center gap-3 rounded-[4px] border border-ink px-4 sm:flex-1 lg:h-[54px] lg:px-5">
            <span className="sr-only">Search the FAQs</span>
            <Image src="/icons/pages/search.svg" alt="" width={20} height={20} className="shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search FAQs, e.g. driver or warranty"
              autoComplete="off"
              className="w-full bg-transparent font-lexend-deca text-[16px] leading-none font-light text-ink outline-none placeholder:text-ink/60 lg:text-[18px]"
            />
          </label>
          <button
            type="submit"
            className="h-[50px] w-full shrink-0 cursor-pointer rounded-[4px] bg-crimson font-lexend-deca text-[16px] font-semibold tracking-[1px] text-white uppercase transition-colors hover:bg-[#bc1018] sm:w-[147px] lg:h-[54px] lg:text-[18px]"
          >
            Search
          </button>
        </form>

        {topics.length > 1 && (
          <div className="mt-5 w-full overflow-x-auto lg:mt-6 lg:w-[720px] lg:overflow-visible">
            <SegmentedControl
              pill
              label="FAQ topic"
              options={topics}
              value={topic}
              onChange={setTopic}
              className={topics.length > 3 ? "w-[600px] sm:w-full" : "w-full"}
            />
          </div>
        )}

        {/* Live count while searching or filtering, announced to screen readers */}
        <p aria-live="polite" className="mt-5 min-h-5 font-lexend-deca text-[14px] leading-5 text-ink/70">
          {filtered &&
            `${results.length} ${results.length === 1 ? "answer" : "answers"}${terms.length ? ` for “${query.trim()}”` : ""}${
              topic !== "all" ? ` in ${topicLabel}` : ""
            }`}
        </p>

        <div className="mt-4 w-full lg:w-[720px]">
          {results.length > 0 ? (
            // Remount on filter change so the open item always belongs to the current list
            <FaqList key={`${topic}|${terms.join(" ")}`} faqs={results} defaultOpen={filtered ? 0 : 1} />
          ) : (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <p className="font-lexend-deca text-[16px] leading-6 text-ink/70">No answers match your search.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setTopic("all");
                }}
                className="cursor-pointer font-lexend-deca text-[15px] font-medium text-crimson underline"
              >
                Show all FAQs
              </button>
            </div>
          )}
        </div>

        <p className="mt-10 font-lexend-deca text-[16px] leading-6 text-ink">
          Still need help?{" "}
          <Link href={contactHref("Product support")} className="font-medium text-crimson underline">
            Contact us
          </Link>
        </p>
      </div>
    </section>
  );
}
