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

export default function VentionCase() {
  return (
    <>
      <Navbar />
      <article className="pt-16 bg-ivory">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 border-b border-stone-200">
          <div className="flex items-center gap-4 mb-8 flex-wrap">
            <ClientLogo slug="vention" name="Vention" size="lg" />
            <span className="h-px flex-1 bg-stone-200 hidden sm:block"></span>
            <span className="text-xs font-mono tracking-widest text-navy-600 uppercase border border-navy-600/30 px-2 py-1">
              Manufacturing Automation
            </span>
          </div>
          <div className="flex items-baseline gap-4 flex-wrap mb-10">
            <span className="font-serif text-5xl md:text-6xl font-bold text-navy-600">+$85K</span>
            <span className="text-lg text-stone-600 font-mono">in additional revenue, one quarter</span>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-stone-200 pt-8">
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Who they are</dt>
              <dd className="text-stone-700 leading-relaxed">Vention is a manufacturing automation platform for designing, ordering, and assembling custom industrial equipment.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Before</dt>
              <dd className="text-stone-700 leading-relaxed">Vention struggled to reach the right decision-makers and relied heavily on costly PPC to fill the pipeline.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Result</dt>
              <dd className="text-stone-700 leading-relaxed">+$85K in additional revenue in a single quarter, with lower acquisition costs and less sales team burnout.</dd>
            </div>
          </dl>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-16">
            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Situation</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                Vention&apos;s platform was already strong — the gap was distribution. The team was
                leaning on expensive PPC to fill the pipeline because outbound wasn&apos;t reliably
                reaching the manufacturing and automation decision-makers who actually buy.
              </p>
              <IndexList
                items={[
                  "Outreach underperformed because it wasn't reaching the right decision-makers in manufacturing and automation.",
                  "The sales team managed a high volume of leads manually, with no reliable way to prioritize them.",
                  "Heavy reliance on costly PPC campaigns masked, rather than solved, a weak prospecting process.",
                ]}
              />
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Approach</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                The target wasn&apos;t more leads — it was better-targeted ones, converted without leaning
                further on paid acquisition.
              </p>
              <div className="space-y-6 text-lg text-stone-700 leading-relaxed">
                <p>
                  <span className="text-ink font-semibold">Pain-point-driven messaging.</span> Outreach
                  built around the real problems Vention solves — high production costs, long lead times,
                  inconsistent quality in custom industrial equipment — instead of a generic platform pitch.
                </p>
                <p>
                  <span className="text-ink font-semibold">Automated, personalized outreach at scale.</span>{" "}
                  Tailored messages with calibrated follow-ups, so no live opportunity went cold waiting on
                  a manual check-in.
                </p>
                <p>
                  <span className="text-ink font-semibold">Lead prioritization.</span> Segmenting leads by
                  urgency and fit so reps spent their time on the opportunities most likely to close, not
                  managing overflow.
                </p>
                <p>
                  <span className="text-ink font-semibold">Reducing paid dependency.</span> As outbound
                  conversion improved, Vention needed fewer dollars from PPC to hit the same pipeline
                  targets.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Outcome</h2>
              <IndexList
                items={[
                  "+$85K in additional revenue in a single quarter from improved lead generation and conversion.",
                  "A repeatable outreach process the sales team could run without manual prospecting.",
                  "Lower cost per acquisition, with less dependence on paid ads to hit pipeline targets.",
                ]}
              />
              <p className="text-lg text-stone-700 leading-relaxed mt-8">
                The quarter&apos;s revenue mattered less than what it replaced: a cheaper, repeatable
                pipeline that doesn&apos;t depend on an ever-growing ad budget.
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
