import { ArrowUp } from 'lucide-react';
import { SITE_META } from '../data/projectData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#C5CDD5]/12 bg-[#06090D]">
      <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-10 border-b border-[#C5CDD5]/10 pb-10 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3.5">
              <BrandLogo size="md" />
              <div>
                <span className="block font-display text-lg font-semibold tracking-[0.18em] text-[#F4F7FA]">
                  {SITE_META.companyShort}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] tracking-[0.18em] text-[#C5CDD5]/80 uppercase">
                  {SITE_META.tagline}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex w-fit cursor-pointer items-center gap-3 border border-[#C5CDD5]/20 bg-[#101720]/50 px-5 py-3 font-mono text-[10px] tracking-[0.2em] text-[#C5CDD5] uppercase transition-all duration-300 hover:border-[#00C8FF] hover:text-[#F4F7FA]"
            aria-label="Back to top"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#00C8FF] transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 font-mono text-[10px] tracking-[0.14em] text-[#8995A3] sm:flex-row sm:items-center">
          <div>
            Project showcase represented under {SITE_META.company} · {SITE_META.plantName}, Chennai.
          </div>
          <div>
            Illustrative visuals &amp; conceptual 3D model only.
          </div>
        </div>
      </div>
    </footer>
  );
}
