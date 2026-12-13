import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Layers,
  ShieldAlert,
  AudioWaveform,
  CheckCircle2,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, type FlagshipProject } from '../data/portfolio';
import { GitHubIcon } from './Navbar';

function ProjectVisualPreview({
  project,
  isGreenBlock,
}: {
  project: FlagshipProject;
  isGreenBlock: boolean;
}) {
  return (
    <div className="relative rounded-3xl overflow-hidden border-2 border-black bg-white text-black p-6 sm:p-8 flex flex-col justify-between min-h-[340px] sm:min-h-[400px]">
      {/* Decorative Geometric Accents */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full ${
          isGreenBlock ? 'bg-[#EE72F8]/35' : 'bg-[#31EC56]/30'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 w-28 h-28 rounded-2xl rotate-12 border-2 border-[#EF036C]/45"
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between pb-4 border-b border-black/15">
        <div className="flex items-center gap-3">
          <div
            className={`p-2.5 rounded-xl border border-black ${
              isGreenBlock
                ? 'bg-[#31EC56] text-black'
                : 'bg-[#EE72F8] text-black'
            }`}
          >
            {project.id === 'shuraksha' ? (
              <ShieldAlert className="w-4 h-4" />
            ) : (
              <AudioWaveform className="w-4 h-4" />
            )}
          </div>
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-black/60">
              Flagship System {project.number}
            </p>
            <p className="font-editorial text-lg font-bold tracking-tight text-black">
              {project.title}
            </p>
          </div>
        </div>
        {project.liveUrl && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EF036C] text-white text-[11px] font-mono font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            LIVE
          </span>
        )}
      </div>

      {/* Middle Architecture Schematic */}
      <div className="relative z-10 my-6 space-y-2.5">
        <p className="text-[11px] font-mono uppercase tracking-widest text-[#EF036C] font-semibold">
          System Architecture
        </p>
        <p className="text-sm leading-relaxed text-black/80">
          {project.architecture}
        </p>
      </div>

      {/* Bottom Key Metrics Strip */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-black/15">
        {project.visualStats.map((stat) => (
          <div
            key={stat.label}
            className={`rounded-xl p-3 border border-black/15 ${
              isGreenBlock ? 'bg-[#31EC56]/20' : 'bg-[#EE72F8]/20'
            }`}
          >
            <p className="text-[10px] font-mono uppercase tracking-wider text-black/60">
              {stat.label}
            </p>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-black">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <section
      id="work"
      className="relative bg-transparent text-black py-24 sm:py-32 border-t border-black/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#EF036C] font-semibold mb-3">
              01 / Flagship Engineering
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight text-black">
              Featured Projects
            </h2>
          </div>
          <p className="text-sm sm:text-base text-black/75 max-w-md leading-relaxed">
            Two production-deployed systems built end-to-end — from architecture
            and AI pipelines to real-time user interfaces.
          </p>
        </div>
      </div>

      {/* Alternating Heliotrope & Malachite Green Editorial Showcases */}
      <div className="space-y-12 sm:space-y-16 max-w-7xl mx-auto px-5 sm:px-8">
        {FLAGSHIP_PROJECTS.map((project, idx) => {
          const isGreenBlock = idx % 2 === 1;

          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className={`relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-14 border-2 border-black transition-colors ${
                isGreenBlock
                  ? 'bg-[#31EC56] text-black'
                  : 'bg-[#EE72F8] text-black'
              }`}
            >
              {/* Subtle Decorative Geometric Circle */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-20 ${
                  isGreenBlock
                    ? '-right-20 bg-[#EE72F8]/35'
                    : '-left-20 bg-[#31EC56]/35'
                } w-72 h-72 rounded-full`}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Visual Preview Panel */}
                <div
                  className={`lg:col-span-6 ${
                    isGreenBlock ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <ProjectVisualPreview
                    project={project}
                    isGreenBlock={isGreenBlock}
                  />
                </div>

                {/* Editorial Story & Details */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isGreenBlock ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#EF036C] text-white uppercase tracking-wider">
                      PROJECT {project.number}
                    </span>
                    <span className="h-px flex-1 bg-black/25" />
                  </div>

                  <div>
                    <h3 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight uppercase text-black">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base font-semibold text-black/80">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-black/85">
                    {project.description}
                  </p>

                  {/* Problem Solved */}
                  <div className="rounded-2xl p-4 space-y-2 border border-black/20 bg-white/75">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider font-semibold text-black">
                      <Layers className="w-3.5 h-3.5 text-[#EF036C]" />
                      <span>Problem Solved</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-black/80">
                      {project.problem}
                    </p>
                  </div>

                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-medium text-black"
                      >
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#EF036C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-mono border border-black bg-white text-black"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border border-black text-sm font-semibold hover:-translate-y-0.5 transition-all ${
                          isGreenBlock
                            ? 'bg-white text-black hover:bg-[#EF036C] hover:text-white hover:border-[#EF036C]'
                            : 'bg-[#31EC56] text-black hover:bg-[#EF036C] hover:text-white hover:border-[#EF036C]'
                        }`}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-black text-black text-sm font-semibold hover:bg-[#EF036C] hover:text-white hover:border-[#EF036C] hover:-translate-y-0.5 transition-all"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>View Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
