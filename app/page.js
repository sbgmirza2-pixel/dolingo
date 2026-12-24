import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhatIsApkSection from "../components/WhatIsApkSection";
import KeyFeaturesSection from "../components/KeyFeaturesSection";
import ScreenshotsSection from "../components/ScreenshotsSection";
import InstallGuideSection from "../components/InstallGuideSection";
import HowToUseSection from "../components/HowToUseSection";
import AppInformation from "../components/AppInformation";
import WhatsNewSection from "../components/WhatsNewSection";
import ConclusionSection from "../components/ConclusionSection";
import FaqSection from "../components/FaqSection";
import Footer from "../components/Footer";
import ProsAndCons from "@/components/ProsAndCons";

const BASE_URL = "https://duolingoplus.net";

export const metadata = {
  title: {
    absolute: "Duolingo Plus APK v7.100.4 Download for Android (Latest 2026)",
  },
  description:
    "Download Duolingo Plus APK v7.100.4 for Android. Learn languages with Unlimited Hearts, ad-free lessons, Practice Hub, and complete installation guides.",
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: "Duolingo Plus APK v7.100.4 Download for Android (Latest 2026)",
    description:
      "Download Duolingo Plus APK v7.100.4 for Android. Learn languages with Unlimited Hearts, ad-free lessons, Practice Hub, and complete installation guides.",
    url: BASE_URL,
    siteName: "Duolingo Plus Guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Duolingo Plus APK v7.100.4 Download for Android (Latest 2026)",
    description:
      "Download Duolingo Plus APK v7.100.4 for Android. Learn languages with Unlimited Hearts, ad-free lessons, Practice Hub, and complete installation guides.",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Duolingo Plus",
  operatingSystem: "Android 7.0+",
  applicationCategory: "EducationalApplication",
  softwareVersion: "7.100.4",
  fileSize: "207MB",
  dateModified: "2026-12-11",
  url: BASE_URL,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <Navbar />
      <main>
        <Hero />
        <AppInformation />
        <ScreenshotsSection />
        <WhatIsApkSection />
        <KeyFeaturesSection />
        <InstallGuideSection />
        <HowToUseSection />
        <WhatsNewSection />
        <ProsAndCons />
        <FaqSection limit={4} showAllLink />
        <ConclusionSection />
        <Footer />
      </main>
    </div>
  );
}