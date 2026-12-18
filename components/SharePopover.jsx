"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, X, Send, Mail } from "lucide-react";

export default function SharePopover({
  title = "Duolingo Plus",
  shareText = "Check out Duolingo Plus — learn 40+ languages with short daily lessons!",
}) {
  const [open, setOpen] = useState(false);
  const [pageUrl, setPageUrl] = useState("https://duolingoplus.app");
  const containerRef = useRef(null);
  const sheetRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e) => {
      const target = e.target;
      const insideTrigger = containerRef.current?.contains(target);
      const insideSheet = sheetRef.current?.contains(target);

      if (!insideTrigger && !insideSheet) {
        setOpen(false);
      }
    };

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutside, true);
    document.addEventListener("keydown", handleEsc);

    return () => {
      document.removeEventListener("pointerdown", handleOutside, true);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedText = encodeURIComponent(shareText);

  const shareOptions = [
    {
      id: "linkedin",
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 fill-current">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      id: "facebook",
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 fill-current">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      id: "x",
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 fill-current">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      href: `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`,
      icon: (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 sm:h-5 sm:w-5 fill-none stroke-current"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      ),
    },
    {
      id: "telegram",
      label: "Telegram",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      icon: <Send className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.1]" />,
    },
    {
      id: "reddit",
      label: "Reddit",
      href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedText}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 fill-current">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm5.03-9.22a1.48 1.48 0 0 1-.42 1.04c.03.18.05.36.05.55 0 2.24-2.61 4.06-5.83 4.06s-5.83-1.82-5.83-4.06c0-.19.02-.37.05-.55a1.48 1.48 0 0 1-.42-1.04 1.48 1.48 0 0 1 2.52-1.05c1-.68 2.34-1.11 3.82-1.16l.72-3.39a.35.35 0 0 1 .41-.27l2.4.51a1.05 1.05 0 1 1-.16.74l-2.06-.44-.63 2.98c1.45.06 2.76.49 3.75 1.16a1.48 1.48 0 0 1 2.52 1.05zM9.25 13.5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm5.5 0a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm-5.15 3.47a.3.3 0 0 1 .42-.03c.41.34 1.05.53 1.56.53s1.15-.19 1.56-.53a.3.3 0 0 1 .39.46c-.53.44-1.26.68-1.95.68s-1.42-.24-1.95-.68a.3.3 0 0 1-.03-.43z" />
        </svg>
      ),
    },
    {
      id: "pinterest",
      label: "Pinterest",
      href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedText}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 fill-current">
          <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.243 2.637 7.868 6.36 9.327-.088-.792-.167-2.008.035-2.873.182-.781 1.175-4.98 1.175-4.98s-.3-.6-.3-1.487c0-1.393.808-2.433 1.813-2.433.855 0 1.268.642 1.268 1.411 0 .86-.548 2.146-.831 3.338-.236.998.501 1.812 1.485 1.812 1.783 0 3.154-1.88 3.154-4.593 0-2.402-1.726-4.082-4.19-4.082-2.855 0-4.531 2.141-4.531 4.354 0 .862.332 1.787.747 2.29.082.1.094.188.069.29-.076.317-.246.998-.28 1.137-.044.184-.146.223-.337.134-1.258-.586-2.044-2.425-2.044-3.903 0-3.178 2.309-6.096 6.658-6.096 3.495 0 6.211 2.491 6.211 5.82 0 3.473-2.19 6.268-5.23 6.268-1.021 0-1.981-.531-2.31-1.158l-.628 2.394c-.228.877-.843 1.976-1.255 2.646.945.292 1.948.45 2.989.45 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
        </svg>
      ),
    },
    {
      id: "tumblr",
      label: "Tumblr",
      href: `https://www.tumblr.com/widgets/share/tool?canonicalUrl=${encodedUrl}&caption=${encodedText}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 sm:h-5 sm:w-5 fill-current">
          <path d="M14.563 24c-5.093 0-7.031-3.756-7.031-6.411V9.747H5.116V6.648c3.63-1.313 4.512-4.596 4.71-6.469C9.84.051 9.941 0 9.999 0h3.517v6.114h4.801v3.633h-4.82v7.47c.016 1.001.375 2.371 2.207 2.371h.09c.631-.02 1.486-.205 1.936-.419l1.156 3.425c-.436.636-2.4 1.374-4.339 1.42z" />
        </svg>
      ),
    },
    {
      id: "email",
      label: "Email",
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodedText}%20${encodedUrl}`,
      icon: <Mail className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.1]" />,
    },
  ];

  return (
    <div ref={containerRef} className="relative inline-flex items-center">
      {/* Circular Share Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Share Duolingo Plus"
        aria-expanded={open}
        className={`group relative flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border transition ${
          open
            ? "border-[#58CC02] bg-[#EAF8DE] text-[#46A302] shadow-[0_0_0_3px_rgba(88,204,2,0.16)]"
            : "border-[#58CC02]/35 bg-[#F4FBEF] text-[#46A302] hover:border-[#58CC02] hover:bg-[#EBF7E0]"
        }`}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#58CC02]/15 transition group-hover:scale-105">
          <Share2 className="h-3.5 w-3.5 stroke-[2.2]" />
        </span>
      </button>

      {/* Mobile Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            onPointerDown={() => setOpen(false)}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-[1px] sm:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Popover / Mobile Sheet Card */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={sheetRef}
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-x-4 bottom-4 z-50 mx-auto max-h-[calc(100vh-5rem)] w-auto max-w-[340px] overflow-y-auto overscroll-contain rounded-xl border border-[#58CC02]/45 bg-gradient-to-b from-[#F6FCEF] to-[#ECF8E1] p-3.5 shadow-[0_16px_36px_-12px_rgba(70,163,2,0.32)] ring-1 ring-[#58CC02]/20 sm:absolute sm:inset-x-auto sm:top-1/2 sm:right-auto sm:bottom-auto sm:left-[calc(100%+12px)] sm:mx-0 sm:max-h-none sm:w-[258px] sm:-translate-y-1/2 sm:overflow-visible"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#58CC02]/25 pb-2.5">
              <span className="text-[11px] font-bold tracking-[0.12em] text-[#357A00] uppercase">
                Share via
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close share menu"
                className="rounded-md p-1.5 text-[#46A302]/75 transition hover:bg-[#58CC02]/15 hover:text-[#2D6900] sm:p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 3x3 Responsive Square Icon Grid */}
            <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-2.5">
              {shareOptions.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex aspect-square min-h-[56px] touch-manipulation items-center justify-center rounded-lg border border-[#58CC02]/35 bg-[#E6F5D8]/85 text-[#2D6900] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition hover:border-[#58CC02] hover:bg-[#58CC02]/20 hover:text-[#1E1E1C] active:scale-[0.96] sm:min-h-0"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}