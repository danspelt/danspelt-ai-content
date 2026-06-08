export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-center text-4xl font-bold">Simple Pricing</h1>
        <p className="mt-4 text-center text-slate-300">
          Never run out of content for your local business.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-bold">Starter</h2>
            <p className="mt-2 text-slate-300">10 content pieces per month.</p>
            <p className="mt-6 text-4xl font-bold">$19</p>
            <a href="/generate" className="mt-6 block rounded-xl bg-amber-500 px-5 py-3 text-center font-semibold">
              Get Started
            </a>
          </div>

          <div className="rounded-2xl border border-amber-500 bg-slate-900 p-6">
            <h2 className="text-2xl font-bold">Business</h2>
            <p className="mt-2 text-slate-300">50 content pieces + all formats.</p>
            <p className="mt-6 text-4xl font-bold">$49</p>
            <a href="/generate" className="mt-6 block rounded-xl bg-amber-500 px-5 py-3 text-center font-semibold">
              Get Started
            </a>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-bold">Agency</h2>
            <p className="mt-2 text-slate-300">Unlimited content + white label.</p>
            <p className="mt-6 text-4xl font-bold">$99</p>
            <a href="/generate" className="mt-6 block rounded-xl bg-amber-500 px-5 py-3 text-center font-semibold">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
