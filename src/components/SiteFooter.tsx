import { InternalLink } from '@/components/InternalLink';
import { pathForPage, type SitePage } from '@/routes';

const FOOTER_LINKS: { page: SitePage; label: string }[] = [
  { page: { name: 'about' }, label: 'About Us' },
  { page: { name: 'contact' }, label: 'Contact Us' },
  { page: { name: 'privacy-policy' }, label: 'Privacy Policy' },
  { page: { name: 'terms' }, label: 'Terms & Conditions' },
];

interface SiteFooterProps {
  onNavigate: (page: SitePage) => void;
  onHome: () => void;
}

export function SiteFooter({ onNavigate, onHome }: SiteFooterProps) {
  return (
    <footer className="relative z-10 mt-auto border-t border-primary-500/15 bg-space-900/70 px-4 py-8 text-center backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4">
        <div>
          <InternalLink
            href="/"
            onNavigate={onHome}
            className="font-display text-sm tracking-[0.3em] text-primary-200/80 transition hover:text-cyan-300"
          >
            NEONTYPE
          </InternalLink>
          <p className="mt-2 text-xs leading-[1.6] text-primary-200/60">
            Independently developed with a passion for better typing experiences.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <InternalLink
              key={link.label}
              href={pathForPage(link.page)}
              onNavigate={() => onNavigate(link.page)}
              className="rounded text-xs text-primary-200/70 transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60"
            >
              {link.label}
            </InternalLink>
          ))}
        </nav>

        <p className="text-[11px] text-primary-200/50">© 2026 NEONTYPE. All rights reserved.</p>
      </div>
    </footer>
  );
}
