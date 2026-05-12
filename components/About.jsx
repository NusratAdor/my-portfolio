import FadeIn from "./FadeIn";
import FadeInOnScroll from "./FadeInOnScroll";

export default function About() {
  return (
    <FadeInOnScroll>
      <section
        id="about"
        className="section-container section-spacing scroll-mt-20"
      >
        <FadeIn>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-indigo-500 mb-4">
              Introduction
            </span>
            <h2 className="heading-lg">About Me</h2>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 items-start">
            {/* Code block */}
            <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 dark:bg-[#0d1117] shadow-xl">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-5 py-3 bg-slate-800/80 border-b border-slate-700/60">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="ml-4 text-xs text-slate-500 font-mono">
                  developer.js
                </span>
              </div>

              <div className="p-6 font-mono text-sm leading-8 text-slate-300">
                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-blue-300">developer</span>{" "}
                  <span className="text-slate-400">=</span> {"{"}
                </p>
                <p className="ml-5">
                  <span className="text-emerald-400">name</span>
                  <span className="text-slate-400">:</span>{" "}
                  <span className="text-amber-300">
                    &quot;Sadia Islam&quot;
                  </span>
                  <span className="text-slate-500">,</span>
                </p>
                <p className="ml-5">
                  <span className="text-emerald-400">role</span>
                  <span className="text-slate-400">:</span>{" "}
                  <span className="text-amber-300">
                    &quot;Full Stack Developer&quot;
                  </span>
                  <span className="text-slate-500">,</span>
                </p>
                <p className="ml-5">
                  <span className="text-emerald-400">stack</span>
                  <span className="text-slate-400">:</span>{" "}
                  <span className="text-slate-400">[</span>
                  <span className="text-amber-300">&quot;MERN&quot;</span>
                  <span className="text-slate-500">,</span>{" "}
                  <span className="text-amber-300">&quot;PERN&quot;</span>
                  <span className="text-slate-500">,</span>{" "}
                  <span className="text-amber-300">&quot;Next.js&quot;</span>
                  <span className="text-slate-400">]</span>
                  <span className="text-slate-500">,</span>
                </p>
                <p className="ml-5">
                  <span className="text-emerald-400">focus</span>
                  <span className="text-slate-400">:</span>{" "}
                  <span className="text-amber-300">
                    &quot;Scalable applications&quot;
                  </span>
                  <span className="text-slate-500">,</span>
                </p>
                <p className="ml-5">
                  <span className="text-emerald-400">status</span>
                  <span className="text-slate-400">:</span>{" "}
                  <span className="text-amber-300">
                    &quot;Open to opportunities&quot;
                  </span>
                </p>
                <p>{"}"}</p>
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-8">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-[1.05rem]">
                I&apos;m a Computer Science graduate focused on building
                scalable full-stack applications using MERN, PERN, and Next.js.
                I ship production-ready apps with authentication, payments,
                dashboards, real-time systems, and AI integrations.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { num: "6+", label: "Projects" },
                  { num: "3.90", label: "CGPA" },
                  { num: "10+", label: "Technologies" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl p-5 text-center bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
                  >
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {item.num}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tag pills */}
              <div className="flex flex-wrap gap-2">
                {[
                  "Full Stack Apps",
                  "REST APIs",
                  "Authentication",
                  "Real-time Systems",
                  "Payment Integration",
                ].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </FadeInOnScroll>
  );
}
