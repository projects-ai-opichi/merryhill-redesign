import Link from "next/link";
import { hero, pillars, programs, testimonials, stats } from "@/data/content";

export default function Home() {
  return (
    <>
      {/* ── Hero ──────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)" }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full" style={{ background: "var(--color-accent)" }} />
          <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-white" />
        </div>
        <div className="container-lg relative section-pad text-center md:text-left md:flex items-center gap-12">
          <div className="md:w-3/5">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white">
              {hero.headline}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-green-100 max-w-2xl">
              {hero.sub}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href={hero.cta.href} className="btn-primary !bg-[var(--color-accent)] !text-gray-900 text-base hover:!bg-[var(--color-accent-light)]">
                {hero.cta.label}
              </Link>
              <Link href={hero.ctaSecondary.href} className="btn-outline !border-white !text-white hover:!bg-white hover:!text-[var(--color-primary)]">
                {hero.ctaSecondary.label}
              </Link>
            </div>
          </div>
          <div className="hidden md:flex md:w-2/5 justify-center">
            <div className="w-80 h-80 rounded-[var(--radius-lg)] bg-white/10 backdrop-blur-sm flex items-center justify-center text-[120px]">
              🌳
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ─────────────────────── */}
      <section className="bg-[var(--color-surface-alt)]">
        <div className="container-lg section-pad !py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl md:text-4xl font-extrabold" style={{ color: "var(--color-primary)" }}>{s.value}</p>
              <p className="mt-1 text-sm text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Pillars ───────────────────────── */}
      <section className="section-pad" style={{ background: "var(--color-surface)" }}>
        <div className="container-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Why Families Choose Merryhill</h2>
          <p className="mt-3 text-center text-gray-600 max-w-2xl mx-auto">A holistic approach that nurtures the whole child—academically, socially, and emotionally.</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((p) => (
              <div key={p.title} className="card p-8 text-center">
                <span className="text-4xl">{p.icon}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Programs grid ─────────────────── */}
      <section className="section-pad">
        <div className="container-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center">A Program for Every Stage</h2>
          <p className="mt-3 text-center text-gray-600 max-w-2xl mx-auto">From infants to middle schoolers, we offer age-appropriate programs that grow with your child.</p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((p) => (
              <div key={p.slug} className="card p-8 border-t-4" style={{ borderColor: "var(--color-primary)" }}>
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--color-accent)" }}>{p.ages}</p>
                <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{p.summary}</p>
                <Link href="/programs" className="mt-4 inline-block text-sm font-semibold" style={{ color: "var(--color-primary)" }}>
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────── */}
      <section className="section-pad" style={{ background: "var(--color-surface-alt)" }}>
        <div className="container-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-center">What Families Say</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <blockquote key={i} className="card p-8">
                <p className="text-gray-700 leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-4 text-sm font-semibold" style={{ color: "var(--color-primary)" }}>— {t.author}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────── */}
      <section className="section-pad text-center" style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)" }}>
        <div className="container-lg">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to See the Merryhill Difference?</h2>
          <p className="mt-4 text-green-100 text-lg max-w-xl mx-auto">Schedule a private tour or attend our next Open House—we can&apos;t wait to welcome your family.</p>
          <Link href="/contact" className="btn-primary !bg-[var(--color-accent)] !text-gray-900 mt-8 text-lg hover:!bg-[var(--color-accent-light)]">
            Schedule a Tour
          </Link>
        </div>
      </section>
    </>
  );
}
