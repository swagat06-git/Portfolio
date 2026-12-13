import { motion } from 'framer-motion';
import { Code2, Cpu, Compass, Terminal } from 'lucide-react';

const PILLARS = [
  {
    icon: Code2,
    title: 'Software Engineering',
    desc: 'Designing full-stack applications with clean TypeScript, modular architectures, and responsive interfaces.',
  },
  {
    icon: Cpu,
    title: 'AI & Emerging Tech',
    desc: 'Integrating speech AI, LLMs, computer vision, and ML risk models into usable real-world products.',
  },
  {
    icon: Compass,
    title: 'Practical Products',
    desc: 'Focusing on high-impact problem spaces — from disaster response coordination to autonomous voice screening.',
  },
  {
    icon: Terminal,
    title: 'Creative Problem-Solving',
    desc: 'Exploring 3D WebGL, interactive motion, and low-level C/C++ systems to stay sharp across the stack.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#31EC56]/80 backdrop-blur-[2px] text-black py-24 sm:py-32 px-5 sm:px-8 border-t border-black/15"
    >
      {/* Geometric Decorative Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#EE72F8]/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-8 w-44 h-44 rounded-3xl rotate-12 border-4 border-black/15"
      />

      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-5"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[#EF036C] text-white text-xs font-mono uppercase tracking-[0.2em] font-semibold">
            03 / About Me
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight text-black leading-[1.06]">
            Engineering at the intersection of craft &amp; intelligence.
          </h2>
          <p className="text-sm sm:text-base text-black/85 leading-relaxed font-medium">
            I&apos;m Swagat Panda — a developer driven by curiosity and a bias
            toward shipping. Whether it&apos;s an AI-assisted emergency response
            platform, a multilingual voice screening engine, or a computer
            vision tracking pipeline, I enjoy taking ambitious ideas from
            first principles to live, working software.
          </p>
          <p className="text-sm sm:text-base text-black/80 leading-relaxed">
            I thrive on experimentation: pairing strong software engineering
            fundamentals with emerging AI capabilities and thoughtful
            interaction design.
          </p>
        </motion.div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group rounded-2xl bg-white text-black p-6 border-2 border-black hover:bg-[#EE72F8] transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#31EC56] text-black border border-black flex items-center justify-center mb-4 group-hover:bg-[#EF036C] group-hover:text-white group-hover:border-[#EF036C] transition-colors">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-black mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-black/80 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
