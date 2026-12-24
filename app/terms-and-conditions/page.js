import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const PAGE_URL = "https://duolingoplus.net/terms-and-conditions";

export const metadata = {
  title: "Terms and Conditions",
  description:
    "Review the Terms and Conditions for using DuolingoPlus.net, including website usage, APK information, intellectual property, external links, and visitor responsibilities.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Terms and Conditions ",
    description:
      "Review the Terms and Conditions for using DuolingoPlus.net, including website usage, APK information, intellectual property, external links, and visitor responsibilities.",
    url: PAGE_URL,
    siteName: "Duolingo Plus Guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms and Conditions ",
    description:
      "Review the Terms and Conditions for using DuolingoPlus.net, including website usage, APK information, intellectual property, external links, and visitor responsibilities.",
  },
};

const acceptableUseItems = [
  "Use our website for illegal activities.",
  "Attempt unauthorized access to our website.",
  "Disrupt website functionality.",
  "Copy or republish our original content without permission.",
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-[#1E1E1C]">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 pt-12 pb-20 sm:px-6">
        <h1 className="text-left font-display text-3xl font-bold tracking-tight text-[#1E1E1C] sm:text-4xl">
          Terms and <span className="text-[#58CC02]">Conditions</span>
        </h1>

        <div className="mt-6 rounded-none border border-[#58CC02]/35 bg-white/85 p-6 text-left ring-1 ring-[#58CC02]/15 backdrop-blur-md sm:p-8">
          <p className="text-[14.5px] leading-[1.8] text-[#5C5B58]">
            By accessing this website, you agree to follow these Terms and
            Conditions. If you disagree with them, please stop using the
            website.
          </p>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Website <span className="text-[#58CC02]">Content</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Our website provides informational articles, app details,
              installation guides, and resources related to Duolingo.
            </p>
            <p className="mt-3.5 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              All information is provided for general informational purposes. We
              try to keep our content accurate and updated, but app features and
              information may change over time.
            </p>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Acceptable <span className="text-[#58CC02]">Use</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              You agree not to:
            </p>
            <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.75] text-[#3E433B]">
              {acceptableUseItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#58CC02]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Downloads and <span className="text-[#58CC02]">Installation</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Before installing any APK file, check its source, compatibility,
              permissions, and security.
            </p>
            <p className="mt-3.5 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Users are responsible for their own downloading and installation
              decisions.
            </p>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Intellectual <span className="text-[#58CC02]">Property</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Our original written content belongs to its respective owners.
              Duolingo names, logos, and trademarks belong to Duolingo, Inc.
            </p>
            <p className="mt-3.5 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              We are not officially affiliated with or endorsed by Duolingo.
            </p>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Third-Party <span className="text-[#58CC02]">Links</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Our website may contain external links. We do not control
              third-party websites or take responsibility for their content and
              services.
            </p>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Limitation of <span className="text-[#58CC02]">Liability</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              We are not responsible for device problems, data loss, or other
              damages resulting from the use of information or third-party
              applications mentioned on our website.
            </p>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Changes to These <span className="text-[#58CC02]">Terms</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              We may update these terms when necessary. Updated versions will be
              published on this page with a revised date.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}