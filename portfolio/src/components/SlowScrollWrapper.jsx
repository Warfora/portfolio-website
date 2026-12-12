import { useEffect } from "react";

const SlowScrollWrapper = ({ children }) => {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    if (reduceMotion.matches || !finePointer.matches) return undefined;

    let targetY = window.scrollY;
    let animationFrame = null;

    const easeInOutCubic = (progress) =>
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    const animateTo = (startY, distance, startTime, duration) => {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      window.scrollTo(0, startY + distance * easeInOutCubic(progress));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(() =>
          animateTo(startY, distance, startTime, duration),
        );
      } else {
        animationFrame = null;
      }
    };

    const handleWheel = (event) => {
      if (event.ctrlKey) return;

      event.preventDefault();

      const deltaMultiplier = event.deltaMode === 1
        ? 16
        : event.deltaMode === 2
          ? window.innerHeight
          : 1;

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetY = Math.min(
        maxScroll,
        Math.max(0, targetY + event.deltaY * deltaMultiplier * 0.18),
      );

      const startY = window.scrollY;
      const distance = targetY - startY;
      const startTime = performance.now();

      animationFrame = requestAnimationFrame(() =>
        animateTo(startY, distance, startTime, 6500),
      );
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return children;
};

export default SlowScrollWrapper;
