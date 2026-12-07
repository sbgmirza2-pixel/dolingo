"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, X, Send, Link2, Check, Mail, Sparkles, Heart } from "lucide-react";

export default function SharePopover({
  title = "Duolingo Plus",
  shareText = "Check out Duolingo Plus — learn 40+ languages with short daily lessons!",
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  const [pageUrl, setPageUrl] = useState("https://duolingoplus.app");
  const containerRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  // Bahir kahin bhi click ya tap karne par ya Escape dabane par auto-close
  useEffect(() => {
    if (!open) return;

    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
    } catch {
      // Fallback ignored
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareOptions = [
    {
      id: "copy",
      label: copied ? "Copied!" : "Copy Link",
      sub: copied ? "Link ready" : "Get link",
      onClick: handleCopy,
      icon: (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#58CC02]/10 text-[#46A302]">
          {copied ? (
            <Check className="h-3.5 w-3.5 stroke-[2.4]" />
          ) : (
            <Link2 className="h-3.5 w-3.5 stroke-[2.2]" />
          )}
        </div>
      ),
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      sub: "Send chat",
      href: `https://api.whatsapp.com/send?text=${encodedText}%20${encodedUrl}`,
      icon: (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#58CC02]/10 text-[#46A302]">
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 fill-none stroke-current"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
            <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
          </svg>
        </div>
      ),
    },
    {
      id: "telegram",
      label: "Telegram",
      sub: "Share now",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      icon: (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#58CC02]/10 text-[#46A302]">
          <Send className="h-3.5 w-3.5 stroke-[2.1]" />
        </div>
      ),
    },
    {
      id: "reddit",
      label: "Reddit",
      sub: "Share post",
      href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedText}`,
      icon: (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-[#FF4500]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm5.03-9.22a1.48 1.48 0 0 1-.42 1.04c.03.18.05.36.05.55 0 2.24-2.61 4.06-5.83 4.06s-5.83-1.82-5.83-4.06c0-.19.02-.37.05-.55a1.48 1.48 0 0 1-.42-1.04 1.48 1.48 0 0 1 2.52-1.05c1-.68 2.34-1.11 3.82-1.16l.72-3.39a.35.35 0 0 1 .41-.27l2.4.51a1.05 1.05 0 1 1-.16.74l-2.06-.44-.63 2.98c1.45.06 2.76.49 3.75 1.16a1.48 1.48 0 0 1 2.52 1.05zM9.25 13.5a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm5.5 0a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zm-5.15 3.47a.3.3 0 0 1 .42-.03c.41.34 1.05.53 1.56.53s1.15-.19 1.56-.53a.3.3 0 0 1 .39.46c-.53.44-1.26.68-1.95.68s-1.42-.24-1.95-.68a.3.3 0 0 1-.03-.43z" />
          </svg>
        </div>
      ),
    },
    {
      id: "x",
      label: "X (Twitter)",
      sub: "Post tweet",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      icon: (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-[#1E1E1C]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>
      ),
    },
    {
      id: "facebook",
      label: "Facebook",
      sub: "Share post",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-[#1877F2]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
          </svg>
        </div>
      ),
    },
    {
      id: "email",
      label: "Email",
      sub: "Send email",
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodedText}%20${encodedUrl}`,
      icon: (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#58CC02]/10 text-[#46A302]">
          <Mail className="h-3.5 w-3.5 stroke-[2.1]" />
        </div>
      ),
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
        className={`group relative flex h-10 w-10 items-center justify-center rounded-full border transition ${
          open
            ? "border-dashed border-[#58CC02]/60 bg-[#F4FBEF] text-[#46A302]"
            : "border-slate-200 bg-[#F7FAF4] text-[#46A302] hover:border-dashed hover:border-[#58CC02]/60 hover:bg-[#F0F9E8]"
        }`}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EBF7E0] transition group-hover:scale-105">
          <Share2 className="h-3.5 w-3.5 stroke-[2.2]" />
        </span>

        {open && (
          <span className="absolute -right-1.5 h-1.5 w-1.5 rounded-full bg-[#58CC02]" />
        )}
      </button>

      {/* Right-Side Share Popover Card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: -6, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -5, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2.5 z-50 w-[270px] rounded-xl border border-slate-200/90 bg-white shadow-[0_12px_30px_-10px_rgba(15,23,42,0.14)] sm:top-1/2 sm:left-[calc(100%+12px)] sm:mt-0 sm:w-[300px] sm:-translate-y-1/2"
          >
            {/* Left Pointer Arrow on Desktop */}
            <div className="hidden sm:block absolute top-1/2 -left-1.5 h-3 w-3 -translate-y-1/2 rotate-45 border-b border-l border-slate-200/90 bg-white" />

            {/* Compact Header */}
            <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F9E9] text-[#46A302]">
                  <Send className="h-4 w-4 stroke-[2.1]" />
                </div>
                <div className="leading-tight">
                  <h3 className="text-sm font-bold text-[#1E1E1C]">
                    Share <span className="text-[#46A302]">{title}</span>
                  </h3>
                  <p className="text-[11px] font-normal text-[#5C5B58]">
                    Spread the word &amp; help others.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close share menu"
                className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Compact 3-Column Grid */}
            <div className="grid grid-cols-3 gap-1.5 px-3 pb-3">
              {shareOptions.map((item) => {
                const cardClasses =
                  "flex flex-col items-center justify-center rounded-lg border border-slate-100 bg-white px-1.5 py-2 text-center transition hover:border-[#58CC02]/40 hover:bg-[#F9FCF6] active:scale-[0.98]";

                if (item.href) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cardClasses}
                    >
                      {item.icon}
                      <span className="mt-1.5 text-[11px] font-semibold leading-tight text-[#1E1E1C]">
                        {item.label}
                      </span>
                      <span className="text-[9.5px] font-normal text-[#7A7975]">
                        {item.sub}
                      </span>
                    </a>
                  );
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className={cardClasses}
                  >
                    {item.icon}
                    <span className="mt-1.5 text-[11px] font-semibold leading-tight text-[#1E1E1C]">
                      {item.label}
                    </span>
                    <span className="text-[9.5px] font-normal text-[#7A7975]">
                      {item.sub}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Compact Bottom Strip */}
            <div className="flex items-center justify-between gap-2 rounded-b-xl border-t border-[#58CC02]/15 bg-[#F4FBEF] px-3.5 py-2">
              <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-[#3E433B]">
                <Sparkles className="h-3 w-3 shrink-0 text-[#58CC02]" />
                <span>
                  Thanks for <span className="font-semibold text-[#46A302]">sharing</span> today!
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLiked((prev) => !prev)}
                aria-label="Appreciate"
                className="shrink-0 text-[#46A302] transition hover:scale-110"
              >
                <Heart
                  className={`h-3.5 w-3.5 ${liked ? "fill-[#58CC02] text-[#58CC02]" : ""}`}
                />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}