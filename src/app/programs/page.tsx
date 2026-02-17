import Link from "next/link";
import { programs, curriculumComponents } from "@/data/content";

export const metadata = { title: "Programs – Merryhill School" };

export default function ProgramsPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-pad text-center" style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)" }}>
        <div className="container-lg">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">The Perfect Balance of Learning&nbsp;&amp;&nbsp;Play</h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">
            Our proprietary Links to Learning® curriculum links activities across subjects and tailors them to each child&apos;s interests—so learning feels like fun.
          </p>
        </div>
      </section>

      {/* Programs grid */}
      <section className="section-pad">
        <div className="container-lg">
          <h2 className="text-3xl font-bold text-center">Age-Appropriate Programs</h2>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((p) => (
              <div key={p.slug} className="card p-8 border-t-4" style={{ borderColor: "var(--color-primary)" }}>
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-accent)" }}>{p.ages}</p>
                <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{p.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seven components */}
      <section className="section-pad" style={{ background: "var(--color-surface)" }}>
        <div className="container-lg">
          <h2 className="text-3xl font-bold text-center">The Seven Components of Links to Learning</h2>
          <p className="mt-3 text-center text-gray-600 max-w-2xl mx-auto">Each component weaves through daily activities, building skills that spiral upward as children grow.</p>
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {curriculumComponents.map((c, i) => (
              <div key={c.title} className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg" style={{ background: "var(--color-primary)" }}>
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-gray-600 leading-relaxed">{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad text-center" style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)" }}>
        <div className="container-lg">
          <h2 className="text-3xl font-bold text-white">Find the Right Program for Your Child</h2>
          <p className="mt-3 text-green-100 max-w-lg mx-auto">Our admissions team is ready to answer your questions and help you find the perfect fit.</p>
          <Link href="/contact" className="btn-primary !bg-[var(--color-accent)] !text-gray-900 mt-6 hover:!bg-[var(--color-accent-light)]">
            Schedule a Tour
          </Link>
        </div>
      </section>
    </>
  );
}
