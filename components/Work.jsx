import FadeInOnScroll from "./FadeInOnScroll";

// Work.jsx

export default function Work() {
  const projects = [
    {
      name: "GoStock",
      badge: "Next.js",
      featured: true,
      description:
        "Multi-vendor e-commerce platform with dashboards and Stripe payments.",
      impact:
        "Supports customer, vendor, and admin roles in one scalable system.",
      highlightTags: ["Next.js", "PostgreSQL", "Prisma"],
      tags: ["TypeScript", "Stripe", "OpenAI", "Clerk"],
      live: "https://gostock-main-five-xi.vercel.app/",
      github: "https://github.com/NusratAdor/gostock ",
    },
    {
      name: "Project Management",
      badge: "PERN",
      featured: true,
      description:
        "Real-time team collaboration tool with tasks and role-based access.",
      impact: "Handles live updates using WebSocket for multi-user workflows.",
      highlightTags: ["React", "Express.js", "PostgreSQL"],
      tags: ["Redux", "WebSocket", "Inngest"],
      live: "https://projet-management-nine.vercel.app/",
      github: "https://github.com/NusratAdor/project-management-platform",
    },
    {
      name: "LuxeStay",
      badge: "MERN",
      description:
        "Hotel booking platform with Stripe payments and dashboards.",
      impact: "Provides seamless booking and secure payment flow.",
      highlightTags: ["React", "Node.js", "MongoDB"],
      tags: ["Stripe", "Cloudinary", "Clerk"],
      live: "https://quickstay-omega-eight.vercel.app/",
      github: "https://github.com/NusratAdor/hotel-booking-platform",
    },
    {
      name: "UGC Video Generator",
      badge: "AI + PERN",
      description:
        "AI platform that generates short marketing videos from images.",
      impact: "Automates content creation using AI APIs.",
      highlightTags: ["TypeScript", "Express.js", "PostgreSQL"],
      tags: ["Replicate", "Cloudinary", "Prisma"],
      live: "https://ugc-project-tau.vercel.app/",
      github: "https://github.com/NusratAdor/ugc-ai-studio",
    },
    {
      name: "FreshMart",
      badge: "MERN",
      description:
        "Full-stack grocery store with cart, orders, and authentication.",
      impact: "Implements complete e-commerce workflow.",
      highlightTags: ["React", "Node.js", "MongoDB"],
      tags: ["JWT", "Stripe", "Cloudinary"],
      live: "https://freshmart-khaki.vercel.app/",
      github: "https://github.com/NusratAdor/FreshMart",
    },
    {
      name: "Society Management System",
      badge: "MERN",
      description:
        "System for managing housing society operations and payments.",
      impact: "Improves communication with real-time updates.",
      highlightTags: ["React", "Node.js", "MongoDB"],
      tags: ["Socket.io", "SSLCommerz", "i18n"],
      live: "https://gomcs.vercel.app/",
      github: "https://github.com/NusratAdor/housing-society-management-system",
    },
  ];

  return (
    <FadeInOnScroll>
      <section
        id="work"
        className="section-container section-spacing scroll-mt-20"
      >
        {/* Updated Top Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-4">
            Portfolio
          </span>

          <h2 className="heading-lg">Projects</h2>

          <p className="text-muted mt-5 leading-relaxed">
            6 full-stack applications — built, deployed and live.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div
              key={project.name}
              className={`flex flex-col gap-3 rounded-2xl p-5 bg-white dark:bg-slate-900/60 transition-all duration-300
              ${
                project.featured
                  ? "border border-slate-300 dark:border-slate-700"
                  : "border border-slate-200 dark:border-slate-800"
              } hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-700`}
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {project.name}
                </h3>

                <span className="text-[10px] px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-700/40">
                  {project.badge}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {project.description}
              </p>

              {/* Impact */}
              <p className="text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                {project.impact}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.highlightTags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2.5 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-700/50 text-indigo-600 dark:text-indigo-400"
                  >
                    {tag}
                  </span>
                ))}

                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-sm">
                <a
                  href={project.live}
                  target="_blank"
                  className="text-slate-900 dark:text-white hover:text-indigo-500 transition-colors"
                >
                  Live
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  className="text-slate-500 hover:text-indigo-500 transition-colors"
                >
                  Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </FadeInOnScroll>
  );
}
