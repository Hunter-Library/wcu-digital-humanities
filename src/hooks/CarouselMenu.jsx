'use client';

import { useEffect, useRef, useState } from 'react';

export function useCarouselStateManager() {
  const sectionsRef = useRef([]);
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => useScrollToNextCarouselSection(), 5000);

    return () => {
      clearInterval(interval);
    };
  }, [currentSectionIdx]);

  return { sectionsRef, containerRef, currentSectionIdx };
}

export function useScrollToNextCarouselSection({ currentSectionIdx }) {
  let nextIdx = currentSectionIdx + 1;

  console.log('nextIdx: ', nextIdx);

  if (nextIdx >= sectionsRef.current.length) {
    nextIdx = 0;
  }

  const section = sectionsRef.current[nextIdx];

  containerRef.current.scrollTo({
    left: section.offsetLeft,
    behavior: 'smooth',
  });

  setCurrentSectionIdx(nextIdx);
}

export function useScrollToPrevCarouselSection({ currentSectionIdx }) {
  let prevIdx = currentSectionIdx - 1;

  if (prevIdx < 0) {
    prevIdx = sectionsRef.current.length - 1;
  }

  const section = sectionsRef.current[prevIdx];

  containerRef.current.scrollTo({
    left: section.offsetLeft,
    behavior: 'smooth',
  });

  setCurrentSectionIdx(prevIdx);
}
