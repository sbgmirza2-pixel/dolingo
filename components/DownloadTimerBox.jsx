"use client";

import { useEffect, useState, useCallback } from "react";
import { Download } from "lucide-react";

const TIMER_DURATION = 10;

export default function DownloadTimerBox({
  apkUrl = "/files/duolingo-plus.apk",
  fileName = "Duolingo-Plus-v6.84.4.apk",
  fileSize = "68 MB",
}) {
  const [secondsLeft, setSecondsLeft] = useState(TIMER_DURATION);
  const [sessionKey, setSessionKey] = useState(0);

  const resetTimer = useCallback(() => {
    setSecondsLeft(TIMER_DURATION);
    setSessionKey((k) => k + 1);
  }, []);

  // Reset on mount / route re-entry + bfcache restore + page leave / tab switch
  useEffect(() => {
    resetTimer();

    const handlePageHide = () => {
      setSecondsLeft(TIMER_DURATION);
    };

    const handlePageShow = (event) => {
      if (event.persisted) {
        resetTimer();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setSecondsLeft(TIMER_DURATION);
      } else {
        resetTimer();
      }
    };

    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("pageshow", handlePageShow);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("pageshow", handlePageShow);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [resetTimer]);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [secondsLeft]);

  const progress = ((TIMER_DURATION - secondsLeft) / TIMER_DURATION) * 100;
  const isReady = secondsLeft === 0;

  return (
    <div key={sessionKey} className="my-7 max-w-xl text-left">
      {/* Outer Soft Glow + Slow Rotating Edge Border */}
      <div className="relative inline-flex w-full overflow-hidden rounded-xl bg-slate-200/70 p-[2px] shadow-[0_0_24px_rgba(88,204,2,0.16)]">
        {/* Slow Revolving Green Edge Highlight */}
        <span
          aria-hidden="true"
          className="animate-edge-glow pointer-events-none absolute -inset-[120%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_255deg,#58CC02_305deg,#8CE83C_335deg,transparent_360deg)]"
        />

        {/* Inner Transparent / Frosted Glass Capsule */}
        {!isReady ? (
          <div className="relative w-full rounded-[10px] bg-white/80 px-5 py-4 text-[#1E1E1C] backdrop-blur-md">
            {/* Top Label + Remaining Time */}
            <div className="flex items-center justify-between text-[13px] font-medium">
              <span className="font-semibold text-[#1E1E1C]">Loading...</span>
              <span className="font-mono text-xs text-[#5C5B58]">
                {secondsLeft}s remaining
              </span>
            </div>

            {/* Horizontal Progress Bar Track */}
            <div className="mt-2.5 h-5 w-full rounded-full border-2 border-[#1E1E1C]/80 bg-white/50 p-0.5">
              <div
                className="h-full rounded-full bg-[#58CC02] transition-all duration-1000 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Bottom-Right Percentage */}
            <div className="mt-1.5 flex justify-end">
              <span className="font-mono text-xs font-bold tracking-wide text-[#46A302]">
                {Math.round(progress)}%
              </span>
            </div>
          </div>
        ) : (
          <a
            href={apkUrl}
            download={fileName}
            className="group relative flex w-full items-center justify-between gap-4 rounded-[10px] bg-white/85 px-5 py-4 text-[#1E1E1C] backdrop-blur-md transition-colors hover:bg-[#FAFDF8]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#58CC02] text-white transition-transform group-hover:scale-105">
                <Download className="h-4 w-4 stroke-[2.5]" />
              </span>
              <div>
                <p className="font-display text-[15.5px] font-bold tracking-tight text-[#1E1E1C]">
                  Download Duolingo APK
                </p>
                <p className="text-[12px] text-[#5C5B58]">
                  {fileName} • {fileSize}
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-lg bg-[#58CC02] px-3.5 py-2 text-[12.5px] font-bold text-white transition-colors group-hover:bg-[#46A302]">
              Download Now
            </span>
          </a>
        )}
      </div>
    </div>
  );
}