"use client";

import { FormEvent, useState } from "react";

import { email } from "@/lib/portfolio";

export function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-center lg:col-span-5">
          <span className="inline-block border-l-2 border-fg px-3 py-1 font-mono text-xs tracking-[0.2em] text-dim uppercase">
            Ready to Connect
          </span>
          <h2 className="mt-6 text-3xl font-semibold tracking-[-0.028em] sm:text-4xl md:text-5xl lg:text-6xl">
            Ready to build something extraordinary.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-mid sm:text-lg">
            Whether you&apos;re looking for a technical lead, a full-stack
            architect, or just want to talk about system design - my inbox is
            always open.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-bd bg-card">
                <span className="material-symbols-outlined text-fg">
                  alternate_email
                </span>
              </div>
              <div>
                <p className="font-mono text-xs tracking-wider text-dim uppercase">
                  Direct Mail
                </p>
                <a
                  href={`mailto:${email}`}
                  className="break-all text-lg font-semibold sm:text-xl"
                >
                  {email}
                </a>
              </div>
            </div>

            <div className="border-t border-bd pt-6">
              <p className="font-mono text-xs tracking-[0.2em] text-dim uppercase">
                Social Ecosystem
              </p>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://github.com/Bikram-sharma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-bd bg-card text-mid transition-colors hover:bg-card-2 hover:text-fg"
                >
                  <span className="material-symbols-outlined">terminal</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/bikram-sharma-16b3a5170/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-bd bg-card text-mid transition-colors hover:bg-card-2 hover:text-fg"
                >
                  <span className="material-symbols-outlined">share</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-xl border border-bd bg-card p-5 sm:p-7 md:p-10 lg:p-12">
            {isSubmitted ? (
              <div className="relative z-10 flex min-h-[340px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-bd bg-card-2">
                  <span className="material-symbols-outlined text-4xl text-fg">
                    check_circle
                  </span>
                </div>
                <h3 className="text-2xl font-semibold sm:text-3xl">
                  Message received
                </h3>
                <p className="mt-3 max-w-sm text-mid">
                  Your message has been received. I&apos;ll get back to you
                  soon.
                </p>
                <button
                  className="mt-8 border-b border-fg font-mono text-fg"
                  onClick={() => setIsSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                className="relative z-10 space-y-6 sm:space-y-8"
                onSubmit={handleSubmit}
              >
                <label className="block space-y-2">
                  <span className="block font-mono text-xs tracking-wider text-dim uppercase">
                    Identity
                  </span>
                  <input
                    required
                    className="w-full rounded-xl border border-bd bg-inputbg p-3.5 text-base text-fg outline-none placeholder:text-dim focus:border-bd-2 sm:p-4 sm:text-lg"
                    placeholder="John Doe"
                  />
                </label>
                <label className="block space-y-2">
                  <span className="block font-mono text-xs tracking-wider text-dim uppercase">
                    Email Gateway
                  </span>
                  <input
                    required
                    type="email"
                    className="w-full rounded-xl border border-bd bg-inputbg p-3.5 text-base text-fg outline-none placeholder:text-dim focus:border-bd-2 sm:p-4 sm:text-lg"
                    placeholder="john@company.com"
                  />
                </label>
                <label className="block space-y-2">
                  <span className="block font-mono text-xs tracking-wider text-dim uppercase">
                    Transmission
                  </span>
                  <textarea
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-bd bg-inputbg p-3.5 text-base text-fg outline-none placeholder:text-dim focus:border-bd-2 sm:p-4 sm:text-lg"
                    placeholder="Describe the mission..."
                  />
                </label>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full rounded-xl border border-fg bg-fg py-4 text-base font-medium text-bg transition-opacity hover:opacity-90 active:scale-95 sm:py-5 sm:text-lg"
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      Send Message
                      <span className="material-symbols-outlined text-base">
                        send
                      </span>
                    </span>
                  </button>
                  <p className="mt-4 text-center font-mono text-xs text-dim">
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
