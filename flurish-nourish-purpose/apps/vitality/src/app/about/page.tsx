import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "FNP Vitality is an intelligence platform exploring the science of water, pH, autophagy, fasting, and circadian biology.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="text-sm text-navy-600 hover:text-navy-800 transition-colors mb-6 inline-block"
        >
          ← Home
        </Link>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          About FNP Vitality
        </h1>

        <div className="mt-8 space-y-8 text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">The Question</h2>
            <p>
              <em>&ldquo;What if&rdquo;</em> you could understand the deepest rhythms of your own
              biology? What if the science of water, pH, fasting, autophagy, and circadian rhythm
              were mapped into clear, actionable intelligence — not oversimplified, not hidden
              behind paywalls, and not stripped of nuance?
            </p>
            <p className="mt-3">
              That&rsquo;s the driving question behind <strong>FNP Vitality</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">Five Pillars</h2>
            <p>Vitality is organized around five interconnected pillars of physiological science:</p>
            <ul className="mt-3 space-y-2 list-none">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-sky-400 shrink-0" />
                <span><strong>Water Intelligence</strong> — molecular hydrogen, structured water, hydration biochemistry</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400 shrink-0" />
                <span><strong>pH Balance</strong> — PRAL model, acid-alkaline homeostasis, renal acid load</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-purple-400 shrink-0" />
                <span><strong>Autophagy</strong> — cellular recycling, mTOR/AMPK signaling, longevity pathways</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-amber-400 shrink-0" />
                <span><strong>Fasting</strong> — 7-stage fasting model, protocols from 12:12 to extended water fasts</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-indigo-400 shrink-0" />
                <span><strong>Circadian Biology</strong> — MCTQ chronotyping, phase mapping, light-dark entrainment</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">Evidence-First</h2>
            <p>
              Every entry in the Vitality encyclopedia is classified using a three-tier evidence
              framework:
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li><strong>Tier A — Established Science:</strong> Multiple peer-reviewed studies, meta-analyses, or systematic reviews.</li>
              <li><strong>Tier B — Emerging Research:</strong> Promising studies with growing support but not yet definitive.</li>
              <li><strong>Tier C — Theoretical / Traditional:</strong> Hypotheses, traditional practices, or early-stage research.</li>
            </ul>
            <p className="mt-3">
              We don&rsquo;t present theory as fact. When the science is uncertain, we say so.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">Part of the FNP Platform</h2>
            <p>
              Vitality is one of three editions in the <strong>Flurish Nourish Purpose</strong> (What If) platform:
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li><strong>Herbal Edition</strong> — Botanical intelligence, herbal formulation, and plant-based wellness.</li>
              <li><strong>Cosmetology Edition</strong> — Ingredient science, skin/hair biology, and cosmetic formulation.</li>
              <li><strong>Vitality Edition</strong> — Physiological science, circadian biology, and metabolic optimization.</li>
            </ul>
            <p className="mt-3">
              Each edition stands alone but shares infrastructure: a unified type system, shared UI components,
              and a common evidence framework.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-slate-900 mb-3">Built With</h2>
            <p className="text-sm text-slate-500">
              Next.js 14 · React · TypeScript · Tailwind CSS · Supabase · Framer Motion · Turborepo
            </p>
          </section>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6">
          <Link
            href="/disclaimer"
            className="text-sm text-navy-600 hover:text-navy-800 transition-colors"
          >
            Read our medical disclaimer →
          </Link>
        </div>
      </div>
    </main>
  );
}
