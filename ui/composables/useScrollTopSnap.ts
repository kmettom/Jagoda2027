import { Canvas3 } from "#canvas3-nuxt/utils/canvas3/canvas3";

// Workaround for a rounding issue in Canvas3's smooth scroll (@canvas3/nuxt 0.1.74,
// utils/canvas3/scroll.js → render()):
//   scrollToRender = Math.round(lerp(scrollToRender, current, 0.1))
// Once the page is within 5px of where it should be, each step is under half a
// pixel, rounds to zero, and the page stops up to 5px short. At the very top that
// leaves the page a few px higher than the fixed nav, so the hero intro no longer
// shares the nav's baseline. Real fix belongs in Canvas3 (snap when |diff| < 1).
// Until then: when the scroll target is the top and the page stalled just short
// of it, jump the last few pixels.
const SNAP_CHECK = "scrollTopSnap";

export const useScrollTopSnap = () => {
  onMounted(() => {
    Canvas3.addAnimationToRender(SNAP_CHECK, {
      onScroll: false,
      onResize: false,
      onMouseMove: false,
      onAnimationsRender: false,
      render: true, // cheap check every frame: the stall happens after scrolling ends
      animationCallback: () => {
        const rendered = Canvas3.scroll?.scrollRendered ?? 0;
        if (window.scrollY === 0 && rendered !== 0 && Math.abs(rendered) <= 5) {
          Canvas3.scrollToTop(0);
        }
      },
    });
  });
  onBeforeUnmount(() => Canvas3.removeAnimationFromRender(SNAP_CHECK));
};
