import { aboutContent, stats } from "@/data/content";
import Link from "next/link";

export const metadata = { title: "About – Merryhill School" };

export default function AboutPage() {
  return (
    <>
      {/* Hero banner */}
      <section className="section-pad text-center" style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)" }}>
        <div className="container-lg">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">{aboutContent.headline}</h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">{aboutContent.intro}</p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[var(--color-surface-alt)]">
        <div className="container-lg section-pad !py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl font-extrabold" style={{ color: "var(--color-primary)" }}>{s.value}</p>
              <p className="mt-1 text-sm text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Content sections */}
      <section className="section-pad">
        <div className="container-lg space-y-16">
          {aboutContent.sections.map((s, i) => (
            <div key={s.title} className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className="md:w-1/3 flex justify-center">
                <div className="w-48 h-48 rounded-[var(--radius-lg)] flex items-center justify-center text-6xl" style={{ background: "var(--color-surface-alt)" }}>
                  {["🏫", "🤝", "🛡️", "🥗"][i]}
                </div>
              </div>
              <div className="md:w-2/3">
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <p className="mt-4 text-gray-600 leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad text-center" style={{ background: "var(--color-surface-alt)" }}>
        <div className="container-lg">
          <h2 className="text-3xl font-bold">Come See For Yourself</h2>
          <p className="mt-3 text-gray-600 max-w-lg mx-auto">Nothing compares to visiting our campus in person. We&apos;d love to show you around.</p>
          <Link href="/contact" className="btn-primary mt-6">Schedule a Tour</Link>
        </div>
      </section>
    </>
  );
}
