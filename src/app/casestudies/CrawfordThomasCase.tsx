import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CrawfordThomasCase() {
  return (
    <>
      <Navbar />
      <article className="pt-16 bg-ivory">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 border-b border-stone-200">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4 leading-tight">
            Transforming Skepticism into Success: +$100K in a Single Quarter
          </h1>
          <p className="text-xl text-stone-600 font-light">
            Client: Crawford Thomas Recruiting
          </p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-12">
            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">
                Client Background
              </h2>
              <p className="text-lg text-stone-700 leading-relaxed">
                Crawford Thomas Recruiting is a nationwide staffing and recruitment firm, recognized for its
                expertise in connecting employers with top talent. Despite their strong reputation, they
                struggled to scale placements and grow revenue.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">
                Challenges
              </h2>
              <ul className="space-y-4">
                {[
                  "Communicating Value: The team struggled to communicate their value to target clients, which included small to large manufacturing companies.",
                  "Sales Team Burnout: Salespeople were overwhelmed by inefficient processes and inconsistent results.",
                  "Low Lead Conversion: Difficulty converting leads into placements left untapped potential sitting in their pipeline.",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start text-lg text-stone-700"
                  >
                    <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-navy-100 text-navy-700 mr-4 mt-1 text-sm">
                      {index + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">
                Objective
              </h2>
              <p className="text-lg text-stone-700 leading-relaxed">
                To streamline Crawford Thomas&apos;s outreach, better understand their clients&apos; pain
                points, and ultimately increase candidate placements.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">
                Solution
              </h2>
              <div className="space-y-6 text-lg text-stone-700 leading-relaxed">
                <p>
                  <span className="text-ink font-semibold">Pain-Point-Driven Targeting.</span> Rather than
                  targeting prospects by job title or industry alone, we uncovered the core frustrations of
                  Crawford Thomas&apos;s target clients — labor shortages, inefficient hiring processes, and
                  retention issues — and tailored messaging that resonated directly with what they were
                  already frustrated by.
                </p>
                <p>
                  <span className="text-ink font-semibold">Systematic, Automated Outreach.</span> We built an
                  automated email outreach system that sent personalized messages at scale, addressing
                  specific frustrations, asking calibrated questions to spark real conversations, and
                  highlighting exactly how Crawford Thomas could solve each prospect&apos;s hiring challenges.
                </p>
                <p>
                  <span className="text-ink font-semibold">Lead Prioritization &amp; Segmentation.</span> As
                  the volume of leads grew, we helped the team prioritize the most promising opportunities and
                  segment the rest by urgency and potential, keeping their workflow manageable instead of
                  overwhelming.
                </p>
                <p>
                  <span className="text-ink font-semibold">Continuous Quality Control.</span> We continuously
                  optimized the outreach process and regularly reviewed responses to refine messaging and
                  sharpen targeting, keeping lead quality high as volume scaled.
                </p>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">Results</h2>
              <ul className="space-y-4">
                {[
                  "Revenue Growth: +$100K in additional revenue in a single quarter.",
                  "Placement Growth: +39 candidate placements, directly impacting the bottom line.",
                  "Streamlined Pipeline: A more efficient lead generation process that reduced burnout for their sales team.",
                  "Stronger Relationships: Improved client engagement and satisfaction, leading to repeat business.",
                ].map((result, index) => (
                  <li
                    key={index}
                    className="flex items-start text-lg text-stone-700"
                  >
                    <span className="text-navy-700 mr-4 flex-shrink-0 mt-1">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    {result}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">
                Conclusion
              </h2>
              <p className="text-lg text-stone-700 leading-relaxed">
                By replacing generic cold outreach with pain-point-driven messaging, Crawford Thomas
                Recruiting converted more of its pipeline into placements — generating $100K in additional
                revenue and 39 new placements in a single quarter, while reducing burnout across their sales
                team.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-3xl font-bold text-ink mb-6">
                Key Takeaways
              </h2>
              <ul className="space-y-4">
                {[
                  "Targeting prospects by their specific pain points — not just job titles or industries — outperforms generic outreach.",
                  "Automated, personalized messaging at scale can spark real conversations instead of being ignored as cold email.",
                  "Prioritizing and segmenting leads as volume grows keeps a sales team focused instead of overwhelmed.",
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start text-lg text-stone-700"
                  >
                    <span className="text-navy-700 mt-0.5 mr-4 flex-shrink-0">→</span>
                    {item}
                  </li>
                ))}
              </ul>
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
