import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientLogo from "@/components/ClientLogo";

function IndexList({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item, index) => (
        <li
          key={index}
          className="flex gap-6 py-4 border-t border-stone-200 first:border-t-0"
        >
          <span className="font-mono text-sm text-stone-400 tabular-nums pt-0.5 flex-shrink-0">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-lg text-stone-700 leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function RegentPeakCase() {
  return (
    <>
      <Navbar />
      <article className="pt-16 bg-ivory">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 border-b border-stone-200">
          <div className="flex items-center gap-4 mb-8 flex-wrap">
            <ClientLogo slug="regent-peak" name="Regent Peak Wealth Advisors" size="lg" />
            <span className="h-px flex-1 bg-stone-200 hidden sm:block"></span>
            <span className="text-xs font-mono tracking-widest text-navy-600 uppercase border border-navy-600/30 px-2 py-1">
              Wealth Management
            </span>
          </div>
          <div className="flex items-baseline gap-4 flex-wrap mb-10">
            <span className="font-serif text-5xl md:text-6xl font-bold text-navy-600">6</span>
            <span className="text-lg text-stone-600 font-mono">qualified introductions in 45 days</span>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-stone-200 pt-8">
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Who they are</dt>
              <dd className="text-stone-700 leading-relaxed">A registered independent advisory firm serving creators of significant wealth, based in Atlanta, Georgia.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Before</dt>
              <dd className="text-stone-700 leading-relaxed">The firm needed curated introductions aligned to its existing ICP, not broad wealth-management prospecting.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Result</dt>
              <dd className="text-stone-700 leading-relaxed">6 qualified introductions in 45 days, 100% sourced through the firm&apos;s existing ICP lens.</dd>
            </div>
          </dl>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-16">
            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Situation</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                Regent Peak&apos;s positioning was already clear: independent advice for business owners,
                executives, multi-generational families, and trustees navigating real financial complexity.
                The constraint wasn&apos;t the offer — it was staying disciplined about who gets introduced,
                in a market where it&apos;s tempting to chase anyone with money instead of the right fit.
              </p>
              <p className="text-lg text-stone-700 leading-relaxed mb-6">
                The job wasn&apos;t to broaden the firm&apos;s market. It was to evaluate prospects against
                Regent Peak&apos;s existing lens:
              </p>
              <IndexList
                items={[
                  "Business owners and entrepreneurs.",
                  "Corporate executives.",
                  "Multi-generational families.",
                  "Trustees and board-level decision-makers.",
                  "Individuals with significant wealth complexity.",
                ]}
              />
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Approach</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                Open conversations with the exact kind of people Regent Peak is already positioned to
                advise — without broadening the offer, changing the client, or manufacturing demand.
              </p>
              <div className="space-y-6 text-lg text-stone-700 leading-relaxed">
                <p>
                  <span className="text-ink font-semibold">Anchor to the firm&apos;s true positioning.</span>{" "}
                  Independent advice, an affluent and complexity-heavy client base, and trust-sensitive,
                  high-touch relationships — the sourcing lens started from what Regent Peak already is,
                  not an aspirational version of it.
                </p>
                <p>
                  <span className="text-ink font-semibold">Filter for fit, not just money.</span>{" "}
                  &ldquo;Wealthy people&rdquo; is too broad a target and usually too shallow a fit. The
                  focus was on people whose circumstances made Regent Peak a reasonable match — discretion,
                  thoughtful planning, long-term strategic guidance.
                </p>
                <p>
                  <span className="text-ink font-semibold">Match the message to the level of trust.</span>{" "}
                  Outreach was measured rather than aggressive, trust-based rather than pitch-based. In
                  wealth management, a loud or generic message drops trust immediately; a proportionate one
                  opens conversations naturally.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Outcome</h2>
              <IndexList
                items={[
                  "6 qualified introductions in the first 45 days.",
                  "100% sourced through Regent Peak's existing ICP lens, not broad prospecting.",
                  "Every introduction aligned with the kind of client the firm is already built to advise.",
                ]}
              />
              <p className="text-lg text-stone-700 leading-relaxed mt-8">
                In trust-heavy markets, the best results come from tighter alignment, not broader outreach.
                When a firm already knows who it&apos;s for, the leverage is evaluating the market through
                that existing lens — not widening it.
              </p>
            </section>
          </div>

          {/* Back Link */}
          <div className="mt-16 border-t border-stone-200 pt-8">
            <Link
              href="/#work"
              className="inline-flex items-center text-navy-700 hover:text-ink font-semibold transition-colors"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Case Studies
            </Link>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
