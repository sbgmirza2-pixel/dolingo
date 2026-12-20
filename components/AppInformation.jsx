const appDetails = [
  { label: "App Name", value: "Duolingo" },
  { label: "Version", value: "7.100.4 (Latest Update)" },
  { label: "File Size", value: "207.0 MB" },
  { label: "Last Updated", value: "December 11, 2026" },
  { label: "Supported OS", value: "Android 7.0+ Compatible" },
  { label: "File Format", value: "APK" },
  { label: "Developer", value: "Duolingo" },
  { label: "Package Name", value: "com.duolingo" },
  { label: "MOD Features", value: "Premium Unlocked", highlight: true },
];

export default function AppInformation() {
  return (
    <section
      id="app-information"
      aria-labelledby="app-information-heading"
      className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 text-left sm:px-6"
    >
      <div className="border-b border-slate-200 pb-4">
        <h2
          id="app-information-heading"
          className="font-display text-2xl font-bold tracking-tight text-[#1E1E1C] sm:text-3xl"
        >
          Duolingo <span className="text-[#58CC02]">App Information</span>
        </h2>
      
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {appDetails.map((item) => (
          <div
            key={item.label}
            className={`rounded-2xl border px-5 py-4 transition-colors ${
              item.highlight
                ? "border-[#58CC02]/50 bg-[#F4FBEF]"
                : "border-slate-200/90 bg-[#F8FAFC] hover:border-[#58CC02]/40"
            }`}
          >
            <dt className="text-[11px] font-bold tracking-[0.08em] text-[#7A7975] uppercase">
              {item.label}
            </dt>
            <dd
              className={`mt-1.5 text-[15.5px] font-bold leading-snug ${
                item.highlight ? "text-[#46A302]" : "text-[#1E1E1C]"
              }`}
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}