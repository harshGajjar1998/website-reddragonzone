"use client";

import Image from "next/image";
import Link from "next/link";
import { useProductRange } from "@/lib/useProductRange";
import { CookieSettingsLink } from "@/components/consent/CookieBanner";
import { useChrome } from "./ChromeProvider";
import ContactLinks from "./ContactLinks";
import FooterLogo from "./FooterLogo";
import MobileFooter from "./MobileFooter";

/** Desktop footer: silver on gaming/shared pages, white on Office pages (Figma Office frames). */
export default function Footer() {
  const { footerColumns, footerBlurb, socialLinks, copyright, contact } = useChrome();
  const office = useProductRange() === "office";
  return (
    <>
      <MobileFooter />
      <footer className={`site-footer hidden lg:block ${office ? "bg-white" : "bg-silver-footer shadow-[inset_0_0_0_1px_#171a21]"}`}>
        <div className="page-frame flex flex-col gap-16 px-10 pt-20 pb-10 xl:px-[120px]">
          {/* Top: brand + link columns */}
          <div className="flex items-start gap-6 xl:gap-12">
            <div className="flex w-[360px] flex-col gap-4">
              <FooterLogo />
              <p className="font-archivo text-[13px] leading-[1.5] text-ink/75">
                {footerBlurb}
              </p>
              <ContactLinks contact={contact} className="font-archivo text-[13px] leading-[1.5] text-ink/75" />
            </div>

            {/* API: dynamic data – footer link columns */}
            {footerColumns.map((col) => (
              <div key={col.title} className="flex w-[162px] flex-col gap-4">
                <h3 className="font-lato text-[14px] font-extrabold uppercase leading-normal tracking-[1px] text-ink">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="block font-archivo text-[13px] leading-[14px] text-ink/75 hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <hr className="h-px border-0 bg-footer-rule" />

          {/* Bottom: copyright + socials */}
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-6 font-lexend text-[12px] leading-normal text-ink/80">
              {copyright}
              <CookieSettingsLink />
            </p>
            <ul className="flex items-center gap-4">
              {/* API: dynamic data – social links */}
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex size-9 items-center justify-center rounded-full bg-social transition-opacity hover:opacity-80"
                  >
                    <Image src={s.icon} alt="" width={16} height={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}
