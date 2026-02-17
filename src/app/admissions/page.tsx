import Link from "next/link";
import { admissionsContent } from "@/data/content";

export const metadata = { title: "Admissions – Merryhill School" };

export default function AdmissionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-pad text-center" style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)" }}>
        <div className="container-lg">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">{admissionsContent.headline}</h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">{admissionsContent.intro}</p>
        </div>
      </section>

      {/* What's included */}
      <section className="section-pad">
        <div className="container-lg md:flex gap-16">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold">What&apos;s Included</h2>
            <p className="mt-3 text-gray-600">Every enrollment comes with a comprehensive set of benefits designed to support your child and your family.</p>
            <ul className="mt-8 space-y-4">
              {admissionsContent.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--color-primary)" }}>✓</span>
                  <span className="text-gray-700">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:w-1/2 mt-12 md:mt-0">
            <h2 className="text-3xl font-bold">Tuition Assistance</h2>
            <p className="mt-3 text-gray-600">We want to make Merryhill accessible for every family. Several assistance options are available.</p>
            <div className="mt-8 space-y-6">
              {admissionsContent.assistance.map((a) => (
                <div key={a.title} className="card p-6">
                  <h3 className="font-semibold text-lg">{a.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{a.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad text-center" style={{ background: "var(--color-surface-alt)" }}>
        <div className="container-lg">
          <h2 className="text-3xl font-bold">Your Child&apos;s Journey Begins Here</h2>
          <p className="mt-3 text-gray-600 max-w-lg mx-auto">Get in touch with our admissions team to learn about tuition rates, availability, and next steps.</p>
          <Link href="/contact" className="btn-primary mt-6">Request Information</Link>
        </div>
      </section>
    </>
  );
}
