import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Eye } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { GitHubIcon } from './Navbar';
import { LiquidPortraitReveal } from './LiquidPortraitReveal';

const TRACK_1 =
  'SWAGAT PANDA  •  CREATIVE DEVELOPER  •  SOFTWARE ENGINEER  •  ';
const TRACK_2 =
  'AI BUILDER  •  BUILD. CREATE. INNOVATE.  •  TURNING IDEAS INTO REALITY.  •  ';
const TRACK_3 =
  'SWAGAT PANDA  •  AI BUILDER  •  CREATIVE DEVELOPER  •  SOFTWARE ENGINEER  •  ';

function MarqueeTrack({
  text,
  className,
  animationClass,
}: {
  text: string;
  className: string;
  animationClass: string;
}) {
  return (
    <div className="w-full overflow-hidden select-none pointer-events-none">
      <div className={`inline-flex whitespace-nowrap ${animationClass}`}>
        <span className={`uppercase tracking-tight ${className}`}>{text}</span>
        <span aria-hidden="true" className={`uppercase tracking-tight ${className}`}>
          {text}
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const [mobileRevealed, setMobileRevealed] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-transparent text-black flex flex-col justify-between pt-20 sm:pt-24"
    >
      {/* Geometric Studio Background Elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Oversized Malachite Circle behind portrait */}
        <div className="absolute top-[14%] left-1/2 -translate-x-1/2 w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] rounded-full bg-[#31EC56]/25" />
        {/* Diagonal Striped Accent Block */}
        <div className="hidden lg:block absolute top-28 right-10 w-44 h-44 rounded-3xl bg-diagonal-stripes border border-[#EE72F8]/40" />
        {/* Razzmatazz Pink Offset Circle */}
        <div className="hidden lg:block absolute bottom-32 left-10 w-24 h-24 rounded-full bg-[#EF036C]/20 border border-[#EF036C]/50" />
      </div>

      {/* Animated Moving Typography Behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center gap-2 sm:gap-4 -translate-y-10 sm:-translate-y-8"
      >
        <MarqueeTrack
          text={TRACK_1}
          animationClass="animate-marquee-left-slow"
          className="font-marquee font-extrabold text-[4.5rem] sm:text-[7rem] lg:text-[9.5rem] leading-[0.9] text-[#31EC56]/40"
        />
        <MarqueeTrack
          text={TRACK_2}
          animationClass="animate-marquee-right-med"
          className="font-marquee font-extrabold text-[4.5rem] sm:text-[7.5rem] lg:text-[10rem] leading-[0.9] text-[#EF036C]/20"
        />
        <MarqueeTrack
          text={TRACK_3}
          animationClass="animate-marquee-left-fast"
          className="font-marquee font-extrabold text-[4rem] sm:text-[6.5rem] lg:text-[8.5rem] leading-[0.9] text-[#EE72F8]/32"
        />
      </div>

      {/* Main Hero Grid / Stage */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 flex-1 flex flex-col justify-end pb-8 sm:pb-12">
        {/* Centered Dual-Layer Liquid Portrait Stage */}
        <div className="relative w-full flex flex-col items-center justify-end mt-auto">
          <LiquidPortraitReveal
            baseSrc="/images/portrait-suit.png"
            baseAlt="Swagat Panda in black suit, white shirt, and black tie"
            hoverSrc="/images/portrait-armor.png"
            hoverAlt="Swagat Panda futuristic armored suit alter ego"
            mobileRevealed={mobileRevealed}
          />

          {/* Mobile / Accessibility Toggle */}
          <button
            type="button"
            onClick={() => setMobileRevealed((v) => !v)}
            className="sm:hidden mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#31EC56] text-black border border-black text-xs font-semibold"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{mobileRevealed ? 'Show Developer Mode' : 'Reveal Alter Ego'}</span>
          </button>
        </div>

        {/* Hero Copy & CTAs — cleanly below portrait with zero overlap */}
        <div className="relative z-20 mt-4 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 rounded-full bg-[#EF036C] text-white text-[11px] font-mono uppercase tracking-widest font-semibold">
                Creative Studio
              </span>
              <span className="font-editorial text-lg sm:text-2xl font-bold tracking-wide text-black uppercase">
                Swagat Panda
              </span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.03] text-black">
              {PERSONAL_INFO.headline}
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-5 lg:pb-1">
            <p className="text-sm sm:text-base text-black/75 leading-relaxed">
              {PERSONAL_INFO.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#31EC56] text-black border border-black font-semibold text-sm hover:bg-[#EF036C] hover:text-white hover:border-[#EF036C] hover:-translate-y-0.5 transition-all"
              >
                <span>Explore My Work</span>
                <ArrowDown className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-black text-black font-medium text-sm hover:bg-[#EE72F8] hover:-translate-y-0.5 transition-all"
              >
                <span>Let&apos;s Connect</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white border border-black/25 text-black hover:border-[#EF036C] hover:text-[#EF036C] text-sm transition-all"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hidden sm:flex justify-center pb-5 relative z-20">
        <a
          href="#work"
          aria-label="Scroll to Featured Projects"
          className="inline-flex flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.22em] text-black/60 hover:text-[#EF036C] transition-colors"
        >
          <span>Scroll</span>
          <span className="w-px h-6 bg-gradient-to-b from-[#EF036C] to-transparent" />
        </a>
      </div>
    </section>
  );
}
