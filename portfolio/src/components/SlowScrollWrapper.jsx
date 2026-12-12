import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SlowScrollWrapper = ({ children }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    let targetY = window.scrollY;
    let animationFrame = null;
    let previousFrameTime = null;
    let lastScrollY = window.scrollY;

    const animate = (time) => {
      const elapsed = previousFrameTime === null ? 16 : time - previousFrameTime;
      previousFrameTime = time;

      const currentY = window.scrollY;
      const remaining = targetY - currentY;

      if (Math.abs(remaining) < 0.5) {
        window.scrollTo(0, targetY);
        lastScrollY = window.scrollY;
        animationFrame = null;
        previousFrameTime = null;
        return;
      }

      const easing = 1 - Math.exp(-elapsed / 180);
      window.scrollTo(0, currentY + remaining * easing);
      lastScrollY = window.scrollY;
      animationFrame = requestAnimationFrame(animate);
    };

    const handleScroll = () => {
      const currentY = window.scrollY;

      if (animationFrame !== null) {
        if (Math.abs(currentY - lastScrollY) <= 1) {
          return;
        }

        cancelAnimationFrame(animationFrame);
        animationFrame = null;
        previousFrameTime = null;
      }

      targetY = currentY;
      lastScrollY = currentY;
    };

    const handleWheel = (event) => {
      if (event.ctrlKey) return;

      event.preventDefault();

      const deltaMultiplier = event.deltaMode === 1
        ? 16
        : event.deltaMode === 2
          ? window.innerHeight
          : 1;

      if (animationFrame === null) {
        targetY = window.scrollY;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      targetY = Math.min(
        Math.max(0, maxScroll),
        Math.max(0, targetY + event.deltaY * deltaMultiplier),
      );

      if (animationFrame === null) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("scroll", handleScroll);
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [pathname]);

  return children;
};

export default SlowScrollWrapper;
