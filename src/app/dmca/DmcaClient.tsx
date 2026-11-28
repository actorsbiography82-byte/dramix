import Link from "next/link";

export default function DmcaClient() {
  return (
    <div className="w-full min-h-screen bg-slate-50 dark:bg-[#0a0d14] text-slate-800 dark:text-slate-200 transition-colors duration-250 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-6">
          <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-red-600 dark:text-red-400 font-semibold">DMCA Disclaimer</span>
        </nav>

        <header className="mb-10 pb-6 border-b border-slate-200 dark:border-white/10">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">
            DMCA Copyright Disclaimer
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Compliance Policy in accordance with 17 U.S.C. § 512
          </p>
        </header>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {/* Important Highlight Box */}
          <div className="p-5 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 text-red-950 dark:text-red-200">
            <h3 className="font-bold text-base mb-1.5 flex items-center gap-2">
              <svg className="w-5 h-5 text-red-600 dark:text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Non-Hosting Statement
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed">
              DRAMIX functions strictly as a digital index, aggregator, and search directory for publicly available video embed links found across the internet (such as YouTube, Dailymotion, and official distributor channels). We do not host, store, upload, rip, or transmit any video files, media archives, or copyrighted streams on our own servers.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">1. Copyright Protection &amp; Respect</h2>
            <p>
              DRAMIX respects the intellectual property rights of content producers, production studios, television networks, and artists worldwide. It is our policy to respond expeditiously to clear, legitimate notices of alleged copyright infringement that comply with the United States Digital Millennium Copyright Act (&ldquo;DMCA&rdquo;).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">2. Notice to Copyright Owners</h2>
            <p>
              Because DRAMIX does not host or store any video media files, our removal capabilities are limited to deleting the index entry, page record, and embedded player iframe pointing to the external third-party host.
            </p>
            <p>
              To effectively remove the video from the internet completely, copyright holders should contact the web host or video platform actually hosting the file (such as YouTube or Dailymotion).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">3. Takedown Request Requirements</h2>
            <p>
              To file a DMCA notice of infringement with DRAMIX, please provide our Designated Copyright Agent with a written communication containing the following:
            </p>
            <ol className="list-decimal pl-6 space-y-2 text-xs sm:text-sm">
              <li>Identification of the copyrighted work claimed to have been infringed, or a representative list of such works.</li>
              <li>Identification of the specific URL(s) on DRAMIX that contain the link to the allegedly infringing material.</li>
              <li>Information reasonably sufficient to permit DRAMIX to contact you (full legal name, physical address, telephone number, and email address).</li>
              <li>A statement that you have a good faith belief that use of the material is not authorized by the copyright owner, its agent, or the law.</li>
              <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
              <li>A physical or electronic signature of a person authorized to act on behalf of the owner.</li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">4. Submitting a Notice</h2>
            <p>
              Please direct all DMCA notices and copyright communications to our dedicated inbox:
            </p>
            <p className="font-mono text-xs sm:text-sm bg-slate-100 dark:bg-white/5 p-3 rounded-xl border border-slate-200 dark:border-white/10 text-red-600 dark:text-red-400">
              Email: dmca@dramix.com
            </p>
            <p className="text-xs text-slate-500">
              Legitimate takedown requests are typically processed within 24 to 48 business hours.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-white/10 flex justify-between items-center text-xs text-slate-500">
          <Link href="/privacy-policy" className="hover:text-red-500 underline">
            Privacy Policy
          </Link>
          <Link href="/terms-of-service" className="hover:text-red-500 underline">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}
