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

export default function ElateStaffingCase() {
  return (
    <>
      <Navbar />
      <article className="pt-16 bg-ivory">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 border-b border-stone-200">
          <div className="flex items-center gap-4 mb-8 flex-wrap">
            <ClientLogo slug="elate-staffing" name="Elate Staffing Solutions Ltd." size="lg" />
            <span className="h-px flex-1 bg-stone-200 hidden sm:block"></span>
            <span className="text-xs font-mono tracking-widest text-navy-600 uppercase border border-navy-600/30 px-2 py-1">
              Recruitment
            </span>
          </div>
          <div className="flex items-baseline gap-4 flex-wrap mb-10">
            <span className="font-serif text-5xl md:text-6xl font-bold text-navy-600">22</span>
            <span className="text-lg text-stone-600 font-mono">placements in 55 days</span>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-stone-200 pt-8">
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Who they are</dt>
              <dd className="text-stone-700 leading-relaxed">A UK recruitment agency across Industrial, Technical &amp; Engineering, and Commercial sectors.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Before</dt>
              <dd className="text-stone-700 leading-relaxed">Manual lead generation and inconsistent qualification slowed outreach to HR and hiring managers.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Result</dt>
              <dd className="text-stone-700 leading-relaxed">22 placements in 55 days, lead conversion up 50%, response times cut from days to hours.</dd>
            </div>
          </dl>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-16">
            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Situation</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                Elate&apos;s recruiters were good at their jobs but buried in manual work — sourcing,
                qualifying, and following up by hand across Industrial, Technical &amp; Engineering, and
                Commercial accounts. The bottleneck wasn&apos;t talent. It was throughput.
              </p>
              <IndexList
                items={[
                  "Manual sourcing and outreach slowed response time to potential clients and candidates.",
                  "Inconsistent lead qualification let strong opportunities slip through the cracks.",
                  "No scalable way to reach HR and hiring managers across their target sectors.",
                ]}
              />
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Approach</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                Rather than hiring more recruiters, the fix was systems: automate sourcing and outreach so
                the existing team could spend its time closing, not prospecting.
              </p>
              <div className="space-y-6 text-lg text-stone-700 leading-relaxed">
                <p>
                  <span className="text-ink font-semibold">Automated lead sourcing.</span> Verified
                  contact data for HR and hiring managers across Elate&apos;s target sectors, pulled
                  directly from LinkedIn and Apollo rather than hand-built lists.
                </p>
                <p>
                  <span className="text-ink font-semibold">Scaled, personalized outreach.</span> Cold
                  email campaigns running on a fixed weekday schedule, each message tailored to the
                  specific pain points of HR and hiring managers rather than a generic recruiting pitch.
                </p>
                <p>
                  <span className="text-ink font-semibold">Deliverability engineering.</span> Full SPF,
                  DKIM, and DMARC setup so outreach actually landed in inboxes instead of spam folders —
                  the kind of detail that silently kills most cold-outreach systems.
                </p>
                <p>
                  <span className="text-ink font-semibold">A lead pipeline with memory.</span> Every lead
                  tracked in ClickUp through clear stages — interested, not interested, intake — with
                  automated alerts so no response sat unanswered.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Outcome</h2>
              <IndexList
                items={[
                  "22 placements in 55 days, ahead of the original target.",
                  "Lead conversion up 50% against the prior manual process.",
                  "Response time cut from days to hours, before competitors could reach the same candidates.",
                  "The recruiting team scaled output without adding headcount.",
                ]}
              />
              <p className="text-lg text-stone-700 leading-relaxed mt-8">
                None of this required Elate to hire more recruiters — it required the manual bottleneck to
                disappear so the recruiters they already had could do what they do best.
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
