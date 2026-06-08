export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center">
        <p className="mb-4 rounded-full border border-amber-400/40 px-4 py-2 text-sm text-amber-200">
          AI Content Generator for Local Businesses
        </p>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
          Never run out of content for your local business.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Generate blog posts, social media content, email newsletters, and 
          Google Business posts tailored to your local market.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="/generate"
            className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white hover:bg-amber-400"
          >
            Generate Content
          </a>

          <a
            href="/pricing"
            className="rounded-xl border border-slate-600 px-6 py-3 font-semibold text-white hover:bg-slate-900"
          >
            See Pricing
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-24 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold">Blog Posts</h2>
          <p className="mt-3 text-slate-300">
            SEO-optimized articles that attract local customers.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold">Social Media</h2>
          <p className="mt-3 text-slate-300">
            Engaging posts for Facebook, Instagram, and LinkedIn.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-xl font-bold">Google Business</h2>
          <p className="mt-3 text-slate-300">
            Regular posts to boost your local search visibility.
          </p>
        </div>
      </section>
    </main>
  );
}
