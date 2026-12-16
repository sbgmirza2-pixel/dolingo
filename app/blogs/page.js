import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { blogs } from "../../data/blogs";

export const metadata = {
  title: "Duolingo Guides & Blogs | Duolingo Plus Guide",
  description:
    "Explore guides on Duolingo Hearts, Practice Hub, Super Duolingo, MOD APK limitations, Streaks, XP, Leaderboards, and Android APK installation.",
};

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-white text-[#1E1E1C]">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-12">
        <div className="max-w-2xl text-left">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1E1E1C] sm:text-4xl">
            Duolingo <span className="text-[#58CC02]">Blogs &amp; Guides</span>
          </h1>
          <p className="mt-3 text-[14px] leading-[1.72] text-[#5C5B58]">
            Guides covering Duolingo features, plans, learning tips, and
            Android APK installation and troubleshooting.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-[#FAFAFA] p-6 text-left transition hover:border-[#58CC02]/60 hover:bg-white"
            >
              <div>
                <h2 className="font-display text-lg font-bold leading-snug text-[#1E1E1C]">
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="transition-colors hover:text-[#46A302]"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2.5 text-[13.5px] leading-[1.7] text-[#5C5B58]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-200/70 pt-4">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#46A302] transition-colors hover:text-[#1E1E1C]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}