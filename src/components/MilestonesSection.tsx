import { motion } from 'framer-motion';
import { Award, Calendar } from 'lucide-react';
import { MILESTONES } from '../data/portfolio';

export function MilestonesSection() {
  return (
    <section
      id="milestones"
      className="relative overflow-hidden bg-white/40 backdrop-blur-[2px] text-black py-24 sm:py-28 px-5 sm:px-8 border-t border-black/15"
    >
      {/* Subtle Heliotrope Decorative Circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full bg-[#EE72F8]/35"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-14">
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#EF036C] font-semibold mb-3">
            05 / Journey &amp; Milestones
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-black">
            Experience &amp; Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MILESTONES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl bg-white border-2 border-black p-6 flex flex-col justify-between gap-4 hover:border-[#EF036C] hover:bg-[#EE72F8]/15 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#31EC56] text-black border border-black text-[11px] font-mono uppercase tracking-wider font-semibold">
                    <Award className="w-3.5 h-3.5" />
                    {item.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-black/65">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.timeframe}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl font-bold text-black">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-[#EF036C] font-semibold mt-1 mb-3">
                  {item.organization}
                </p>
                <p className="text-sm text-black/75 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
