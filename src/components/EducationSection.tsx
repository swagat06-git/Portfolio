import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Sparkles } from 'lucide-react';
import {
  SCHOOL_EDUCATION,
  UNDERGRADUATE_EDUCATION,
} from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-white/40 backdrop-blur-[2px] text-black py-24 sm:py-32 px-5 sm:px-8 border-t border-black/15"
    >
      {/* Geometric Decorative Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#EE72F8]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute bottom-16 left-10 w-36 h-36 rounded-3xl bg-diagonal-stripes-dark border border-black/10"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#EF036C] font-semibold mb-3">
              03.5 / Academic Foundation
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight text-black uppercase">
              THE JOURNEY SO FAR.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-black/75 max-w-md leading-relaxed">
            From strong academic foundations to pursuing engineering at one of
            India&apos;s leading technical institutions.
          </p>
        </div>

        {/* Editorial Timeline Container */}
        <div className="relative">
          {/* Connecting Line (Desktop horizontal / Mobile vertical) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 left-6 right-6 h-0.5 bg-black/20 -translate-y-1/2 z-0"
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-6 w-0.5 bg-black/20 z-0"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* School Milestones: Class 10 & Class 12 */}
            {SCHOOL_EDUCATION.map((item, idx) => {
              const isGreen = item.accent === 'green';
              return (
                <motion.div
                  key={item.level}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className={`lg:col-span-3 rounded-3xl border-2 border-black p-7 flex flex-col justify-between min-h-[250px] ${
                    isGreen
                      ? 'bg-[#31EC56] text-black'
                      : 'bg-[#EF036C] text-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider font-semibold border border-black ${
                        isGreen
                          ? 'bg-white text-black'
                          : 'bg-white text-black'
                      }`}
                    >
                      {item.level}
                    </span>
                    <div
                      className={`p-2 rounded-xl border border-black ${
                        isGreen
                          ? 'bg-white text-black'
                          : 'bg-[#EE72F8] text-black'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="my-6">
                    <p
                      className={`text-xs font-mono uppercase tracking-widest mb-1 ${
                        isGreen ? 'text-black/70' : 'text-white/80'
                      }`}
                    >
                      Board Score
                    </p>
                    <p className="font-editorial text-5xl sm:text-6xl font-bold tracking-tight leading-none">
                      {item.score}
                    </p>
                  </div>

                  <div
                    className={`pt-4 border-t text-xs font-mono uppercase tracking-wider ${
                      isGreen
                        ? 'border-black/20 text-black/75'
                        : 'border-white/25 text-white/85'
                    }`}
                  >
                    Secondary Education
                  </div>
                </motion.div>
              );
            })}

            {/* Prominent University Presentation: NIT Rourkela */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-6 relative overflow-hidden rounded-3xl border-2 border-black bg-white text-black p-7 sm:p-9 flex flex-col justify-between"
            >
              {/* Heliotrope Accent Circle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-14 -right-14 w-48 h-48 rounded-full bg-[#EE72F8]/35"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-black/15">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EE72F8] text-black border border-black text-xs font-mono uppercase tracking-wider font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Undergraduate Education
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#31EC56] text-black border border-black text-xs font-mono font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EF036C] animate-pulse" />
                  {UNDERGRADUATE_EDUCATION.status}
                </span>
              </div>

              <div className="relative z-10 my-6 space-y-2">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-[#31EC56] border border-black text-black shrink-0 mt-1">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-black leading-tight">
                      {UNDERGRADUATE_EDUCATION.institution}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#EF036C]">
                      {UNDERGRADUATE_EDUCATION.degree}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-4 pt-5 border-t border-black/15">
                <div className="rounded-2xl bg-[#31EC56]/25 border border-black/20 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-black/65">
                    CGPA
                  </p>
                  <p className="font-editorial text-3xl sm:text-4xl font-bold text-black mt-1">
                    {UNDERGRADUATE_EDUCATION.cgpa}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#EE72F8]/25 border border-black/20 p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-black/65">
                    Graduation Year
                  </p>
                  <p className="font-editorial text-3xl sm:text-4xl font-bold text-black mt-1">
                    {UNDERGRADUATE_EDUCATION.graduationYear}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
