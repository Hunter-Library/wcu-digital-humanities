import Button from '@/components/ui/button';
import {
  useCarouselStateManager,
  useScrollToNextCarouselSection,
  useScrollToPrevCarouselSection,
} from '@/hooks/CarouselMenu';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Children, cloneElement } from 'react';

function CarouselMenu({ children }) {
  const { sectionsRef, containerRef } = useCarouselStateManager();

  return (
    <section id="information-carousel" className="hidden md:flex items-center py-[1vh]">
      <Button
        className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer mx-[1vw]"
        size="icon-lg"
        aria-label="Previous platform"
        onClick={() => useScrollToPrevCarouselSection()}
      >
        <ChevronLeft className="!h-8 !w-8 -translate-x-0.5" color="#4A4A4A" />
      </Button>

      {Children.map(children, child => cloneElement(child, { sectionsRef }))}

      <Button
        className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer mx-[1vw]"
        size="icon-lg"
        aria-label="Next platform"
        onClick={() => useScrollToNextCarouselSection()}
      >
        <ChevronRight className="!h-8 !w-8 translate-x-0.5" color="#4A4A4A" />
      </Button>
    </section>
  );
}

export default CarouselMenu;
