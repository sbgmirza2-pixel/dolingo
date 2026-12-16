const appDetails = [
  { label: "App Name", value: "Duolingo" },
  { label: "Version", value: "7.100.4" },
  { label: "File Size", value: "207.0 MB" },
  { label: "Last Updated", value: "December 11, 2026" },
  { label: "Android Requirement", value: "Android 7.0 and up" },
  { label: "File Format", value: "APK" },
  { label: "Developer", value: "Duolingo" },
  { label: "Package Name", value: "com.duolingo" },
  { label: "MOD Features", value: "Premium Unlocked" },
];

export default function AppInformation() {
  return (
    <section
      aria-labelledby="app-information-heading"
      className="mx-auto max-w-6xl px-4 py-6 text-left sm:px-6"
    >
      <div className="inline-block">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#1E1E1C] sm:text-3xl">
          APP<span className="text-[#58CC02]"> Information</span>
        </h2>
        <div className="mt-1.5 h-0.5 w-full bg-slate-200/80">
          <div className="h-0.5 w-12 bg-[#58CC02]" />
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-[#58CC02]/35 bg-white/85 ring-1 ring-[#58CC02]/15 backdrop-blur-md">
        <div className="flex items-center justify-between border-b border-slate-200/80 px-4 py-2.5 sm:px-5">
          <h3 className="font-display text-sm font-bold text-[#1E1E1C]">
            App <span className="text-[#58CC02]">Details</span>
          </h3>
          <span className="text-[11px] font-semibold tracking-wide text-[#46A302] uppercase">
            Information
          </span>
        </div>

        <dl className="grid grid-cols-1 divide-y divide-slate-200/70 sm:grid-cols-2 sm:divide-y-0">
          {appDetails.map((item, idx) => {
            const isHighlighted = item.label === "MOD Features";
            const isLastOdd =
              appDetails.length % 2 !== 0 && idx === appDetails.length - 1;

            return (
              <div
                key={item.label}
                className={`flex items-center justify-between gap-4 border-b border-slate-200/70 px-4 py-2 transition-colors hover:bg-[#F4FBEF]/45 sm:px-5 ${
                  idx % 2 === 0 && !isLastOdd
                    ? "sm:border-r sm:border-slate-200/70"
                    : ""
                } ${isLastOdd ? "sm:col-span-2" : ""}`}
              >
                <dt className="text-left text-[12.5px] font-medium text-[#5C5B58]">
                  {item.label}
                </dt>
                <dd
                  className={`text-right text-[13px] ${
                    isHighlighted
                      ? "font-bold text-[#46A302]"
                      : "font-medium text-[#1E1E1C]"
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}