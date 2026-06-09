"use client";

import { FormEvent, useState } from "react";

export function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-center lg:col-span-5">
          <span className="inline-block border-l-2 border-primary-container bg-primary-container/10 px-3 py-1 font-mono text-xs tracking-[0.2em] text-primary-container uppercase">
            Ready to Connect
          </span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Ready to build something{" "}
            <span className="text-primary-container">extraordinary</span>.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-on-surface-variant sm:text-lg">
            Whether you&apos;re looking for a technical lead, a full-stack
            architect, or just want to talk about system design - my inbox is
            always open.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-surface-container">
                <span className="material-symbols-outlined text-primary-container">
                  alternate_email
                </span>
              </div>
              <div>
                <p className="font-mono text-xs tracking-wider text-on-surface-variant uppercase">
                  Direct Mail
                </p>
                <p className="break-all text-lg font-semibold sm:text-xl">
                  bikram.sharma@engineer.io
                </p>
              </div>
            </div>

            <div className="border-t border-slate-700 pt-6">
              <p className="font-mono text-xs tracking-[0.2em] text-on-surface-variant uppercase">
                Social Ecosystem
              </p>
              <div className="mt-4 flex gap-3">
                <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-surface-container text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary">
                  <span className="material-symbols-outlined">terminal</span>
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-surface-container text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary">
                  <span className="material-symbols-outlined">share</span>
                </button>
                <button className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700 bg-surface-container text-on-surface-variant transition-colors hover:border-primary-container hover:text-primary">
                  <span className="material-symbols-outlined">public</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border border-slate-700 bg-surface-container-low p-5 sm:p-7 md:p-10 lg:p-12">
            <div className="pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full bg-primary-container/10 blur-3xl" />

            {isSubmitted ? (
              <div className="relative z-10 flex min-h-[340px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-container/20">
                  <span className="material-symbols-outlined text-4xl text-primary-container">
                    check_circle
                  </span>
                </div>
                <h3 className="text-2xl font-bold sm:text-3xl">Transmission Received</h3>
                <p className="mt-3 max-w-sm text-on-surface-variant">
                  Your message has been successfully routed to my primary
                  terminal. I&apos;ll get back to you soon.
                </p>
                <button
                  className="mt-8 border-b border-primary font-mono text-primary"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another transmission
                </button>
              </div>
            ) : (
              <form className="relative z-10 space-y-6 sm:space-y-8" onSubmit={handleSubmit}>
                <label className="block space-y-2">
                  <span className="block font-mono text-xs tracking-wider text-on-surface-variant uppercase">
                    Identity
                  </span>
                  <input
                    required
                    className="w-full rounded-xl border border-slate-700 bg-surface-container p-3.5 text-base text-on-background outline-none focus:border-primary-container sm:p-4 sm:text-lg"
                    placeholder="John Doe"
                  />
                </label>
                <label className="block space-y-2">
                  <span className="block font-mono text-xs tracking-wider text-on-surface-variant uppercase">
                    Email Gateway
                  </span>
                  <input
                    required
                    type="email"
                    className="w-full rounded-xl border border-slate-700 bg-surface-container p-3.5 text-base text-on-background outline-none focus:border-primary-container sm:p-4 sm:text-lg"
                    placeholder="john@company.com"
                  />
                </label>
                <label className="block space-y-2">
                  <span className="block font-mono text-xs tracking-wider text-on-surface-variant uppercase">
                    Transmission
                  </span>
                  <textarea
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-slate-700 bg-surface-container p-3.5 text-base text-on-background outline-none focus:border-primary-container sm:p-4 sm:text-lg"
                    placeholder="Describe the mission..."
                  />
                </label>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="red-pulse w-full rounded-xl bg-primary-container py-4 text-base font-bold text-on-primary-container transition-all active:scale-95 sm:py-5 sm:text-lg"
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      Send Message
                      <span className="material-symbols-outlined text-base">send</span>
                    </span>
                  </button>
                  <p className="mt-4 text-center font-mono text-xs text-on-surface-variant">
                    Your data is transmitted via secure TLS encryption. Expect a
                    response within 24 hours.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
