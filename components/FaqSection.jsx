"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";

export const faqItems = [
  {
    question: "What's better, Duolingo Super or Max?",
    answer:
      "Super is a better choice now. The company is not offering new Max plans anymore and is moving unlimited Video Calls to Super.",
  },
  {
    question: "Is Duolingo completely free to use?",
    answer:
      "Yes, all language courses can be used without paying money. The free version also shows ads and users get some limits on energy.",
  },
  {
    question: "How effective is Duolingo for becoming fluent?",
    answer:
      "It helps with learning new words and basic grammar. But if you want to become fluent, you also need to talk, read and listen outside the app.",
  },
  {
    question: "Can I use the app without creating an account?",
    answer:
      "Yes, you can start some lessons without making an account first. A free account is useful because it saves your progress and daily streak.",
  },
  {
    question: "Can I use Duolingo without internet?",
    answer:
      "Super users can also do lessons when the internet is not available. Open the app online first, so the lessons are loaded and you can use them later.",
  },
  {
    question: "How do I cancel Super Duolingo on Android?",
    answer:
      "Go to the subscriptions section and find Duolingo app plans. Select cancel from there. Removing the app from your phone does not stop the charges.",
  },
  {
    question: "Is Duolingo good for beginners?",
    answer:
      "Yes, it starts with easy words and short sentences for new learners. You can learn a little more as you keep doing lessons every day.",
  },
];

export default function FaqSection({
  limit,
  showAllLink = false,
  headingPrefix = "Frequently Asked",
  highlightWord = "Questions",
}) {
  const [openIndex, setOpenIndex] = useState(-1);

  const visibleFaqs =
    typeof limit === "number" ? faqItems.slice(0, limit) : faqItems;

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faqs" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-12 sm:px-6 sm:pt-12 sm:pb-14">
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
            {headingPrefix}{" "}
            <span className="text-[#58CC02]">{highlightWord}</span>
          </motion.h2>

          {/* Accordion List */}
          <div className="mt-7 max-w-2xl divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {visibleFaqs.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={item.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[14px] font-bold leading-snug text-[#1E1E1C] sm:text-[15px]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5C5B58] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#46A302]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <p className="mt-2.5 pr-6 text-[13.5px] font-normal leading-[1.7] text-[#5C5B58] sm:text-[14px]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Link to Dedicated FAQs Page on Home */}
          {showAllLink && (
            <div className="mt-5 max-w-2xl">
              <Link
                href="/faqs"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#46A302] transition hover:text-[#1E1E1C]"
              >
                <span>View All FAQs</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}