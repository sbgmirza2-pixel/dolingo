import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const PAGE_URL = "https://duolingoplus.net/privacy-policy";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Understand how DuolingoPlus.net collects, uses, and protects visitor information, including personal data and cookies. Learn about our advertising practices and your privacy choices.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Privacy Policy",
    description:
      "Understand how DuolingoPlus.net collects, uses, and protects visitor information, including personal data and cookies. Learn about our advertising practices and your privacy choices.",
    url: PAGE_URL,
    siteName: "Duolingo Plus Guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy ",
    description:
      "Understand how DuolingoPlus.net collects, uses, and protects visitor information, including personal data and cookies. Learn about our advertising practices and your privacy choices.",
  },
};

const collectedInfo = [
  "Browser and device information.",
  "IP address.",
  "Pages visited and browsing activity.",
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white text-[#1E1E1C]">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 pt-12 pb-20 sm:px-6">
        <h1 className="text-left font-display text-3xl font-bold tracking-tight text-[#1E1E1C] sm:text-4xl">
          Privacy <span className="text-[#58CC02]">Policy</span>
        </h1>

        <div className="mt-6 rounded-none border border-[#58CC02]/35 bg-white/85 p-6 text-left ring-1 ring-[#58CC02]/15 backdrop-blur-md sm:p-8">
          <p className="text-[14.5px] leading-[1.8] text-[#5C5B58]">
            We respect your privacy and aim to protect the information collected
            when you visit our website.
          </p>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Information We <span className="text-[#58CC02]">Collect</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Basic technical information may be collected automatically,
              including:
            </p>
            <ul className="mt-3.5 space-y-2 text-[14.5px] leading-[1.75] text-[#3E433B]">
              {collectedInfo.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#58CC02]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              This information helps us understand website usage and improve our
              content.
            </p>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Cookies
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Our website may use cookies to improve functionality and browsing
              experience. You can manage or disable cookies through your browser
              settings.
            </p>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Advertising
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Our website may display advertisements from third-party
              advertising partners, including Google AdSense. These partners may
              use cookies or similar technologies to show ads based on your
              visits to this and other websites.
            </p>
            <p className="mt-3.5 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              You can manage your ad preferences through Google&apos;s ad
              settings.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}