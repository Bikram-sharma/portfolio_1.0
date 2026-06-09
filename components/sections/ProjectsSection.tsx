const projects = [
  {
    title: "Conchie Assessment Platform",
    stack: ["Next.js", "Elixir", "Phoenix"],
    description:
      "Full-stack development of a sophisticated assessment platform for international clients, leveraging Elixir concurrency and Next.js performance.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCZfIeMs8COumTAKGn9SU54kIlgo6gsoMA90l0Zght-YtVsTOL4YYqePOAX4vd2RBEtfzzXXh5uX-FviTjfhr2cOZtfV-cpkJMAqCElpzHi2ofXWMkx_9NIj_P2n6JFWM2MCrk1Mjy9_Bi1TBiHdGX5HwlFTpWjcoTzqGC7zkkYDEdgE_s5IK3Ji2Xq6ERU3VgPCM7XMSlJO9NPDUPfeObFbpO5SKCQoZCNfa6cb3YBeZJwBYARqsIOjHg6_VPWlDXdPsmUDbcCR60",
    wide: true,
    primaryAction: "View Case",
    secondaryAction: "Tech Stack",
  },
  {
    title: "Ticket Booking System",
    stack: ["React.js", "MongoDB"],
    description:
      "Web application featuring automated downloadable and printable booking confirmations.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAenUCxJcuQXvH2fdC9b25-UED4QBqJ_xufiZLRkIRZ8E66Q2qAfV5gIk6RikVntqWN7IaLw5VtHgBwYgYU6EI-IH7KWOw_FQyfckVPn0QLM2DXknxypLnJfSvrV2MbxaGsqYjsW4f9hEzPuPMlAES_ix3IfsGhTTZelQLZWqmZY0TGG5_TkjERRxCh_EpDInRpXC5iUgUpn-C55lY4dTGaQ5FF3uEHqh4p0xwa9R61YtaFHccZoY1yGskB6KvY_lVNAypW_dEwXHk",
    wide: false,
    primaryAction: "Live Demo",
    secondaryAction: "View Code",
  },
  {
    title: "Auth System with Next.js",
    stack: ["Next.js", "JWT"],
    description:
      "Secure JWT-based authentication system with granular role-based access control and MongoDB persistence.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhyM21C9yuFrZXDsEHZje6yA6JTbnAEhPpHlCSZ6jMLowCQ9em7GvYSfjmKnwI_IFFC2AEHBHUFA3XgM67KQ13V70abxglwkOn6Dle20ntXWUJAQsPtdVOxjnke6FYc7jkpVE8vs0_V1Qzuwxqc0IRg-RBLuew2cc_W7xG5SKaoymWkbNJ2KTha41Ypuu1ii55e9thqcxRlLeg1MJX6LkkOz5qcS1IzO-sSd0C9RvZqdzHpLkw64APx_C-MZ7iXiN8OqXV5tzocWA",
    wide: true,
    primaryAction: "Live Demo",
    secondaryAction: "View Code",
  },
  {
    title: "Drum Machine",
    stack: ["React.js", "Audio API"],
    description:
      "Interactive musical application with low-latency sound triggers and responsive sound control interfaces.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAUcyjOy_ApZMkaLbB43V0UTPUoxW8XkE1tuOoasJ__ErGVAJWoQPgCwa_3bTzz87_jFewj1g5nGb2tudF18LEA0RVbWkAfqmr7rw71bHcLtq2o99lMH0CgfFXAeN9yXOsaCi8PPfrQKmpIefbkiEuhiaO5QSDwrbhu287FD2C465O_9_Fq2uNZQ_T8htXO4cxeVyxSkiClD3up3DKoeLsbnIpm1ePGL6UEXP5bd_eWtBSPoQzN-I4EnP5KqJeGSaNyp0fGZvooLUk",
    wide: true,
    primaryAction: "Live Demo",
    secondaryAction: "View Code",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20">
      <div className="mb-10 sm:mb-12 lg:mb-16">
        <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-on-background sm:text-4xl md:text-5xl lg:text-6xl">
          PROVEN <span className="text-primary-container">IMPLEMENTATIONS</span>
        </h2>
        <p className="max-w-3xl text-base text-on-surface-variant sm:text-lg">
          A selection of full-stack projects, assessment platforms, and
          interactive applications engineered for scalability and performance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className={`group overflow-hidden rounded-xl border border-secondary-container bg-surface-container-low transition-all hover:border-primary-container/60 ${
              index === 0 ? "md:col-span-8" : index === 1 ? "md:col-span-4" : "md:col-span-6"
            }`}
          >
            <div className={`${index === 1 ? "aspect-square" : "aspect-video"} overflow-hidden`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="space-y-4 p-5 sm:p-6 lg:p-8">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border-l-2 border-primary-container bg-primary-container/10 px-3 py-1 font-mono text-xs tracking-wide text-primary-container uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-semibold text-on-background sm:text-2xl">
                {project.title}
              </h3>
              <p className="text-on-surface-variant">{project.description}</p>
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button className="w-full rounded-lg bg-primary-container px-6 py-2 font-semibold text-on-primary-container sm:w-auto">
                  {project.primaryAction}
                </button>
                <button className="w-full rounded-lg border border-on-surface-variant px-6 py-2 text-on-surface-variant sm:w-auto">
                  {project.secondaryAction}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
