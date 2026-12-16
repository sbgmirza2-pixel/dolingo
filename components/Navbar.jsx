"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isBlogsActive = pathname === "/blogs" || pathname.startsWith("/blogs/");

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand Logo from /public/logo.webp */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.webp"
            alt="Logo"
            width={150}
            height={50}
            priority
            className="h-13 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 text-sm font-bold text-slate-600 md:flex">
          <Link
            href="/"
            className={`transition hover:text-slate-900 ${
              pathname === "/" ? "text-[#46A302]" : ""
            }`}
          >
            Home
          </Link>
          <Link
            href="/blogs"
            className={`transition hover:text-slate-900 ${
              isBlogsActive
                ? "border-b-2 border-[#58CC02] pb-0.5 text-[#46A302]"
                : ""
            }`}
          >
            Blogs
          </Link>
          <Link
            href="/faqs"
            className={`transition hover:text-slate-900 ${
              pathname === "/faqs" ? "text-[#46A302]" : ""
            }`}
          >
            FAQs
          </Link>
        </nav>

        {/* Desktop Download Button */}
        <div className="hidden items-center md:flex">
          <Link
            href="/download"
            className="flex items-center gap-2 rounded-lg bg-[#58CC02] px-5 py-2 text-sm font-extrabold text-white shadow-[0_3px_0_#46A302] transition hover:bg-[#61E002] active:translate-y-0.5 active:shadow-none"
          >
            <Download className="h-4 w-4" />
            Download
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-bold text-slate-700">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className={pathname === "/" ? "text-[#46A302]" : ""}
            >
              Home
            </Link>
            <Link
              href="/blogs"
              onClick={() => setOpen(false)}
              className={isBlogsActive ? "text-[#46A302]" : ""}
            >
              Blogs
            </Link>
            <Link
              href="/faqs"
              onClick={() => setOpen(false)}
              className={pathname === "/faqs" ? "text-[#46A302]" : ""}
            >
              FAQs
            </Link>
          </nav>
          <div className="mt-4">
            <Link
              href="/download"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#58CC02] py-2.5 text-sm font-extrabold text-white shadow-[0_3px_0_#46A302] active:translate-y-0.5 active:shadow-none"
            >
              <Download className="h-4 w-4" />
              Download
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}