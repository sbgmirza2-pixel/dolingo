const appDetails = [
  { label: "App Name", value: "Duolingo" },
  { label: "Version", value: "7.100.4" },
  { label: "File Size", value: "207.0 MB" },
  { label: "Last Updated", value: "December 11, 2026" },
  { label: "Android Requirement", value: "Android 7.0 and up" },
  { label: "File Format", value: "APK" },
  { label: "Developer", value: "Duolingo" },
  { label: "Package Name", value: "com.duolingo" },
  { label: "MOD Features", value: "Premium Unlocked", highlight: true },
];

export default function AppInformation() {
  return (
    <section id="app-information"
      aria-labelledby="app-information-heading"
      className="mx-auto max-w-6xl px-4 py-8 text-left sm:px-6"
    >
      <div className="mb-5 flex items-end justify-between border-b border-slate-200 pb-2.5">
        <div>
          <h2
            id="app-information-heading"
            className="font-display text-2xl font-bold tracking-tight text-[#1E1E1C] sm:text-3xl"
          >
            App <span className="text-[#58CC02]">Information</span>
          </h2>
          <div className="mt-2 h-[3px] w-14 bg-[#58CC02]" />
        </div>
       
      </div>

      {/* Individual 3x3 Boxes */}
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {appDetails.map((item) => (
          <div
            key={item.label}
            className={`group flex flex-col justify-between rounded-none border p-4 transition-colors ${
              item.highlight
                ? "border-[#58CC02] bg-[#F4FBEF] hover:bg-[#EAF8DE]"
                : "border-slate-200 bg-white hover:border-[#58CC02]/60 hover:bg-[#FAFDF8]"
            }`}
          >
            <dt
              className={`text-[11px] font-bold tracking-[0.1em] uppercase ${
                item.highlight ? "text-[#46A302]" : "text-[#7A7975]"
              }`}
            >
              {item.label}
            </dt>
            <dd
              className={`mt-2 font-display text-[17px] font-bold leading-tight ${
                item.highlight ? "text-[#357A00]" : "text-[#1E1E1C]"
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