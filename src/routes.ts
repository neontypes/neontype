export type SitePage =
  | { name: 'learn' }
  | { name: 'learn-article'; slug: string }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'privacy-policy' }
  | { name: 'terms' };

export function pageFromPath(pathname: string): SitePage | null {
  const clean = pathname.replace(/\/+$/, '');
  switch (clean) {
    case '/learn':
      return { name: 'learn' };
    case '/about':
      return { name: 'about' };
    case '/contact':
      return { name: 'contact' };
    case '/privacy-policy':
      return { name: 'privacy-policy' };
    case '/terms':
      return { name: 'terms' };
    default: {
      const match = /^\/learn\/([^/]+)$/.exec(clean);
      return match ? { name: 'learn-article', slug: decodeURIComponent(match[1]) } : null;
    }
  }
}

export function pathForPage(page: SitePage): string {
  switch (page.name) {
    case 'learn':
      return '/learn';
    case 'learn-article':
      return `/learn/${page.slug}`;
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms':
      return '/terms';
  }
}
