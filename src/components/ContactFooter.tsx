import { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon, InstagramIcon } from './Navbar';
import { InteractiveGradient } from './InteractiveGradient';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#EE72F8]/75 backdrop-blur-[2px] text-black pt-24 pb-12 px-5 sm:px-8 border-t-2 border-black"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-white text-black border-2 border-black p-8 sm:p-14 text-center space-y-8">
          {/* Framer Interactive Gradient Background */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-0 opacity-45"
          >
            <InteractiveGradient
              colors={{
                color1: '#31EC56',
                color2: '#EF036C',
                color3: '#EE72F8',
              }}
              backgroundColor="#FFFFFF"
              loopDuration={14}
              orbitRadius={30}
              followStrength={0.45}
              blur={64}
              brightness={1.04}
              radius={30}
              hoverReturn="Smooth"
              hoverOverscan={16}
            />
          </div>

          <div className="relative z-10 space-y-4 max-w-2xl mx-auto pointer-events-none">
            <span className="inline-block px-3 py-1 rounded-full bg-[#EF036C] text-white text-xs font-mono uppercase tracking-[0.2em] font-semibold">
              06 / Let&apos;s Collaborate
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl font-bold tracking-tight text-black leading-[1.05]">
              Have an idea? Let&apos;s build something extraordinary.
            </h2>
            <p className="text-sm sm:text-base text-black/85 font-medium leading-relaxed">
              Open to software engineering opportunities, AI product
              collaborations, and ambitious creative builds.
            </p>
          </div>

          {/* Primary Contact Actions */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#31EC56] text-black border border-black font-semibold text-sm hover:bg-[#EF036C] hover:text-white hover:border-[#EF036C] hover:-translate-y-0.5 transition-all"
            >
              <GitHubIcon className="w-4 h-4" />
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-black border border-black font-semibold text-sm hover:bg-[#EE72F8] hover:-translate-y-0.5 transition-all"
            >
              <LinkedInIcon className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#EF036C] text-white border border-black font-semibold text-sm hover:bg-white hover:text-black hover:-translate-y-0.5 transition-all"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Instagram</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Clickable Mailto + Copy Email */}
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/90 border-2 border-black text-black hover:bg-[#31EC56] text-sm font-mono font-semibold transition-all"
            >
              <Mail className="w-4 h-4 text-[#EF036C]" />
              <span>{PERSONAL_INFO.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/90 border-2 border-black text-black hover:bg-[#EE72F8] text-xs font-mono font-semibold transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-black" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Minimal Footer Bottom */}
        <div className="mt-14 pt-8 border-t border-black/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-black/85 font-medium">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-editorial text-sm text-black font-bold">
              {PERSONAL_INFO.name}
            </span>
            . Crafted with precision.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#EF036C] transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PERSONAL_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#EF036C] transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span>Instagram</span>
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors font-mono"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
