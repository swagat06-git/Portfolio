import { motion } from 'framer-motion';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { OTHER_PROJECTS, PERSONAL_INFO } from '../data/portfolio';
import { GitHubIcon } from './Navbar';

export function OtherProjects() {
  return (
    <section className="relative bg-white/40 backdrop-blur-[2px] text-black py-20 sm:py-28 px-5 sm:px-8 border-t border-black/10 overflow-hidden">
      {/* Subtle Diagonal Stripe Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-8 w-40 h-40 rounded-3xl bg-diagonal-stripes-dark"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#EF036C] font-semibold mb-2">
              02 / Selected Repositories
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight text-black">
              More Builds &amp; Experiments
            </h2>
          </div>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#31EC56] text-black border border-black hover:bg-[#EF036C] hover:text-white hover:border-[#EF036C] text-sm font-semibold transition-all"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>Explore all 18+ repositories</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {OTHER_PROJECTS.map((proj, i) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group rounded-2xl bg-white border-2 border-black p-6 flex flex-col justify-between hover:bg-[#31EC56] transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EF036C] text-white text-[11px] font-mono uppercase tracking-wider font-semibold">
                    {proj.category}
                  </span>
                  <FolderGit2 className="w-4 h-4 text-black/60 group-hover:text-black transition-colors" />
                </div>

                <h3 className="font-editorial text-2xl font-bold tracking-tight text-black">
                  {proj.title}
                </h3>
                <p className="text-xs font-mono text-black/60 mt-1 mb-3">
                  {proj.tagline}
                </p>
                <p className="text-sm text-black/80 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-black/15 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-full bg-white border border-black/20 text-[11px] font-mono text-black"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs font-semibold">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-black hover:text-[#EF036C] transition-colors"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>Code</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#EF036C] group-hover:text-black hover:underline underline-offset-4"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
