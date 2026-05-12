import FadeIn from "./FadeIn";
import FadeInOnScroll from "./FadeInOnScroll";

const icons = {
  "Authentication & Security": (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  "Real-time Applications": (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),
  "Payment Integration": (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="1" y="4" width="22" height="16" rx="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  ),
  "Database Architecture": (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  ),
  "API Development": (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  "AI Integrations": (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
    </svg>
  ),
};

export default function Services() {
  const services = [
    {
      title: "Authentication & Security",
      desc: "JWT, OAuth, RBAC and secure backend architecture patterns.",
    },
    {
      title: "Real-time Applications",
      desc: "Socket.io, WebSockets and live collaboration systems.",
    },
    {
      title: "Payment Integration",
      desc: "Stripe and secure checkout flow implementation.",
    },
    {
      title: "Database Architecture",
      desc: "SQL, PostgreSQL, MongoDB and scalable schema design.",
    },
    {
      title: "API Development",
      desc: "REST APIs, middleware layers and clean backend architecture.",
    },
    {
      title: "AI Integrations",
      desc: "LLMs, AI APIs and intelligent automation workflows.",
    },
  ];

  return (
    <FadeInOnScroll>
      <section
        id="skills"
        className="section-container section-spacing scroll-mt-20"
      >
        <FadeIn>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-4">
              Skills &amp; Services
            </span>
            <h2 className="heading-lg">What I Bring To A Team</h2>
            <p className="text-muted mt-5 leading-relaxed">
              I build complete, production-ready applications — from backend
              architecture to polished frontend experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {services.map((item) => (
              <div
                key={item.title}
                className="group rounded-xl p-7 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500 flex items-center justify-center mb-5 group-hover:bg-indigo-500 group-hover:text-white transition-colors duration-300">
                  {icons[item.title]}
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </section>
    </FadeInOnScroll>
  );
}
