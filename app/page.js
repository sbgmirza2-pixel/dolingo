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

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900">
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