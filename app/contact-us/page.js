import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const PAGE_URL = "https://duolingoplus.net/contact-us";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact us for questions, feedback, content suggestions, website issues, or copyright concerns. Our team is available by email to assist with your inquiries.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Contact Us",
    description:
      "Contact us for questions, feedback, content suggestions, website issues, or copyright concerns. Our team is available by email to assist with your inquiries.",
    url: PAGE_URL,
    siteName: "Duolingo Plus Guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us ",
    description:
      "Contact us for questions, feedback, content suggestions, website issues, or copyright concerns. Our team is available by email to assist with your inquiries.",
  },
};

const contactTopics = [
  "General questions and feedback.",
  "Incorrect or outdated information.",
  "Broken links or website problems.",
  "Content suggestions.",
  "Copyright and DMCA requests.",
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#1E1E1C]">
      <Navbar />

      <main className="mx-auto max-w-3xl px-4 pt-12 pb-20 sm:px-6">
        <h1 className="text-left font-display text-3xl font-bold tracking-tight text-[#1E1E1C] sm:text-4xl">
          Contact <span className="text-[#58CC02]">Us</span>
        </h1>

        <div className="mt-6 rounded-none border border-[#58CC02]/35 bg-white/85 p-6 text-left ring-1 ring-[#58CC02]/15 backdrop-blur-md sm:p-8">
          <p className="text-[14.5px] leading-[1.8] text-[#5C5B58]">
            Have a question, suggestion, or problem with our website? We are
            happy to hear from you.
          </p>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Contact <span className="text-[#58CC02]">Information</span>
            </h2>

            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              Email:{" "}
              <a
                href="mailto:support@duolingoplus.net"
                className="font-semibold text-[#46A302] underline-offset-4 hover:underline"
              >
                support@duolingoplus.net
              </a>
            </p>

            <p className="mt-4 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              You can contact us about:
            </p>

            <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.75] text-[#3E433B]">
              {contactTopics.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#58CC02]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-8 border-t border-slate-200/80 pt-7">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Copyright <span className="text-[#58CC02]">Requests</span>
            </h2>

            <p className="mt-3 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              If you believe any content on our website violates your copyright,
              send us the relevant page URL and details of your request.
            </p>

            <p className="mt-3.5 text-[14.5px] leading-[1.8] text-[#5C5B58]">
              We try to review and respond to messages as soon as possible.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}