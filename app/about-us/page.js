import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const PAGE_URL = "https://duolingoplus.net/about-us";

export const metadata = {
  title: "About Us",
  description:
    "Discover DuolingoPlus.net, an independent website offering helpful Duolingo guides, app information, feature explanations, and language-learning resources for learners.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "About Us ",
    description:
      "Discover DuolingoPlus.net, an independent website offering helpful Duolingo guides, app information, feature explanations, and language-learning resources for learners.",
    url: PAGE_URL,
    siteName: "Duolingo Plus Guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us ",
    description:
      "Discover DuolingoPlus.net, an independent website offering helpful Duolingo guides, app information, feature explanations, and language-learning resources for learners.",
  },
};

const whatWeCover = [
  "Duolingo app features and learning tools.",
  "Hearts system and practice activities.",
  "Free and Super subscription comparisons.",
  "MOD APK features and limitations.",
  "Installation guides and troubleshooting tips.",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-[#1E1E1C]">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 pt-12 pb-20 sm:px-6">
        <h1 className="text-left font-display text-3xl font-bold tracking-tight text-[#1E1E1C] sm:text-4xl">
          About <span className="text-[#58CC02]">Us</span>
        </h1>

        <div className="mt-6 rounded-none border border-[#58CC02]/35 bg-white/85 p-6 text-left ring-1 ring-[#58CC02]/15 backdrop-blur-md sm:p-8">
          <div className="space-y-4 text-[14.5px] leading-[1.8] text-[#5C5B58]">
            <p>
              Welcome to DuolingoPlus.net, an independent website providing
              useful information about the Duolingo app and its
              language-learning features.
            </p>
            <p>
              Our goal is to help Android users understand the app through simple
              guides, helpful articles, and updated information.
            </p>
          </div>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              What We <span className="text-[#58CC02]">Cover</span>
            </h2>

            <ul className="mt-3.5 space-y-2 text-[14.5px] leading-[1.75] text-[#3E433B]">
              {whatWeCover.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#58CC02]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Our <span className="text-[#58CC02]">Mission</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              We aim to publish accurate, easy-to-understand content that helps
              visitors learn about the app and its features.
            </p>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Independent <span className="text-[#58CC02]">Website</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              We are not affiliated with, sponsored by, or officially connected
              to Duolingo, Inc. All trademarks and logos belong to their
              respective owners.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}