import { motion } from 'framer-motion';
import {
  Braces,
  Layout,
  Server,
  BrainCircuit,
  Database,
  Wrench,
} from 'lucide-react';
import { TECH_STACK_CATEGORIES } from '../data/portfolio';

const CATEGORY_ICONS = [
  Braces,
  Layout,
  Server,
  BrainCircuit,
  Database,
  Wrench,
];

const TICKER_ITEMS = [
  'TypeScript',
  'Python',
  'React',
  'Next.js 16',
  'PyTorch',
  'OpenCV',
  'FastAPI',
  'Supabase',
  'PostgreSQL',
  'Prisma',
  'Tailwind CSS',
  'Framer Motion',
  'Three.js',
  'Leaflet',
  'Firebase',
  'scikit-learn',
  'C++',
  'Vercel',
];

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-[#EF036C]/82 backdrop-blur-[2px] text-white py-24 sm:py-32 px-5 sm:px-8 border-t border-black/15"
    >
      {/* Decorative Geometric Circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#EE72F8]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[#31EC56]/25"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-white text-black border border-black text-xs font-mono uppercase tracking-[0.2em] font-semibold mb-3">
              04 / Verified Inventory
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Technologies I Build With
            </h2>
          </div>
          <p className="text-sm text-white/90 max-w-md leading-relaxed">
            Every language, framework, and platform below is evidenced directly
            in my public GitHub repositories — hover any item to see where
            it&apos;s used.
          </p>
        </div>

        {/* Clean Animated Technology Ticker */}
        <div className="mb-14 overflow-hidden rounded-full border-2 border-black bg-white text-black py-3">
          <div className="inline-flex whitespace-nowrap animate-tech-ticker">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="mx-5 text-xs font-mono uppercase tracking-widest text-black/80 hover:text-[#EF036C] transition-colors font-semibold"
              >
                {item}
                <span className="ml-5 text-[#EF036C]">•</span>
              </span>
            ))}
          </div>
        </div>

        {/* 6 Categorized Groups */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_STACK_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
            const isHeliotrope = idx % 2 === 1;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl bg-white text-black border-2 border-black p-6 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-black/15">
                  <div
                    className={`p-2 rounded-lg border border-black ${
                      isHeliotrope
                        ? 'bg-[#EE72F8] text-black'
                        : 'bg-[#31EC56] text-black'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-black">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      title={tech.context}
                      className={`group px-3 py-1.5 rounded-lg bg-white border border-black/20 transition-colors cursor-default ${
                        isHeliotrope
                          ? 'hover:border-black hover:bg-[#EE72F8]/35'
                          : 'hover:border-black hover:bg-[#31EC56]/35'
                      }`}
                    >
                      <span className="text-xs font-semibold text-black">
                        {tech.name}
                      </span>
                      <span className="block text-[10px] font-mono text-black/60 mt-0.5">
                        {tech.context}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
