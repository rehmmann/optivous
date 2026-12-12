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

export default function HelpCareAICase() {
  return (
    <>
      <Navbar />
      <article className="pt-16 bg-ivory">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 border-b border-stone-200">
          <div className="flex items-center gap-4 mb-8 flex-wrap">
            <ClientLogo slug="helpcare-ai" name="HelpCare AI" size="lg" />
            <span className="h-px flex-1 bg-stone-200 hidden sm:block"></span>
            <span className="text-xs font-mono tracking-widest text-navy-600 uppercase border border-navy-600/30 px-2 py-1">
              Healthcare AI
            </span>
          </div>
          <div className="flex items-baseline gap-4 flex-wrap mb-10">
            <span className="font-serif text-5xl md:text-6xl font-bold text-navy-600">4</span>
            <span className="text-lg text-stone-600 font-mono">enterprise healthcare deals secured</span>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-stone-200 pt-8">
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Who they are</dt>
              <dd className="text-stone-700 leading-relaxed">HelpCare AI delivers AI-driven solutions for healthcare providers, focused on patient care and operational efficiency.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Before</dt>
              <dd className="text-stone-700 leading-relaxed">They struggled to reach the right decision-makers and validate their technology with enterprise buyers.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Result</dt>
              <dd className="text-stone-700 leading-relaxed">4 enterprise healthcare deals secured, plus stronger market credibility and a growing referral pipeline.</dd>
            </div>
          </dl>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-16">
            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Situation</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                HelpCare AI&apos;s technology spans predictive analytics, real-time monitoring, and
                workflow automation — genuinely capable tools for healthcare operators. The gap wasn&apos;t
                the product. It was market access: a young AI vendor with no established track record,
                trying to get in front of risk-averse healthcare buyers who don&apos;t take cold pitches
                seriously.
              </p>
              <IndexList
                items={[
                  "Reaching the actual decision-makers inside large, bureaucratic healthcare organizations.",
                  "Proving the technology's value with no enterprise reference clients yet in place.",
                  "Standing out in a healthcare AI category crowded with vague, interchangeable claims.",
                ]}
              />
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Approach</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                The goal was narrow on purpose: connect HelpCare AI with a handful of enterprise healthcare
                buyers credible enough to become reference clients for everything that followed.
              </p>
              <div className="space-y-6 text-lg text-stone-700 leading-relaxed">
                <p>
                  <span className="text-ink font-semibold">Tailored outreach.</span> Personalized campaigns
                  aimed directly at healthcare decision-makers, built around each prospect&apos;s specific
                  operational pain points rather than a generic AI pitch.
                </p>
                <p>
                  <span className="text-ink font-semibold">Proof over promises.</span> Concrete case
                  material and outcomes replaced abstract capability claims, giving prospects something
                  tangible to evaluate instead of a sales deck.
                </p>
                <p>
                  <span className="text-ink font-semibold">Disciplined follow-up.</span> A lead
                  qualification and nurturing process kept high-potential conversations moving instead of
                  going cold in someone&apos;s inbox.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Outcome</h2>
              <IndexList
                items={[
                  "4 enterprise healthcare deals secured in areas where HelpCare AI's technology had the most direct impact.",
                  "Reference relationships that position HelpCare AI as a credible partner for future healthcare deals.",
                  "A visible foothold in the healthcare AI market where previously there was none.",
                ]}
              />
              <p className="text-lg text-stone-700 leading-relaxed mt-8">
                The 4 deals weren&apos;t the real win — the credibility they unlock is. HelpCare AI now has
                reference clients instead of a pitch deck, which changes every conversation that follows.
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
