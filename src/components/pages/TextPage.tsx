"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { TextPage as TextPageData, TextSections } from "@/lib/cms";

const bodyText = "font-merriweather text-[16px] font-bold leading-[1.5]";

type Lang = "en" | "zh";

/**
 * CMS text page (Privacy Policy, Careers, …) in the blog article's text style, without photo or author.
 * With a Chinese version (owner, 29 Dec 2026) it shows an English | 简体中文 switch; English is the default,
 * `?lang=zh` opens the Chinese. Both versions are in the page's HTML, so search engines see both.
 */
export default function TextPage({ page }: { page: TextPageData }) {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    if (page.zh && new URLSearchParams(window.location.search).get("lang") === "zh") setLang("zh");
  }, [page.zh]);

  const choose = (l: Lang) => {
    setLang(l);
    const url = new URL(window.location.href);
    if (l === "zh") url.searchParams.set("lang", "zh");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  };

  const switcher = page.zh && (
    <div role="group" aria-label="Language / 语言" className="flex w-fit rounded-full border border-black/15 p-1">
      {([["en", "English", "en"], ["zh", "简体中文", "zh-Hans"]] as const).map(([l, label, hl]) => (
        <button
          key={l}
          type="button"
          lang={hl}
          aria-pressed={lang === l}
          onClick={() => choose(l)}
          className={`min-h-[36px] rounded-full px-4 font-lexend-deca text-[14px] leading-none transition-colors ${
            lang === l ? "bg-black text-white" : "text-black/60 hover:text-black"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden py-12 lg:py-24">
        <Image
          src="/images/pages/blog/detail-grid.png"
          alt=""
          width={2160}
          height={1326}
          className="pointer-events-none absolute left-1/2 top-0 h-[884px] w-[1440px] max-w-none -translate-x-1/2"
        />

        <div className="relative mx-auto flex w-full flex-col gap-6 px-4 lg:w-[688px] lg:px-0">
          {switcher}
          <Version lang="en" hidden={lang !== "en"} title={page.title} intro={page.intro} updated={page.updated && `Last updated ${page.updated}`} sections={page.sections} />
          {page.zh && (
            <Version lang="zh-Hans" hidden={lang !== "zh"} title={page.zh.title} intro={page.zh.intro} updated={page.zh.updated && `最后更新日期：${page.zh.updated}`} sections={page.zh.sections} />
          )}
        </div>
      </section>
    </div>
  );
}

function Version({ lang, hidden, title, intro, updated, sections }: { lang: string; hidden: boolean; title: string; intro: string; updated?: string; sections: TextSections }) {
  return (
    <article lang={lang} hidden={hidden} className="flex flex-col gap-8 lg:gap-12">
      <header className="flex flex-col gap-6">
        {updated && (
          <p className="font-lexend-deca text-[12px] font-bold leading-[1.25] tracking-[-0.32px] text-black/50 lg:text-[16px]">{updated}</p>
        )}
        <h1 className="font-lexend-deca text-[32px] leading-[1.1] text-black lg:text-[50px] lg:leading-[1.05]">{title}</h1>
      </header>

      {/* API: dynamic data – CMS text page */}
      <div className="flex flex-col gap-8">
        {intro && <p className={`${bodyText} text-black`}>{intro}</p>}
        {sections.map((s, i) => (
          <section key={i} className="flex flex-col gap-4">
            {s.heading && <h2 className="font-lexend-deca text-[22px] leading-[1.25] text-black lg:text-[28px]">{s.heading}</h2>}
            {s.paragraphs.map((p, j) => (
              <p key={j} className={`${bodyText} whitespace-pre-line text-black/60`}>{p}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
