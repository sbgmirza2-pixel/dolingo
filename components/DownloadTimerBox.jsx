"use client";

import { useEffect, useState } from "react";
import { Download, ShieldCheck } from "lucide-react";

export default function DownloadTimerBox({
  apkUrl = "/files/duolingo-plus.apk",
  fileName = "Duolingo-Plus-v6.84.4.apk",
  fileSize = "68 MB",
}) {
  const [secondsLeft, setSecondsLeft] = useState(10);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const progress = ((10 - secondsLeft) / 10) * 100;
  const isReady = secondsLeft === 0;

  return (
    <div className="my-7 max-w-xl text-left">
      {/* Outer Ambient Glow + Animated Rotating Edge Border */}
      <div className="relative inline-flex w-full overflow-hidden rounded-xl p-[2px] shadow-[0_0_28px_rgba(88,204,2,0.28)]">
        {/* Revolving Green Edge Highlight */}
        <span
          aria-hidden="true"
          className="animate-edge-glow pointer-events-none absolute -inset-[120%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_250deg,#58CC02_305deg,#9CFF4B_335deg,transparent_360deg)]"
        />

        {/* Inner Dark Capsule */}
        {!isReady ? (
          <div className="relative w-full rounded-[10px] bg-[#111510] px-5 py-4 text-white">
            {/* Top Label + Remaining Time */}
            <div className="flex items-center justify-between text-[13px] font-medium">
              <span className="text-neutral-200">Loading...</span>
              <span className="font-mono text-xs text-neutral-400">
                {secondsLeft}s remaining
              </span>
            </div>

            {/* Horizontal Progress Bar Track */}
            <div className="mt-2.5 h-5 w-full rounded-full border-2 border-white/90 p-0.5">
              <div
                className="h-full rounded-full bg-[#58CC02] transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Bottom-Right Percentage */}
            <div className="mt-1.5 flex justify-end">
              <span className="font-mono text-xs font-bold tracking-wide text-[#78F01D]">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
        ) : (
          <a
            href={apkUrl}
            download={fileName}
            className="group relative flex w-full items-center justify-between gap-4 rounded-[10px] bg-[#111510] px-5 py-4 text-white transition-colors hover:bg-[#171E15]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#58CC02] text-[#111510] transition-transform group-hover:scale-105">
                <Download className="h-4 w-4 stroke-[2.5]" />
              </span>
              <div>
                <p className="font-display text-[15.5px] font-bold tracking-tight text-white">
                  Download Duolingo APK
                </p>
                <p className="text-[12px] text-neutral-400">
                  {fileName} • {fileSize}
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-lg bg-[#58CC02] px-3.5 py-2 text-[12.5px] font-bold text-[#111510] transition-colors group-hover:bg-[#66E007]">
              Download Now
            </span>
          </a>
        )}
      </div>

      <div className="mt-2.5 flex items-center gap-1.5 text-[12px] text-[#5C5B58]">
        <ShieldCheck className="h-3.5 w-3.5 text-[#46A302]" />
        <span>
          {isReady
            ? "Your download is ready. Tap above to save the APK."
            : "Progress fills automatically over 10 seconds before unlocking the download link."}
        </span>
      </div>
    </div>
  );
}