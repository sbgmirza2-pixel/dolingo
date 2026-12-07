import Navbar from "../../components/Navbar";
import FaqSection from "../../components/FaqSection";

export const metadata = {
  title: "FAQs — Duolingo Plus APK",
  description:
    "Frequently asked questions about Duolingo Super vs Max, free usage, offline lessons, canceling subscriptions, and getting started.",
};

export default function FaqsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main className="pt-4">
        <FaqSection />
      </main>
    </div>
  );
}