"use client";

import Image from "next/image";
import Honeypot from "@/components/ui/Honeypot";
import EmailFormNote from "@/components/ui/EmailFormNote";
import { useEmailForm } from "@/lib/forms";

/**
 * "Stay in the Game!" newsletter card (Figma "Newslette section", 1312×286).
 * The faint grid overlay sits on top of the copy, fading its right edge as in the design.
 */
export default function NewsletterCard() {
  const { feedback, sending, onSubmit, onChange, invalid } = useEmailForm("newsletter");

  return (
    <section className="page-frame px-5 pb-10 lg:px-16">
      <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[6px] bg-white p-6 lg:h-[286px] lg:flex-row lg:items-center lg:gap-20 lg:p-20 shadow-[inset_0_0_0_1px_rgb(17_17_17/0.05)]">
        <div className="flex w-full flex-col gap-3 lg:w-[614px] lg:shrink-0 lg:gap-6">
          <h2 className="font-lexend-deca text-[28px] leading-[1.2] text-[#111] lg:text-[40px]">Stay in the Game!</h2>
          <p className="font-lexend text-[16px] leading-[1.5] text-[#111] lg:text-[18px]">
            Subscribe to the Redragon Zone newsletter for exclusive offers and updates.
          </p>
        </div>

        <form noValidate onSubmit={onSubmit} onChange={onChange} className="relative z-10 flex w-full flex-col gap-4 lg:w-[458px]">
          <Honeypot />
          <label htmlFor="blog-newsletter-email" className="font-lexend text-[14px] leading-[1.25] text-[#111] lg:text-[16px] lg:leading-[1.5]">
            Join our newsletter ↓
          </label>
          {/* Mobile stacks a full-width field over a full-width button (Figma "Blog home — Mobile") */}
          <div className="flex flex-col gap-2.5 lg:h-10 lg:flex-row lg:gap-0 lg:bg-[#f5f8fb]">
            <input
              id="blog-newsletter-email"
              name="email"
              type="email"
              required
              aria-invalid={invalid || undefined}
              placeholder="Enter your email address"
              className={`h-[49px] min-w-0 flex-1 bg-[#f5f8fb] px-3 py-2 lg:h-10 lg:w-[333px] lg:flex-none font-lexend text-[16px] leading-[1.5] text-[#111] outline outline-1 placeholder:text-[#111]/40 focus:outline-dragon ${invalid ? "outline-[#d32632]" : "outline-[#111]/10"}`}
            />
            <button
              type="submit"
              disabled={sending}
              className="h-[49px] w-full shrink-0 cursor-pointer bg-[#e60012] lg:h-10 lg:w-[125px] px-6 py-2 font-lexend text-[16px] leading-[1.5] text-white outline outline-1 outline-[#e60012] transition-colors hover:bg-[#c3000f]"
            >
              Subscribe
            </button>
          </div>
          {/* Absolute on desktop so a message doesn't change the fixed card height */}
          <EmailFormNote form="newsletter" feedback={feedback} tone="text-[#111]/70" className="lg:absolute lg:top-full lg:right-0 lg:left-0 lg:mt-2" />
        </form>

        <Image
          src="/images/pages/blog/newsletter-grid.png"
          alt=""
          width={1147}
          height={428}
          className="pointer-events-none absolute left-0 top-0 hidden h-[285px] w-[764.24px] max-w-none lg:block"
        />
      </div>
    </section>
  );
}
