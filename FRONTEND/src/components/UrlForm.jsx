import { useState } from "react";
import axios from "axios";

const UrlForm = () => {
  const [url, setUrl] = useState("http://www.google.com");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const {data} = await axios.post("http://localhost:3000/create" , {url});
    setShortUrl(data);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Background blobs */}
      <div className="fixed left-0 top-24 -z-0 h-80 w-80 rounded-full bg-purple-100 blur-3xl opacity-70" />
      <div className="fixed right-0 top-40 -z-0 h-96 w-96 rounded-full bg-blue-100 blur-3xl opacity-70" />

      {/* Navbar */}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        
        <div className="flex items-center gap-2">
          <div className="text-4xl text-blue-600">🔗</div>
          <h1 className="text-2xl font-bold">
            Short<span className="text-blue-600">URL</span>
          </h1>
        </div>

        <div className="hidden items-center gap-10 md:flex">
          <a href="#" className="text-slate-600 hover:text-blue-600">
            Home
          </a>

          <a href="#" className="text-slate-600 hover:text-blue-600">
            Features
          </a>

          <a href="#" className="text-slate-600 hover:text-blue-600">
            About
          </a>

          <button className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 mx-auto max-w-5xl px-6 pt-20 text-center">

        {/* Badge */}
        <div className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2 text-sm font-medium text-blue-600">
          🔗 Shorten • Share • Track
        </div>

        {/* Heading */}
        <h2 className="text-5xl font-extrabold leading-tight tracking-tight md:text-7xl">
          Shorten Your Long URLs
          <br />
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            in Seconds
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-2xl text-lg text-slate-500 md:text-xl">
          Turn long, messy links into short, shareable URLs.
          Fast, simple, and free.
        </p>

        {/* URL Form */}
        <form
          onSubmit={(e)=>handleSubmit(e)}
          className="mx-auto mt-12 max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50"
        >
          <div className="flex flex-col gap-4 md:flex-row">

            <div className="relative flex-1">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl">
                🔗
              </span>

              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter your URL (e.g. https://example.com)"
                required
                className="h-16 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-14 pr-5 text-base outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              className="h-16 rounded-2xl bg-blue-600 px-10 text-lg font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 active:scale-95"
            >
              Shorten →
            </button>

          </div>

          <p className="mt-4 text-sm text-slate-400">
            By shortening a URL, you agree to our{" "}
            <span className="text-blue-600">Terms of Service</span> and{" "}
            <span className="text-blue-600">Privacy Policy</span>.
          </p>
        </form>

        {/* Result */}
        {shortUrl && (
          <div className="mx-auto mt-6 max-w-4xl rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
            <div className="flex flex-col items-center justify-between gap-4 rounded-xl bg-emerald-50 p-4 sm:flex-row">

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-emerald-100 p-3">
                  🔗
                </div>

                <span className="font-medium text-blue-600">
                  {shortUrl}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-600">
                  ✓ Copied!
                </span>

                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(shortUrl)}
                  className="rounded-lg p-3 text-xl hover:bg-white"
                >
                  📋
                </button>

                <button
                  type="button"
                  className="rounded-lg p-3 text-xl hover:bg-white"
                >
                  ↗
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Features */}
        <div className="mt-20 grid gap-12 md:grid-cols-3">

          <div>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl">
              ⚡
            </div>

            <h3 className="mt-5 text-xl font-bold">
              Fast
            </h3>

            <p className="mt-2 text-slate-500">
              Shorten URLs instantly with one click.
            </p>
          </div>

          <div>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 text-2xl">
              🛡️
            </div>

            <h3 className="mt-5 text-xl font-bold">
              Reliable
            </h3>

            <p className="mt-2 text-slate-500">
              Our service is fast, secure, and always on.
            </p>
          </div>

          <div>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-2xl">
              📊
            </div>

            <h3 className="mt-5 text-xl font-bold">
              Track Links
            </h3>

            <p className="mt-2 text-slate-500">
              See how many people clicked your links.
            </p>
          </div>

        </div>

        {/* Footer */}
        <footer className="py-16 text-slate-400">
          Made with ❤️ using React & Tailwind CSS
        </footer>

      </main>
    </div>
  );
};

export default UrlForm;