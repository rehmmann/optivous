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

export default function CrawfordThomasCase() {
  return (
    <>
      <Navbar />
      <article className="pt-16 bg-ivory">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 border-b border-stone-200">
          <div className="flex items-center gap-4 mb-8 flex-wrap">
            <ClientLogo slug="crawford-thomas" name="Crawford Thomas Recruiting" size="lg" />
            <span className="h-px flex-1 bg-stone-200 hidden sm:block"></span>
            <span className="text-xs font-mono tracking-widest text-navy-600 uppercase border border-navy-600/30 px-2 py-1">
              Recruitment
            </span>
          </div>
          <div className="flex items-baseline gap-4 flex-wrap mb-10">
            <span className="font-serif text-5xl md:text-6xl font-bold text-navy-600">$100K+</span>
            <span className="text-lg text-stone-600 font-mono">in new revenue within one quarter</span>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-stone-200 pt-8">
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Who they are</dt>
              <dd className="text-stone-700 leading-relaxed">Crawford Thomas is a nationwide staffing and recruitment firm connecting employers with specialist talent.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Before</dt>
              <dd className="text-stone-700 leading-relaxed">The team needed to reach employers with active hiring pressure rather than companies without a current mandate.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Result</dt>
              <dd className="text-stone-700 leading-relaxed">More relevant employer conversations, 39 new placements, and stronger placement opportunities.</dd>
            </div>
          </dl>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-16">
            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Situation</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                Crawford Thomas had the reputation and the candidate network. What wasn&apos;t working was
                getting that story in front of employers who actually had an open mandate to fill — not
                just companies that fit the target profile on paper.
              </p>
              <IndexList
                items={[
                  "Generic outreach struggled to land with manufacturing clients who'd heard every recruiter's pitch before.",
                  "Reps were overwhelmed by inefficient processes that produced inconsistent results.",
                  "Strong leads sat in the pipeline without converting into actual placements.",
                ]}
              />
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Approach</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                The fix wasn&apos;t more volume — it was targeting employers already under hiring pressure,
                with messaging built around their specific frustrations rather than a generic recruiting
                pitch.
              </p>
              <div className="space-y-6 text-lg text-stone-700 leading-relaxed">
                <p>
                  <span className="text-ink font-semibold">Pain-point-driven targeting.</span> Instead of
                  segmenting by job title or industry alone, outreach was built around what Crawford
                  Thomas&apos;s clients were already frustrated by — labor shortages, slow hiring processes,
                  retention issues.
                </p>
                <p>
                  <span className="text-ink font-semibold">Systematic, automated outreach.</span>{" "}
                  Personalized messages at scale, addressing specific frustrations and asking calibrated
                  questions designed to spark a real reply, not a form-letter brush-off.
                </p>
                <p>
                  <span className="text-ink font-semibold">Lead prioritization.</span> As volume grew, the
                  team prioritized the strongest opportunities and segmented the rest by urgency, keeping
                  the pipeline manageable instead of overwhelming.
                </p>
                <p>
                  <span className="text-ink font-semibold">Continuous refinement.</span> Responses were
                  reviewed on an ongoing basis to sharpen messaging and targeting as the campaign scaled.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Outcome</h2>
              <IndexList
                items={[
                  "+$100K in additional revenue in a single quarter.",
                  "39 new candidate placements, directly impacting the bottom line.",
                  "A leaner pipeline process that reduced burnout across the sales team.",
                  "Stronger client relationships that led to repeat business.",
                ]}
              />
              <p className="text-lg text-stone-700 leading-relaxed mt-8">
                Replacing generic cold outreach with pain-point-driven messaging converted more of
                Crawford Thomas&apos;s existing pipeline — the opportunity was already there, it just
                needed the right message to reach it.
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
