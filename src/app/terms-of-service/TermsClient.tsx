import Link from "next/link";

export default function TermsClient() {
  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-[#0a0d14] text-slate-800 dark:text-slate-200 transition-colors duration-250 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-red-600 dark:text-red-400 font-semibold">Terms of Service</span>
        </nav>

        <header className="mb-10 pb-6 border-b border-slate-200 dark:border-white/10">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Last Updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </p>
        </header>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">1. Agreement to Terms</h2>
            <p>
              By accessing or using the DRAMIX website, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">2. Nature of Service &amp; Indexing Disclaimer</h2>
            <p>
              DRAMIX operates purely as a content directory, aggregator, and search guide for television dramas and series. All video player embeds displayed on DRAMIX are pulled from publicly accessible third-party video sharing platforms (such as YouTube, Dailymotion, or legitimate network distribution channels).
            </p>
            <p>
              DRAMIX does not upload, host, encode, or store media files. We have no direct control over the availability, copyright status, or performance of external third-party streaming links.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">3. Acceptable Use</h2>
            <p>
              You agree not to misuse DRAMIX or assist anyone else in doing so. Specifically, you agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-xs sm:text-sm">
              <li>Engage in automated scraping, data extraction, or bulk ripping of content from our pages without express written consent.</li>
              <li>Attempt to disrupt, overload, or impair the proper functioning of our servers or networks.</li>
              <li>Use DRAMIX for any unlawful, infringing, or malicious activities.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">4. Intellectual Property</h2>
            <p>
              All trademarks, series names, poster art, logos, and third-party media mentioned or depicted on this site belong to their respective copyright holders, broadcast networks, and entertainment corporations. DRAMIX claims no ownership over third-party intellectual property.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">5. Disclaimer of Warranties</h2>
            <p>
              The materials and links on DRAMIX are provided on an &apos;as is&apos; basis. DRAMIX makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">6. Modifications to Terms</h2>
            <p>
              DRAMIX may revise these Terms of Service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these Terms of Service.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs text-slate-500">
          <Link href="/privacy-policy" className="hover:text-red-500 underline">
            Privacy Policy
          </Link>
          <Link href="/dmca" className="hover:text-red-500 underline">
            DMCA Disclaimer
          </Link>
        </div>
      </div>
    </div>
  );
}
