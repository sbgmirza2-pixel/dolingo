// app/faqs/page.js
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import FaqSection from "../../components/FaqSection";

const PAGE_URL = "https://duolingoplus.net/faqs";

export const metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Duolingo Super vs Max, free usage, offline lessons, canceling subscriptions, and getting started.",
  alternates: { canonical: PAGE_URL },
};

export default function FaqsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main className="pt-4">
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}