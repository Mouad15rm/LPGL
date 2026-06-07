import { useCallback, useEffect, useState } from "react";

export function useImageCarousel(images, intervalMs = 5500) {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageCount = images.length;

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => (current === 0 ? imageCount - 1 : current - 1));
  }, [imageCount]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => (current === imageCount - 1 ? 0 : current + 1));
  }, [imageCount]);

  useEffect(() => {
    if (imageCount <= 1) {
      return undefined;
    }

    const timer = window.setInterval(showNext, intervalMs);
    return () => window.clearInterval(timer);
  }, [imageCount, intervalMs, showNext]);

  return {
    activeIndex,
    currentImage: images[activeIndex],
    showPrevious,
    showNext,
  };
}
