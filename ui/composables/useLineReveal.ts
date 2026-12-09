import type { Ref } from "vue";
import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

/**
 * "Lines slide up once": every line of the RevealText blocks inside `container`
 * rises from its own mask and fades in, one after another. Plays once per page
 * load. Timing comes from CSS (--reveal-duration, --reveal-stagger, --reveal-ease
 * in global.scss), so the same settings work for any text.
 *
 * trigger "load": plays as soon as the text is ready (for text visible at load)
 * trigger "view": plays when `threshold` (default 20%) of the block is in view
 *
 * Lines follow the real rendered line breaks (GSAP SplitText, already part of
 * the project). Until it has played, it re-splits when the width changes. When
 * it's finished, the split is undone so the text is plain and reflows freely.
 */
export const useLineReveal = (
  container: Ref<HTMLElement | null>,
  options: { trigger: "load" | "view"; threshold?: number },
) => {
  let split: SplitText | null = null;
  let observer: IntersectionObserver | null = null;
  let doneTimer: ReturnType<typeof setTimeout> | undefined;

  const cssMs = (name: string) =>
    parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue(name),
    ) || 0;

  const play = (el: HTMLElement) => {
    if (el.hasAttribute("data-reveal-played")) return;
    el.setAttribute("data-reveal-played", "");
    const lineCount = split?.lines.length ?? 0;
    const total =
      cssMs("--reveal-duration") +
      cssMs("--reveal-stagger") * Math.max(lineCount - 1, 0);
    // After the last line has landed, go back to plain text
    doneTimer = setTimeout(() => {
      split?.revert();
      split = null;
      el.setAttribute("data-reveal", "done");
    }, total + 100);
  };

  onMounted(async () => {
    const el = container.value;
    if (!el) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!reducedMotion) {
      // Split only after the fonts are in, so line breaks are the real ones
      await document.fonts.ready;
      split = SplitText.create(el.querySelectorAll(".reveal-visual"), {
        type: "lines",
        mask: "lines", // wraps each line in .reveal-line-mask (overflow: clip)
        linesClass: "reveal-line",
        aria: "none", // RevealText already gives screen readers the full text
        autoSplit: true, // re-split on resize / font change (until reverted)
        onSplit(self) {
          // Number the lines across all paragraphs for the stagger
          self.lines.forEach((line, i) =>
            (line as HTMLElement).style.setProperty("--line-index", String(i)),
          );
        },
      });
    }
    el.setAttribute("data-reveal", "ready");

    if (options.trigger === "load") {
      // Next frame, so the hidden starting position is painted first
      requestAnimationFrame(() => requestAnimationFrame(() => play(el)));
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer?.disconnect();
          play(el);
        }
      },
      { threshold: options.threshold ?? 0.2 },
    );
    observer.observe(el);
  });

  onBeforeUnmount(() => {
    observer?.disconnect();
    clearTimeout(doneTimer);
    split?.revert();
  });
};
