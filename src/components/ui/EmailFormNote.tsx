"use client";

import Link from "next/link";
import { useChrome } from "@/components/layout/ChromeProvider";
import FormFeedback from "@/components/ui/FormFeedback";
import type { EmailForm, Feedback } from "@/lib/forms";

const TEXT: Record<EmailForm, string> = {
  newsletter: "By signing up you agree to get Redragon news by email. Unsubscribe at any time.",
  press: "We use your email address only to answer you.",
};

/**
 * The line under an email-only form: what the address is used for, or the form's message once there is one.
 * They share one spot, so the designs' fixed section heights don't change.
 */
export default function EmailFormNote({ form, feedback, className = "", tone }: { form: EmailForm; feedback: Feedback | null; className?: string; tone: string }) {
  const { legal } = useChrome();
  if (feedback) return <FormFeedback feedback={feedback} compact className={className} />;
  return (
    <p className={`font-lexend-deca text-[12px] font-light leading-[1.45] ${tone} ${className}`}>
      {TEXT[form]}
      {legal.privacy && (
        <>
          {" "}
          <Link href={legal.privacy} className="underline underline-offset-2">
            Privacy Policy
          </Link>
        </>
      )}
    </p>
  );
}
