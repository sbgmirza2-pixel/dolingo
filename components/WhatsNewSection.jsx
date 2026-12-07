"use client";

import { motion } from "framer-motion";

const outsideChanges = [
  "More premium users are now getting Video Call practice with Lily.",
  "The company is also ending its Max plan and bringing unlimited Video Calls to Super Duolingo.",
  "Many mobile users are also seeing an energy bar instead of hearts.",
];

export default function WhatsNewSection() {
  return (
    <section id="whats-new" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        {/* Left-Aligned Column with Right Breathing Margin */}
        <div className="max-w-3xl text-left">
          {/* Fraunces Section Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.25 }}
            className="font-display text-3xl font-bold leading-tight tracking-tight text-[#1E1E1C] sm:text-4xl"
          >
            What&apos;s New in <span className="text-[#58CC02]">6.106.7</span>
          </motion.h2>

          {/* Release Notes Card with Green Top Border */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.25, delay: 0.06 }}
            className="mt-6 max-w-2xl border-t-2 border-[#58CC02] bg-[#F5F6F4] px-5 py-6 sm:px-7 sm:py-7"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12 sm:gap-8">
              {/* Left Version Column */}
              <div className="sm:col-span-4">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-[#7A7975] uppercase">
                  Version
                </p>
                <p className="mt-1 font-display text-2xl font-bold tracking-tight text-[#1E1E1C] sm:text-[26px]">
                  6.106.7
                </p>
              </div>

              {/* Right Release Notes Column */}
              <div className="sm:col-span-8">
                <p className="text-[13px] font-normal leading-[1.68] text-[#3F3E3B]">
                  Version 6.106.7 Duolingo APK mostly comes with bug fixes,
                  which help the app run a bit better. There are no major new
                  features mentioned in its update notes.
                </p>

                <div className="mt-5">
                  <p className="text-[12.5px] font-normal leading-[1.6] text-[#5C5B58]">
                    Some other changes are also happening outside this version.
                  </p>

                  <ul className="mt-3.5 space-y-2.5">
                    {outsideChanges.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[12.5px] font-normal leading-[1.6] text-[#5C5B58]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#58CC02]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}