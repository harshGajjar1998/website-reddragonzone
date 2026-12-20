"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useChrome } from "@/components/layout/ChromeProvider";
import { closeCookieSettings, decide, openCookieSettings, useConsent } from "@/lib/consent";

const button =
  "h-11 flex-1 cursor-pointer whitespace-nowrap rounded-[4px] px-4 font-lexend-deca text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors sm:flex-none sm:px-6";
// Accept and Reject look the same on purpose: refusing has to be as easy as accepting
const choice = `${button} bg-white text-ink hover:bg-[#dcdcdf]`;
const link = "underline underline-offset-2 hover:text-white";

/** First visit, or "Cookie settings" in the footer: allow or refuse maps and videos from other companies. */
export default function CookieBanner() {
  const { ready, decided, external, open } = useConsent();
  if (!ready || (decided && !open)) return null;
  // The key starts the form fresh from the saved choice each time it opens
  return <Panel key={String(open)} settings={open} allowed={external} canClose={decided} />;
}

function Panel({ settings, allowed, canClose }: { settings: boolean; allowed: boolean; canClose: boolean }) {
  const { legal } = useChrome();
  const [media, setMedia] = useState(allowed);
  const panel = useRef<HTMLElement>(null);
  const opener = useRef<Element | null>(null);

  // Opened from the footer: take the focus, and give it back when the panel closes
  useEffect(() => {
    if (!settings) return;
    opener.current = document.activeElement;
    panel.current?.focus();
    return () => (opener.current as HTMLElement | null)?.focus?.();
  }, [settings]);

  return (
    <section
      ref={panel}
      tabIndex={-1}
      aria-label="Cookie settings"
      onKeyDown={(e) => e.key === "Escape" && canClose && closeCookieSettings()}
      className="fixed inset-x-0 bottom-0 z-[90] max-h-[90vh] overflow-y-auto border-t-4 border-crimson bg-[#17171b] pb-[env(safe-area-inset-bottom)] text-white outline-none"
    >
      <div className="page-frame flex flex-col gap-5 px-4 py-5 lg:flex-row lg:items-center lg:gap-12 lg:px-[120px] lg:py-6">
        <div className="min-w-0 flex-1 font-lexend-deca text-[14px] font-light leading-[1.5] text-[#c9cbd1]">
          <h2 className="text-[16px] font-semibold text-white">Your privacy</h2>
          <p className="mt-1.5">
            We use no advertising or tracking cookies. Maps and videos come from Google, YouTube, TikTok and Instagram, which can set
            their own cookies and see your IP address. They load only if you allow them.
            {(legal.cookies || legal.privacy) && " Read our "}
            {legal.cookies && (
              <Link href={legal.cookies} className={link}>
                Cookie Policy
              </Link>
            )}
            {legal.cookies && legal.privacy && " and "}
            {legal.privacy && (
              <Link href={legal.privacy} className={link}>
                Privacy Policy
              </Link>
            )}
            {(legal.cookies || legal.privacy) && "."}
          </p>
          {settings && (
            <ul className="mt-4 flex flex-col gap-3 border-t border-[#3a3a40] pt-4">
              <li>
                <label className="flex items-start gap-3">
                  <input type="checkbox" checked disabled className="mt-0.5 size-5 shrink-0 accent-crimson" />
                  <span>
                    <b className="font-semibold text-white">Needed for the site, always on.</b> Remembers this choice and the products
                    you picked for Compare, in your own browser.
                  </span>
                </label>
              </li>
              <li>
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={media}
                    onChange={(e) => setMedia(e.target.checked)}
                    className="mt-0.5 size-5 shrink-0 cursor-pointer accent-crimson"
                  />
                  <span>
                    <b className="font-semibold text-white">Maps and videos.</b> Google Maps, YouTube, TikTok and Instagram.
                  </span>
                </label>
              </li>
            </ul>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3 lg:w-[300px]">
          <button type="button" onClick={() => decide(false)} className={`${choice} lg:flex-1`}>
            Reject all
          </button>
          <button type="button" onClick={() => decide(true)} className={`${choice} lg:flex-1`}>
            Accept all
          </button>
          <button
            type="button"
            onClick={() => (settings ? decide(media) : openCookieSettings())}
            className={`${button} basis-full border border-[#5a5a61] text-white hover:border-white`}
          >
            {settings ? "Save my choice" : "Choose"}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Footer link that opens the banner again */
export function CookieSettingsLink({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={`cursor-pointer underline-offset-2 hover:underline ${className}`}>
      Cookie settings
    </button>
  );
}
