"use client";

import { motion } from "framer-motion";

const androidSteps = [
  { step: "1", text: "Open our site on your Android phone." },
  { step: "2", text: "Search for Duolingo in the search bar." },
  { step: "3", text: "Find the app with the green owl picture on it." },
  { step: "4", text: "Press the download button and let the file download." },
  {
    step: "5",
    text: "Go to your phone settings and allow the unknown sources option.",
  },
  { step: "6", text: "After the file is downloaded, open it on your phone." },
  {
    step: "7",
    text: "Select a language you want to learn and choose your daily goal.",
  },
  {
    step: "8",
    text: "Make an account so you can save your progress while learning.",
  },
];

export default function InstallGuideSection() {
  return (
    <section id="download-and-install" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="max-w-3xl text-left">
          {/* Fraunces Section Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.25 }}
            className="font-display text-3xl font-bold leading-tight tracking-tight text-[#1E1E1C] sm:text-4xl"
          >
            How to Install <span className="text-[#58CC02]">Duolingo</span> APK
            on Android
          </motion.h2>

          {/* Intro Line */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="mt-4 max-w-2xl text-[14.5px] font-normal leading-[1.7] text-[#5C5B58] sm:text-[15px]"
          >
            You can get the Duolingo apk latest version from our site by
            following these steps.
          </motion.p>

          {/* Single Active Tab Header */}
          <div className="mt-7 max-w-2xl border-b border-slate-200">
            <div className="inline-block border-b-[2.5px] border-[#58CC02] pb-2.5 text-[13px] font-semibold text-[#1E1E1C]">
              Install on Android
            </div>
          </div>

          {/* Steps Timeline */}
          <ol className="mt-7 max-w-2xl">
            {androidSteps.map(({ step, text }, index) => {
              const isLast = index === androidSteps.length - 1;

              return (
                <li key={step} className="relative flex items-start gap-4">
                  {/* Vertical Connector Line */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="absolute top-6 bottom-0 left-[11px] w-px bg-slate-200/80"
                    />
                  )}

                  {/* Circular Number Badge */}
                  <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#FAFAFA] text-[11px] font-semibold text-[#5C5B58]">
                    {step}
                  </span>

                  {/* Step Text */}
                  <p
                    className={`text-[13.5px] font-normal leading-[1.65] text-[#1E1E1C] sm:text-[14px] ${
                      isLast ? "pb-1" : "pb-5"
                    }`}
                  >
                    {text}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}