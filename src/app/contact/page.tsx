"use client";

import { useState } from "react";
import { contactContent, siteConfig } from "@/data/content";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <>
      {/* Hero */}
      <section className="section-pad text-center" style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)" }}>
        <div className="container-lg">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">{contactContent.headline}</h1>
          <p className="mt-4 text-lg text-green-100 max-w-2xl mx-auto">{contactContent.intro}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-lg md:flex gap-16">
          {/* Form */}
          <div className="md:w-1/2">
            <h2 className="text-2xl font-bold">Request Information</h2>
            {submitted ? (
              <div className="mt-8 card p-8 text-center">
                <span className="text-5xl">🎉</span>
                <p className="mt-4 text-lg font-semibold">Thank you!</p>
                <p className="mt-2 text-gray-600">This is a prototype—no data was sent. In production, our admissions team would reach out shortly.</p>
              </div>
            ) : (
              <form
                className="mt-8 space-y-5"
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              >
                {[
                  { label: "Parent / Guardian Name", name: "name", type: "text" },
                  { label: "Email Address", name: "email", type: "email" },
                  { label: "Phone Number", name: "phone", type: "tel" },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{f.label}</label>
                    <input type={f.type} name={f.name} required className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Child&apos;s Age / Grade</label>
                  <input type="text" name="age" className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message (optional)</label>
                  <textarea name="message" rows={4} className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]" />
                </div>
                <button type="submit" className="btn-primary w-full text-center">Submit</button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="md:w-1/2 mt-12 md:mt-0 space-y-8">
            <div className="card p-8">
              <h3 className="font-semibold text-lg">Visit Us</h3>
              <p className="mt-2 text-gray-600 text-sm">{siteConfig.address.street}<br />{siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</p>
            </div>
            <div className="card p-8">
              <h3 className="font-semibold text-lg">Hours</h3>
              <p className="mt-2 text-gray-600 text-sm">{siteConfig.hours}</p>
            </div>
            <div className="card p-8">
              <h3 className="font-semibold text-lg">Phone</h3>
              <p className="mt-2 text-gray-600 text-sm">{siteConfig.phone}</p>
            </div>
            <div className="card p-8">
              <h3 className="font-semibold text-lg">Upcoming Open House</h3>
              <p className="mt-2 text-gray-600 text-sm">{contactContent.openHouse}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
