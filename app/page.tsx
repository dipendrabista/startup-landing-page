'use client';

import React from "react";
import Link from "next/link";
import CookieConsent from "@/components/CookieConsent";

export default function Home() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [showTop, setShowTop] = React.useState(false);
  const [status, setStatus] = React.useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [form, setForm] = React.useState({ name: '', email: '', message: '' });
  const [nlStatus, setNlStatus] = React.useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [nlEmail, setNlEmail] = React.useState('');

  async function submitContact(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        console.error(data);
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  async function submitNewsletter(e: React.FormEvent) {
    e.preventDefault();
    if (!nlEmail) {
      setNlStatus('error');
      return;
    }
    setNlStatus('sending');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: nlEmail }),
      });
      const data = await res.json();
      if (res.ok) {
        setNlStatus('sent');
        setNlEmail('');
      } else {
        console.error(data);
        setNlStatus('error');
      }
    } catch (err) {
      console.error(err);
      setNlStatus('error');
    }
  }

  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <CookieConsent />
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/20 dark:border-white/10 bg-white/70 dark:bg-gray-900/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 shadow-sm" />
            <span className="font-semibold text-gray-900 dark:text-gray-100">Startly</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
            <a href="#features" className="hover:text-gray-900 dark:hover:text-gray-200">Features</a>
            <a href="#pricing" className="hover:text-gray-900 dark:hover:text-gray-200">Pricing</a>
            <a href="#faq" className="hover:text-gray-900 dark:hover:text-gray-200">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#cta" className="hidden md:inline-flex px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium shadow-sm hover:from-blue-700 hover:to-indigo-700 transition-colors">
              Get Started
            </a>
            <button
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200"
            >
              <span className="block h-0.5 w-5 bg-current mb-1" />
              <span className="block h-0.5 w-5 bg-current mb-1" />
              <span className="block h-0.5 w-5 bg-current" />
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden border-t border-white/20 dark:border-white/10 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
            <nav className="px-4 py-3 flex flex-col text-sm text-gray-700 dark:text-gray-300">
              {[
                ["Features", "#features"],
                ["Pricing", "#pricing"],
                ["FAQ", "#faq"],
                ["Get Started", "#cta"],
              ].map(([label, href]) => (
                <a key={href as string} href={href as string} onClick={() => setMobileOpen(false)} className="py-2">
                  {label as string}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-20 -left-10 h-64 w-64 rounded-full bg-blue-500/25 blur-3xl" />
            <div className="absolute top-24 -right-10 h-72 w-72 rounded-full bg-indigo-500/25 blur-3xl" />
            <div className="absolute bottom-0 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-purple-500/20 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900" />
          </div>
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/70 dark:bg-white/10 backdrop-blur text-blue-700 dark:text-blue-300 text-xs font-medium mb-5 ring-1 ring-black/5 dark:ring-white/10">
              Launch 10x faster with Startly
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-[1.05] mb-5">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                The startup landing that converts
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              Beautiful, responsive, and optimized for conversions. Ship your MVP landing in hours, not weeks.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a href="#pricing" className="px-6 py-3 sm:px-7 sm:py-3.5 text-base sm:text-lg font-semibold rounded-lg text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-600/10 hover:shadow-blue-600/20 transition-all">
                View Pricing
              </a>
              <a href="#features" className="px-6 py-3 sm:px-7 sm:py-3.5 text-base sm:text-lg font-semibold rounded-lg border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur text-gray-900 dark:text-gray-100 hover:bg-white/90 dark:hover:bg-white/10 transition-colors">
                See Features
              </a>
            </div>
          </div>
        </section>

        {/* Blog preview */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                    Latest from the blog
                  </span>
                </h2>
                <p className="text-gray-600 dark:text-gray-400">Updates and tips to help you launch</p>
              </div>
              <Link href="/blog" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
                View all
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[{
                title: "Welcome to Startly",
                slug: "welcome-to-startly",
                excerpt: "A modern starter to ship landings in hours—not weeks."
              },{
                title: "Changelog 0.1.0",
                slug: "changelog-0-1-0",
                excerpt: "Contact/newsletter APIs, Blog pages, and UI polish."
              }].map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{p.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1.5">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Logos */}
        <section className="px-4 sm:px-6 lg:px-8 pb-8">
          <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 opacity-70">
            {['Stripe','Vercel','AWS','Notion','Slack','Linear'].map((name) => (
              <div key={name} className="h-10 rounded bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs text-gray-500 dark:text-gray-400">
                {name}
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="text-3xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Features</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">Everything you need to launch and grow</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                ['Responsive by default','Looks great on any device with no extra tweaking.'],
                ['Analytics-ready','Hook up your favorite analytics in seconds.'],
                ['SEO optimized','Structured metadata and best practices baked in.'],
                ['Fast & accessible','Lighthouse-friendly and WCAG-aware.'],
                ['Built on Next.js','Modern stack with excellent DX.'],
                ['Tailwind styling','Ship beautiful UI fast with utility classes.'],
              ].map(([title,desc]) => (
                <div key={title} className="p-6 rounded-xl border border-white/20 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur ring-1 ring-black/5 dark:ring-white/10">
                  <div className="h-9 w-9 rounded bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1.5">{title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature comparison */}
        <section className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10 sm:mb-12">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                Compare features
              </span>
            </h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left bg-gray-50 dark:bg-gray-800/50">
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">Feature</th>
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">Starter</th>
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">Pro</th>
                    <th className="px-4 py-3 font-semibold text-gray-700 dark:text-gray-300">Scale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {[
                    ['Responsive sections', '✓', '✓', '✓'],
                    ['Newsletter capture', '✓', '✓', '✓'],
                    ['Blog/Changelog', '✓', '✓', '✓'],
                    ['A/B testing ready', '—', '✓', '✓'],
                    ['Multi-language', '—', '—', '✓'],
                    ['Priority support', '—', '—', '✓'],
                  ].map(([feature, s, p, sc]) => (
                    <tr key={feature as string}>
                      <td className="px-4 py-3 text-gray-900 dark:text-gray-100">{feature as string}</td>
                      <td className="px-4 py-3">{s}</td>
                      <td className="px-4 py-3">{p}</td>
                      <td className="px-4 py-3">{sc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10 sm:mb-12">
              <h2 className="text-3xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Simple pricing</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg">Start free, grow as you go</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                ['Starter','$0','Perfect for MVPs',['1 landing','Basic sections','Email capture']],
                ['Pro','$19/mo','For growing startups',['Unlimited landings','A/B testing ready','Export assets']],
                ['Scale','$49/mo','Serious growth teams',['Multi-language','Advanced SEO','Priority support']],
              ].map(([name,price,tagline,features]) => (
                <div key={name as string} className="p-6 rounded-2xl border-2 bg-white dark:bg-gray-900
                  border-gray-200 dark:border-gray-800">
                  <div className="text-center mb-5">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{name as string}</h3>
                    <div className="text-4xl font-extrabold text-gray-900 dark:text-gray-100 mt-1">{price as string}</div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{tagline as string}</p>
                  </div>
                  <ul className="space-y-2 mb-5">
                    {(features as string[]).map((f) => (
                      <li key={f} className="flex items-start">
                        <span className="h-2 w-2 rounded-full bg-blue-600 mt-2 mr-3" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a href="#cta" className="w-full inline-flex justify-center px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium shadow-sm hover:from-blue-700 hover:to-indigo-700 transition-colors">
                    Choose {name as string}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">FAQs</span>
              </h2>
            </div>
            <div className="divide-y divide-white/30 dark:divide-white/10 rounded-xl border border-white/20 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur">
              {[
                ['Can I use this for clients?','Yes, you can use it for client projects.'],
                ['Is this SEO friendly?','Yes, with proper metadata and best practices.'],
                ['Can I customize sections?','Absolutely—everything is Tailwind-based.'],
              ].map(([q,a]) => (
                <div key={q as string} className="p-5 sm:p-6">
                  <p className="font-semibold text-gray-900 dark:text-gray-100">{q as string}</p>
                  <p className="mt-1.5 text-gray-600 dark:text-gray-400">{a as string}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="px-4 sm:px-6 lg:px-8 py-16 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Contact us</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Tell us about your startup—let’s get you launched.
              </p>
              {status === 'sent' ? (
                <div className="mt-6 p-5 sm:p-6 rounded-xl border border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-900/20">
                  <p className="text-green-700 dark:text-green-300 font-medium">Thanks! We received your message.</p>
                  <p className="text-sm text-green-700/80 dark:text-green-300/80 mt-1">We typically reply within 1 business day.</p>
                </div>
              ) : (
              <form onSubmit={submitContact} className="mt-6 p-5 sm:p-6 rounded-xl border border-white/20 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    placeholder="Tell us about your project"
                    required
                  />
                </div>
                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium disabled:opacity-60"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </button>
                  {status === 'error' && <span className="text-red-600 dark:text-red-400 text-sm">Please fill all fields</span>}
                </div>
              </form>
              )}
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Newsletter</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Get product tips and launch updates.</p>
              <form onSubmit={submitNewsletter} className="flex gap-2">
                <input
                  type="email"
                  value={nlEmail}
                  onChange={(e) => setNlEmail(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  placeholder="you@example.com"
                  required
                />
                <button
                  type="submit"
                  disabled={nlStatus === 'sending'}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium disabled:opacity-60"
                >
                  {nlStatus === 'sending' ? 'Joining…' : 'Join'}
                </button>
              </form>
              <div className="mt-2 h-5">
                {nlStatus === 'sent' && <span className="text-green-600 dark:text-green-400 text-sm">Subscribed!</span>}
                {nlStatus === 'error' && <span className="text-red-600 dark:text-red-400 text-sm">Enter a valid email</span>}
              </div>
              <div className="mt-10 p-5 rounded-xl border border-white/20 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Prefer email? <a href="mailto:hello@startly.com" className="text-blue-600 dark:text-blue-400 hover:underline">hello@startly.com</a>
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">We typically reply within 1 business day.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="cta" className="relative overflow-hidden py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-40">
            <div className="absolute -top-20 left-1/3 h-64 w-64 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute -bottom-10 right-1/4 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          </div>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
              Ready to launch your startup?
            </h2>
            <p className="text-lg sm:text-xl text-blue-100 mb-6 sm:mb-8">
              Ship a beautiful landing today and start validating your idea.
            </p>
            <a href="#pricing" className="px-6 py-3 sm:px-8 sm:py-4 text-lg font-semibold rounded-lg bg-white text-blue-600 hover:bg-gray-100 transition-colors inline-flex items-center justify-center shadow">
              Get Started
          </a>
        </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} Startly. All rights reserved.
        </div>
      </footer>

      {/* Back to top */}
      {showTop && (
        <button
          aria-label="Back to top"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 h-11 w-11 rounded-full shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700"
        >
          ↑
        </button>
      )}
    </div>
  );
}