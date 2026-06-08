"use client";

import { useState } from "react";

export default function GeneratePage() {
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [contentType, setContentType] = useState("blog");
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult("");

    const response = await fetch("/api/generate-content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ businessName, businessType, contentType, topic }),
    });

    const data = await response.json();

    if (!response.ok) {
      setResult(data.error || "Something went wrong.");
    } else {
      setResult(data.content);
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold">Generate Business Content</h1>

        <p className="mt-4 text-slate-300">
          Create blog posts, social media, and Google Business content tailored to your local market.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div>
            <label className="block text-sm font-medium">Business Name</label>
            <input
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g., Joe's Plumbing"
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Business Type</label>
            <input
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              placeholder="e.g., Plumbing services in Chicago"
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Content Type</label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white"
            >
              <option value="blog">Blog Post</option>
              <option value="social">Social Media Post</option>
              <option value="google">Google Business Post</option>
              <option value="email">Email Newsletter</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Topic</label>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Common plumbing issues in winter"
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white hover:bg-amber-400 disabled:opacity-60"
          >
            {loading ? "Generating..." : "Generate Content"}
          </button>
        </form>

        {result && (
          <div className="mt-8 whitespace-pre-wrap rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-100">
            {result}
          </div>
        )}
      </div>
    </main>
  );
}
