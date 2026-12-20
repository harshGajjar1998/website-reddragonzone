import type { Metadata } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import CompareBar from "@/components/compare/CompareBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieBanner from "@/components/consent/CookieBanner";
import ScrollReveal from "@/components/layout/ScrollReveal";
import ChromeProvider from "@/components/layout/ChromeProvider";
import CmsSection from "@/components/cms/CmsSection";
import CmsPreviewBridge from "@/components/cms/CmsPreviewBridge";
import EditThisPage from "@/components/cms/EditThisPage";
import { isCmsPreview } from "@/lib/cms/api";
import { getContent } from "@/lib/cms";
import JsonLd from "@/components/JsonLd";
import { organization } from "@/lib/structured-data";

/** Site title and description from the CMS (Settings & SEO); pages override them. */
export async function generateMetadata(): Promise<Metadata> {
  const { seo, siteUrl } = await getContent();
  return {
    metadataBase: new URL(siteUrl),
    title: seo.title,
    description: seo.description,
    openGraph: { siteName: "Redragon", type: "website", ...(seo.shareImage ? { images: [{ url: seo.shareImage }] } : {}) },
    // Staging domains and the draft preview stay out of search engines (SITE_INDEX, lib/cms indexable())
    ...(seo.index ? {} : { robots: { index: false, follow: false } }),
    // Browser icon from Settings & SEO; app/favicon.ico otherwise
    ...(seo.favicon ? { icons: { icon: seo.favicon } } : {}),
  };
}

/**
 * Scale factor for the 1440px desktop canvas (used by the `zoom` rule in globals.css). Runs before first paint.
 * The design shrinks to fit windows from 1024px to 1440px and never grows past its 1440px size: on wider screens
 * the content keeps its maximum size, centred, and `--page-bleed` (≤ 0, in canvas px) lets full-width
 * backdrops reach the window edge. It re-runs when the body resizes too, so a scrollbar that appears after
 * the first paint (short pages that grow) never leaves the canvas wider than the window.
 */
const desktopZoom = `(function(){var d=document.documentElement;function f(){var w=d.clientWidth,z=Math.min(1,w/1440);d.style.setProperty("--desktop-zoom",z);d.style.setProperty("--page-bleed",Math.min(0,720-w/z/2)+"px")}f();var o=new ResizeObserver(f);o.observe(d);addEventListener("resize",f);document.addEventListener("DOMContentLoaded",function(){o.observe(document.body);f()})})()`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { chrome, siteUrl } = await getContent();
  return (
    <html
      lang="en"
      className={`${fontVariables} h-full antialiased`}
      data-scroll-behavior="smooth"
      data-card-watermark={chrome.cardWatermark ? undefined : "off"}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: desktopZoom }} />
        <JsonLd data={organization(siteUrl, chrome.logos.main, chrome.socialLinks.map((l) => l.href))} />
      </head>
      <body className="flex min-h-full flex-col">
        <ChromeProvider value={chrome}>
          <Header />
          <main className="flex-1">{children}</main>
          <CmsSection ids={["type:footer"]}>
            <Footer />
          </CmsSection>
          <CompareBar />
          {!isCmsPreview() && <CookieBanner />}
          <ScrollReveal />
          {isCmsPreview() && <CmsPreviewBridge adminOrigin={process.env.CMS_ADMIN_ORIGIN ?? "http://localhost:5174"} />}
          {/* "Edit this page" for CMS users who opted in (renders nothing for visitors) */}
          {!isCmsPreview() && process.env.CMS_ADMIN_ORIGIN && <EditThisPage adminUrl={process.env.CMS_ADMIN_ORIGIN} />}
        </ChromeProvider>
      </body>
    </html>
  );
}
