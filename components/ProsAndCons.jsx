import { Check, X } from "lucide-react";

const pros = [
  "Ad-free learning experience without interruptions.",
  "Unlimited Hearts for continuous lesson practice.",
  "Access to personalized practice and mistake reviews.",
  "Unlimited attempts at Legendary challenges.",
  "Extra tools to track progress and strengthen language skills.",
];

const cons = [
  "Some premium features may vary by language and region.",
  "A subscription is required to access premium benefits.",
  "It does not unlock additional language courses.",
  "Regular practice is still needed to improve language skills.",
];

export default function ProsAndCons() {
  return (
    <section
      id="pros-and-cons"
      aria-labelledby="pros-and-cons-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 text-left sm:px-6"
    >
      <div className="border-b border-slate-200 pb-4">
        <h2
          id="pros-and-cons-heading"
          className="font-display text-2xl font-bold tracking-tight text-[#1E1E1C] sm:text-3xl"
        >
          Pros and Cons of <span className="text-[#58CC02]">Duolingo Plus</span>
        </h2>
        
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
        {/* Pros Column */}
        <div>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#58CC02]"
            />
            <h3 className="font-display text-[15px] font-semibold text-[#1E1E1C]">
              Pros
            </h3>
          </div>

          <ul className="mt-4 space-y-3">
            {pros.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#3E433B]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#46A302]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cons Column */}
        <div>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-rose-500"
            />
            <h3 className="font-display text-[15px] font-semibold text-[#1E1E1C]">
              Cons
            </h3>
          </div>

          <ul className="mt-4 space-y-3">
            {cons.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#5C5B58]"
              >
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}