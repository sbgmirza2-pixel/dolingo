import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import DownloadTimerBox from "../../components/DownloadTimerBox";

const BASE_URL = "https://duolingoplus.net";
const PAGE_URL = `${BASE_URL}/download`;

export const metadata = {
  title: "Download Duolingo APK for Android",
  description:
    "Download Duolingo APK on your Android phone and explore different language courses. Get access to short lessons, daily practice and useful learning features to improve your language skills.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Download Duolingo APK for Android | Duolingo Plus Guide",
    description:
      "Download Duolingo APK on your Android phone and explore different language courses. Get access to short lessons, daily practice and useful learning features to improve your language skills.",
    url: PAGE_URL,
    siteName: "Duolingo Plus Guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Download Duolingo APK for Android | Duolingo Plus Guide",
    description:
      "Download Duolingo APK on your Android phone and explore different language courses. Get access to short lessons, daily practice and useful learning features to improve your language skills.",
  },
};

const downloadSteps = [
  {
    title: "Open Our Website",
    description:
      "First open a browser on your Android phone and visit our website. You will find a search bar there, so type Duolingo APK download in it. After that, open the page where you can get the app file.",
  },
  {
    title: "Find the Download Button",
    description:
      "When the page is open, look for the download button on it. You can check the app details and version before downloading. Once you have checked these things, go to the next step.",
  },
  {
    title: "Download the APK File",
    description:
      "Tap the download button and wait for the file to come on your phone. Sometimes downloading takes more time, it mostly depends on your internet connection and how it is working.",
  },
  {
    title: "Allow Unknown Sources",
    description:
      "When you try to install the file, your phone can ask you to allow it first. Go to settings and give permission to your browser or file manager for installing apps. The setting can be at a different place on different phones.",
  },
  {
    title: "Install the App",
    description:
      "Now open the Downloads folder on your phone and find the APK file there. Tap on the file and select the install option. It will take a little time, so wait until the app is installed.",
  },
  {
    title: "Open Duolingo",
    description:
      "After the app is installed, go to your phone screen and find Duolingo there. Open it and sign in if you already have an account. If you are new, you can make an account and start with Duolingo Learn Languages APK.",
  },
];

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Download and Install Duolingo APK on Android",
  description:
    "Step-by-step guide to download and install Duolingo APK on an Android device.",
  step: downloadSteps.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.title,
    text: step.description,
  })),
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Duolingo Plus",
  operatingSystem: "Android 7.0+",
  applicationCategory: "EducationalApplication",
  softwareVersion: "6.84.4",
  fileSize: "68MB",
  url: PAGE_URL,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-white text-[#1E1E1C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-12 sm:pb-16">
        <div className="max-w-3xl text-left">
          {/* Page Heading & Introduction */}
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1E1E1C] sm:text-4xl">
            Download <span className="text-[#58CC02]">Duolingo APK</span>
          </h1>

          <p className="mt-4 text-[14px] leading-[1.75] text-[#5C5B58]">
            Duolingo apk download for Android is one of the best known apps for
            learning languages. It&apos;s free to start, and the lessons are
            short and easy. The teaching style is based on learning science.
            More than 40 languages are available, including Spanish, French and
            English. Practice on your phone easily. Duo, the green owl, reminds
            you to come back daily and experience new things. Just download from
            our safe site and enhance your daily experience.
          </p>

          {/* 10-Second Auto-Start Glowing Timer Box */}
          <DownloadTimerBox
            apkUrl="/files/duolingo-plus.apk"
            fileName="Duolingo-Plus-v6.84.4.apk"
            fileSize="68 MB"
          />

          {/* Steps to Download Duolingo App */}
          <section className="mt-12 border-t border-slate-200/80 pt-10">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1E1C] sm:text-[28px]">
              Steps to Download{" "}
              <span className="text-[#58CC02]">Duolingo App</span>
            </h2>

            <ol className="mt-6 space-y-5">
              {downloadSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-none border border-slate-200/80 bg-[#FAFAFA] p-5 transition-colors hover:border-[#58CC02]/50"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-none bg-[#58CC02]/15 font-display text-[13px] font-bold text-[#46A302]">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[16.5px] font-bold text-[#1E1E1C]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.72] text-[#5C5B58]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}