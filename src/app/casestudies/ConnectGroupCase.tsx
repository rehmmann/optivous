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

export default function ConnectGroupCase() {
  return (
    <>
      <Navbar />
      <article className="pt-16 bg-ivory">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 border-b border-stone-200">
          <div className="flex items-center gap-4 mb-8 flex-wrap">
            <ClientLogo slug="connect-group" name="Connect Group" size="lg" />
            <span className="h-px flex-1 bg-stone-200 hidden sm:block"></span>
            <span className="text-xs font-mono tracking-widest text-navy-600 uppercase border border-navy-600/30 px-2 py-1">
              AI Recruitment
            </span>
          </div>
          <div className="flex items-baseline gap-4 flex-wrap mb-10">
            <span className="font-serif text-5xl md:text-6xl font-bold text-navy-600">+$105K</span>
            <span className="text-lg text-stone-600 font-mono">in additional revenue, one quarter</span>
          </div>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-stone-200 pt-8">
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Who they are</dt>
              <dd className="text-stone-700 leading-relaxed">A recruitment agency specializing in placing top AI talent across industries.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Before</dt>
              <dd className="text-stone-700 leading-relaxed">Inefficient lead generation, imprecise targeting, and sales team burnout limited revenue growth.</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-widest text-stone-600 mb-2">Result</dt>
              <dd className="text-stone-700 leading-relaxed">+$105K in additional revenue in one quarter, with a streamlined pipeline and reduced rep burnout.</dd>
            </div>
          </dl>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-16">
            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Situation</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                Connect Group had real AI recruiting expertise, but the sales engine behind it hadn&apos;t
                kept pace — reps were burning time chasing low-quality leads instead of closing mandates
                they were well positioned to win.
              </p>
              <IndexList
                items={[
                  "Inconsistent pipelines made growth slow and unpredictable.",
                  "Reps spent too much time chasing low-quality leads instead of closing deals.",
                  "Imprecise targeting left outreach campaigns missing the right decision-makers.",
                ]}
              />
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Approach</h2>
              <p className="text-lg text-stone-700 leading-relaxed mb-8">
                The plan combined sharper positioning with an automated engine that could reliably put
                Connect Group in front of companies with active AI hiring mandates.
              </p>
              <div className="space-y-6 text-lg text-stone-700 leading-relaxed">
                <p>
                  <span className="text-ink font-semibold">Mapping buyer pain points.</span> Scarcity of
                  specialized AI talent, slow hiring cycles, and candidate-fit risk — Connect Group&apos;s
                  messaging was rebuilt around these, not a generic recruiting pitch.
                </p>
                <p>
                  <span className="text-ink font-semibold">Targeted, automated outreach.</span> Account
                  selection focused on companies actively building or scaling AI initiatives, with
                  structured multi-touch follow-ups so no lead was dropped.
                </p>
                <p>
                  <span className="text-ink font-semibold">Pipeline discipline.</span> Priority
                  segmentation and automated lead scoring surfaced the highest-value opportunities first,
                  with clearer reporting behind every decision.
                </p>
                <p>
                  <span className="text-ink font-semibold">Less busywork, more selling.</span> Removing
                  repetitive manual prospecting shifted reps&apos; time toward active client conversations
                  and closing.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">The Outcome</h2>
              <IndexList
                items={[
                  "+$105K in additional revenue in a single quarter from more qualified AI talent placements.",
                  "A streamlined lead generation process that improved both prospect volume and lead quality.",
                  "Lower sales team burnout, freeing reps to focus on high-value accounts.",
                ]}
              />
              <p className="text-lg text-stone-700 leading-relaxed mt-8">
                Replacing manual bottlenecks with a data-driven system didn&apos;t just add revenue — it
                gave Connect Group&apos;s sales team a repeatable motion for every quarter after this one.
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
