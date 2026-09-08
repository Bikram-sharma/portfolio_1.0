import Link from "next/link";

const skillBars = [
  { name: "React / Next.js", level: "95%" },
  { name: "Tailwind / SASS", level: "90%" },
  { name: "JavaScript", level: "95%" },
  { name: "Three.js / WebGL", level: "75%" },
];

const toolKit = [
  "Elixir",
  "Phoenix",
  "PostgreSQL",
  "MongoDB",
  "Datadog",
  "Figma",
  "Git",
  "Agile",
];

const experiences = [
  {
    role: "Software Engineer",
    company: "T3 Cloud",
    period: "Oct 2025 - Present",
    summary:
      "Currently engineering high-impact cloud-native applications, focusing on scalable architecture and modern frontend delivery.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDEpOAPkpHAsfoo9SWsuat8PKqO3f2hPv5_T2cF4p7tRDAVZ3WAcRY9tCypQprkiGCkMCXm56pI99brRqq-5EVgCtw_lw8WaWRBYhb__aNDUG8QL31sYItrH2WAdkimtGWPBZcu03e7ih9aLucrwegH2MBwEKsLQW87d6m_zVk5v2aDp0Gnvv66oxZR4dVGG9q4lpMxpQ6GV80wdW7bNADyQc3ZY5pXJpRz5HEdoAv9gBbsdVAMIxCV1-N5nuIZp-HdAIbVFNPbblE",
  },
  {
    role: "Land Surveyor",
    company: "Gyalsung.Infra",
    period: "Oct 2020 - Mar 2024",
    summary:
      "Responsible for high-precision engineering layouts for over 23km of road infrastructure and 50+ major structural units, ensuring rigorous technical compliance and accuracy.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZIaJD6k3A6T-AN4SfddR4J9BXL8hHIUSpBxLVR4b5haiSwizDEpG5R_mrdg726SC-t-H_9CsKG4D1fWJxuYDKPXhCKn1v_P5qju-LPRoSwye2W-bdvpVWr8_R_6MOgB7N31DEpUQXISyGK4z002eslJdIpJpbbK2aU9pHvuORB1w87Qm7-hHQB7Tp9fc1mlt6rCEpM3u_AFogxjpk_Juss7UuteK3XUP19z2zgGyJj8XWijuqHCHU5F-aqHJbVPyYDe0PRqH42UQ",
  },
];

export function SkillsExperienceSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <div className="mb-10 sm:mb-12 lg:mb-14">
        <span className="font-mono text-xs tracking-[0.2em] text-dim uppercase">
          Stack & Capability
        </span>
        <h2 className="mt-4 max-w-4xl text-3xl leading-tight font-semibold tracking-[-0.028em] text-fg sm:text-4xl md:text-5xl lg:text-6xl">
          Precise execution. High-performance architecture.
        </h2>
      </div>

      <div className="mb-14 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-12 lg:mb-24">
        <article className="rounded-xl border border-bd bg-card p-5 sm:p-6 md:col-span-8 lg:p-8">
          <h3 className="mb-6 text-xl font-semibold sm:mb-8 sm:text-2xl">
            Frontend Engineering
          </h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {skillBars.map((skill) => (
              <div key={skill.name} className="space-y-3">
                <div className="flex items-center justify-between font-mono text-xs uppercase">
                  <span>{skill.name}</span>
                  <span className="text-dim">{skill.level}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-card-2">
                  <div
                    className="h-full rounded-full bg-fg"
                    style={{ width: skill.level }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-fg bg-fg p-5 text-bg sm:p-6 md:col-span-4 lg:p-8">
          <h3 className="text-xl font-semibold sm:text-2xl">Metrics</h3>
          <p className="mt-2 opacity-80">Infrastructure &amp; engineering scale.</p>
          <div className="mt-10 space-y-8">
            <div>
              <div className="text-4xl font-semibold sm:text-5xl">23km+</div>
              <div className="font-mono text-xs tracking-wide uppercase opacity-70">
                Road Layouts
              </div>
            </div>
            <div>
              <div className="text-4xl font-semibold sm:text-5xl">50+</div>
              <div className="font-mono text-xs tracking-wide uppercase opacity-70">
                Structures Managed
              </div>
            </div>
          </div>
        </article>

        <article className="rounded-xl border border-bd bg-card p-5 sm:p-6 md:col-span-4 lg:p-8">
          <h3 className="mb-6 text-xl font-semibold sm:text-2xl">Backend</h3>
          <div className="space-y-3">
            {[
              ["Elixir / Phoenix", "Advanced"],
              ["SQL / NoSQL", "Senior"],
              ["Node.js", "Mid"],
              ["Python", "Mid"],
            ].map(([name, level]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-lg bg-card-2 p-3"
              >
                <span className="font-mono text-sm">{name}</span>
                <span className="text-dim">{level}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-xl border border-bd bg-card p-5 sm:p-6 md:col-span-8 lg:p-8">
          <h3 className="mb-6 text-xl font-semibold sm:text-2xl">
            Development Toolkit
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {toolKit.map((tool) => (
              <div
                key={tool}
                className="rounded-xl border border-bd p-4 text-center font-mono text-sm text-fg"
              >
                {tool}
              </div>
            ))}
          </div>
        </article>
      </div>

      <div className="mb-14 sm:mb-16 lg:mb-20">
        <span className="font-mono text-xs tracking-[0.2em] text-dim uppercase">
          Professional Journey
        </span>
        <h3 className="mt-4 text-3xl font-semibold tracking-[-0.028em] text-fg sm:text-4xl">
          Work Experience
        </h3>

        <div className="mt-8 space-y-8 sm:space-y-10">
          {experiences.map((item) => (
            <article
              key={item.role}
              className="grid grid-cols-1 items-center gap-5 rounded-xl border border-bd bg-card p-4 sm:grid-cols-2 sm:gap-8 sm:p-6"
            >
              <div>
                <h4 className="text-2xl font-semibold text-fg">{item.role}</h4>
                <p className="mt-2 font-mono text-xs tracking-wide text-dim uppercase">
                  {item.company} · {item.period}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-mid sm:text-base">
                  {item.summary}
                </p>
              </div>
              <div className="overflow-hidden rounded-xl border border-bd">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`${item.role} visual`}
                  className="h-44 w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mb-14 sm:mb-16 lg:mb-20">
        <span className="font-mono text-xs tracking-[0.2em] text-dim uppercase">
          Academic Precision
        </span>
        <h3 className="mt-4 text-3xl font-semibold tracking-[-0.028em] text-fg sm:text-4xl">
          Education
        </h3>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          <article className="rounded-xl border border-bd bg-card p-6">
            <h4 className="text-2xl font-semibold text-fg">
              Advanced Software Engineering
            </h4>
            <p className="mt-2 font-mono text-xs tracking-wide text-dim uppercase">
              T3 Cloud
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mid">
              Intensive specialization in modern stack development, cloud
              architecture, and high-performance engineering.
            </p>
          </article>
          <article className="rounded-xl border border-bd bg-card p-6">
            <h4 className="text-2xl font-semibold text-fg">
              Diploma in Survey Engineering
            </h4>
            <p className="mt-2 font-mono text-xs tracking-wide text-dim uppercase">
              JNEC
            </p>
            <p className="mt-3 text-sm leading-relaxed text-mid">
              Core engineering principles, geospatial accuracy, and complex
              structural layout design.
            </p>
          </article>
        </div>
      </div>

      <div className="rounded-3xl border border-bd bg-card p-6 sm:p-8 md:p-12">
        <h3 className="text-2xl font-semibold tracking-[-0.028em] text-fg sm:text-3xl md:text-4xl">
          Ready to architect your next vision?
        </h3>
        <p className="mt-4 max-w-2xl text-mid">
          Bikram Sharma is currently available for high-impact project
          opportunities and engineering roles.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex w-full rounded-xl border border-fg bg-fg px-8 py-3.5 text-center text-base font-medium text-bg transition-opacity hover:opacity-90 sm:w-auto sm:py-4 sm:text-lg"
        >
          Initiate Contact
        </Link>
      </div>
    </section>
  );
}
