import { Canvas3 } from "#canvas3-nuxt/utils/canvas3/canvas3";

const navOffset = () =>
  parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue("--nav-height"),
  ) || 0;

const scrollToHash = (hash: string) => {
  if (!hash || hash.length < 2 || !document.querySelector(hash)) return false;
  Canvas3.scrollToElBySelector(hash, 0, -navOffset());
  return true;
};

// The site scrolls with Canvas3's smooth scroll, so normal "#section" links
// don't move the page. This sends section links ("#about", or "/#about" when
// already on that page) through Canvas3 instead, leaving room for the fixed nav.
// Coming from another page (e.g. /contact → "/#about"), Nuxt's router scrolls
// to the section itself; `scroll-margin-top` in global.scss keeps it clear of
// the nav.
export const useAnchorScroll = () => {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as HTMLElement | null)?.closest?.(
      'a[href*="#"]',
    ) as HTMLAnchorElement | null;
    if (!link) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    if (url.pathname !== window.location.pathname) return; // other page: let the router go
    if (scrollToHash(url.hash)) event.preventDefault();
  };

  // Capture phase: runs before Nuxt's link handler, which then skips the click
  onMounted(() => document.addEventListener("click", onClick, true));
  onBeforeUnmount(() => document.removeEventListener("click", onClick, true));
};
