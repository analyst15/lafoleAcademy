import React from 'react';
import { Phone } from 'lucide-react';

export interface FooterNavLink {
  label: string;
  onClick: () => void;
  active?: boolean;
}

interface SiteFooterProps {
  links: FooterNavLink[];
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.79 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.49-8.41ZM12.06 21.82h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.89 7c0 5.46-4.44 9.87-9.91 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01-.2 0-.52.08-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

export const SiteFooter: React.FC<SiteFooterProps> = ({ links }) => {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 py-8 bg-white dark:bg-slate-900/50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center lg:justify-start flex-wrap text-xs text-slate-500 dark:text-slate-400 gap-y-3 lg:gap-x-3 lg:pr-48">
          <div className="flex items-center justify-center lg:justify-start space-x-2 sm:space-x-3 flex-wrap gap-y-1.5">
            <span className="font-bold text-slate-800 dark:text-slate-200">Lafole Academy</span>
            <span>•</span>
            <span>Hoyga Tababarka injineerada Mustaqbalka</span>
          </div>

          <span className="hidden lg:inline">•</span>

          <div className="flex items-center justify-center lg:justify-start flex-wrap gap-x-5 gap-y-2 lg:px-1">
            <a
              href="tel:+252619290900"
              className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300 hover:text-[#22C55E] dark:hover:text-[#22C55E] transition-colors no-underline"
            >
              <Phone className="w-3.5 h-3.5 text-[#22C55E]" />
              <span>+252 61 9290900</span>
            </a>
            {links.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={link.onClick}
                className={`hover:text-[#22C55E] transition-colors cursor-pointer ${
                  link.active ? 'text-[#22C55E] font-semibold' : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <span className="hidden lg:inline">•</span>

          <span className="text-center lg:text-left">
            Website by{' '}
            <a
              href="https://techninja.co.ke/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-slate-700 dark:text-slate-300 hover:text-[#22C55E] dark:hover:text-[#22C55E] transition-colors no-underline"
            >
              TechNinja
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
};
