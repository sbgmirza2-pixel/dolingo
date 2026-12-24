import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { blogs } from "../../data/blogs";

const BASE_URL = "https://duolingoplus.net";
const PAGE_URL = `${BASE_URL}/blogs`;

export const metadata = {
  title: "Duolingo Guides & Blogs",
  description:
    "Explore helpful guides about Duolingo features, Hearts, Super plans, and learning tools. Get practical tips, MOD APK information, Android installation steps, and solutions to common problems.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Duolingo Guides & Blogs ",
    description:
      "Explore helpful guides about Duolingo features, Hearts, Super plans, and learning tools. Get practical tips, MOD APK information, Android installation steps, and solutions to common problems.",
    url: PAGE_URL,
    siteName: "Duolingo Plus Guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Duolingo Guides & Blogs ",
    description:
      "Explore helpful guides about Duolingo features, Hearts, Super plans, and learning tools. Get practical tips, MOD APK information, Android installation steps, and solutions to common problems.",
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Duolingo Blogs & Guides",
  url: PAGE_URL,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: blogs.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${PAGE_URL}/${post.slug}`,
      name: post.title,
    })),
  },
};

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-white text-[#1E1E1C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-12">
        <div className="max-w-2xl text-left">
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#1E1E1C] sm:text-4xl">
            Duolingo <span className="text-[#58CC02]">Blogs &amp; Guides</span>
          </h1>
          <p className="mt-3 text-[14px] leading-[1.72] text-[#5C5B58]">
            Explore helpful guides about Duolingo features, Hearts, Super plans,
            and learning tools. Get practical tips, MOD APK information, Android
            installation steps, and solutions to common problems.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {blogs.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group relative flex h-full min-h-[210px] overflow-hidden rounded-none border border-[#58CC02]/35 bg-white/85 text-left ring-1 ring-[#58CC02]/15 backdrop-blur-md transition duration-200 hover:border-[#58CC02]/75 hover:bg-[#F4FBEF]/55 hover:ring-[#58CC02]/30"
            >
              <div className="w-1.5 shrink-0 bg-[#58CC02]/45 transition-colors group-hover:bg-[#58CC02]" />

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="h-2 w-2 rounded-full bg-[#58CC02]/40 transition group-hover:scale-125 group-hover:bg-[#58CC02]" />
                  </div>

                  <h2 className="mt-3 font-display text-lg font-bold leading-snug text-[#1E1E1C] transition-colors group-hover:text-[#46A302]">
                    {post.title}
                  </h2>

                  <p className="mt-2 text-[13.5px] leading-[1.7] text-[#5C5B58]">
                    {post.excerpt}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}