import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { blogs, getBlogBySlug } from "../../../data/blogs";

export function generateStaticParams() {
  return blogs.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: `${post.title} | Duolingo Plus Guide`,
    description: post.excerpt,
  };
}

function BlogArticleContent({ paramsPromise }) {
  return <ResolvedBlogArticle paramsPromise={paramsPromise} />;
}

async function ResolvedBlogArticle({ paramsPromise }) {
  const { slug } = await paramsPromise;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mt-6 text-left">
      <h1 className="font-display text-3xl font-bold tracking-tight text-[#1E1E1C] sm:text-4xl">
        {post.title}
      </h1>

      <p className="mt-4 text-[14.5px] leading-[1.75] text-[#5C5B58]">
        {post.excerpt}
      </p>

      <div className="mt-8 space-y-9 border-t border-slate-200/80 pt-8">
        {post.sections.map((section) => {
          const imgs = section.images?.length
            ? section.images
            : section.image
            ? [section.image]
            : [];

          return (
            <section key={section.heading}>
              <div className="inline-block">
                <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-2 h-0.5 w-full bg-slate-200/80">
                  <div className="h-0.5 w-14 bg-[#58CC02]" />
                </div>
              </div>

              {section.paragraphs?.map((para, idx) => (
                <p
                  key={idx}
                  className="mt-3 text-[14px] leading-[1.75] text-[#5C5B58]"
                >
                  {para}
                </p>
              ))}

              {imgs.length > 0 && (
                <div
                  className={`mt-5 ${
                    imgs.length > 1
                      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
                      : ""
                  }`}
                >
                  {imgs.map((img, i) => (
                    <figure
                      key={i}
                      className={`flex flex-col justify-between rounded-lg border border-[#58CC02]/35 bg-white p-3 ring-1 ring-[#58CC02]/15 ${
                        imgs.length === 1 ? "mx-auto max-w-sm" : ""
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="mx-auto max-h-[500px] w-full rounded-md object-contain"
                      />
                      {img.alt && (
                        <figcaption className="mt-2.5 border-t border-[#58CC02]/15 pt-2 text-center text-[12px] font-medium text-[#1E1E1C]">
                          {img.alt}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}

              {section.bullets?.length > 0 && (
                <div className="relative mt-5 space-y-4">
                  {section.bullets.map((bullet, idx) => {
                    const isLast = idx === section.bullets.length - 1;
                    return (
                      <div
                        key={idx}
                        className="relative flex items-start gap-4"
                      >
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className="absolute top-7 left-3.5 h-[calc(100%+4px)] w-px bg-slate-200/90"
                          />
                        )}
                        <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#FAFAFA] text-xs font-medium text-[#5C5B58]">
                          {idx + 1}
                        </span>
                        <p className="pt-0.5 text-[14px] leading-[1.72] text-[#3E433B]">
                          {bullet}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}

              {section.items?.length > 0 && (
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {section.items.map((item) => (
                    <div
                      key={item.title}
                      className="group relative flex overflow-hidden rounded-lg border border-[#58CC02]/35 bg-white/85 ring-1 ring-[#58CC02]/15 backdrop-blur-md transition duration-200 hover:border-[#58CC02]/75 hover:bg-[#F4FBEF]/55 hover:ring-[#58CC02]/30"
                    >
                      <div className="w-1.5 shrink-0 bg-[#58CC02]/45 transition-colors group-hover:bg-[#58CC02]" />
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <h3 className="font-display text-[16px] font-bold leading-snug text-[#1E1E1C] transition-colors group-hover:text-[#46A302]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-[1.72] text-[#5C5B58]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {section.table && (
                <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200/90">
                  <table className="w-full border-collapse text-left text-[13px]">
                    <thead className="bg-[#F4FBEF] text-[#1E1E1C]">
                      <tr>
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            className="border-b border-slate-200 px-4 py-3 font-bold"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 bg-white text-[#5C5B58]">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${
                                cIdx === 0 ? "font-semibold text-[#1E1E1C]" : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          );
        })}

        {post.faqs?.length > 0 && (
          <section className="border-t border-slate-200/80 pt-8">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#1E1E1C] sm:text-2xl">
              Frequently Asked <span className="text-[#58CC02]">Questions</span>
            </h2>
            <div className="mt-5 space-y-3.5">
              {post.faqs.map((faq, idx) => (
                <div
                  key={faq.q}
                  className="rounded-lg border border-[#58CC02]/35 bg-white/85 p-5 ring-1 ring-[#58CC02]/15 backdrop-blur-md transition hover:border-[#58CC02]/65 hover:bg-white"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#58CC02]/15 text-xs font-extrabold text-[#46A302]">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[15.5px] font-bold text-[#1E1E1C]">
                        {faq.q}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-[1.72] text-[#5C5B58]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}

function ArticleSkeleton() {
  return (
    <div className="mt-6 animate-pulse space-y-4 text-left">
      <div className="h-9 w-3/4 rounded bg-slate-200/80" />
      <div className="h-4 w-full rounded bg-slate-200/70" />
      <div className="h-4 w-5/6 rounded bg-slate-200/70" />
      <div className="mt-8 h-48 w-full rounded-lg bg-slate-100" />
    </div>
  );
}

export default function BlogPostPage({ params }) {
  return (
    <div className="min-h-screen bg-white text-[#1E1E1C]">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pt-10 pb-16 sm:px-6 sm:pt-12">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#5C5B58] transition-colors hover:text-[#46A302]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Blogs</span>
        </Link>

        <Suspense fallback={<ArticleSkeleton />}>
          <BlogArticleContent paramsPromise={params} />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}