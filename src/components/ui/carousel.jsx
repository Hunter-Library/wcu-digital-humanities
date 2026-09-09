"use client"

import CarouselSection from "./carouselsection";
import { Button } from "./button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Carousel({tools}) {
    const sectionsRef = useRef([]);
    const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
    const containerRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => scrollToNextCarouselSection(), 5000);

        return () => {
            clearInterval(interval);
        }
    }, [currentSectionIdx]);

    //setInterval(() => scrollToNextCarouselSection(), 5000);


    function scrollToNextCarouselSection() {
        let nextIdx = currentSectionIdx + 1;

        console.log("nextIdx: ", nextIdx);

        if(nextIdx >= sectionsRef.current.length) {
            nextIdx = 0;
        }
        
        const section = sectionsRef.current[nextIdx];

        containerRef.current.scrollTo({
            left: section.offsetLeft,
            behavior: "smooth",
        });

        setCurrentSectionIdx(nextIdx);
    }

    function scrollToPrevCarouselSection() {
        let prevIdx = currentSectionIdx - 1;

        if(prevIdx < 0) {
            prevIdx = sectionsRef.current.length - 1;
        }
        
        const section = sectionsRef.current[prevIdx];

        containerRef.current.scrollTo({
            left: section.offsetLeft,
            behavior: "smooth",
        });

        setCurrentSectionIdx(prevIdx);
    }

    return(
        <section id="information-carousel" className="hidden md:flex items-center py-[1vh]">
            <Button className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer mx-[1vw]"
            size="icon-lg"
            aria-label="Previous platform"
            onClick={() => scrollToPrevCarouselSection()}>
                <ChevronLeft className="!h-8 !w-8 -translate-x-0.5" color="#4A4A4A"/>
            </Button>
            <div className="flex overflow-hidden snap-x flex-row flex-nowrap" ref={containerRef}>
                {
                tools.map((item, idx) => (
                    <CarouselSection key={idx}
                    ref={(node) => {
                        sectionsRef.current[idx] = node;
                    }}
                    tipBlurb={item.tipBlurb} title={item.title} linkTitle={item.linkTitle} linkHref={item.linkHref} features={item.features} infoSections={item.infoSections}/>
                    )
                )
                }
            </div>

            <Button className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer mx-[1vw]"
            size="icon-lg"
            aria-label="Next platform"
            onClick={() => scrollToNextCarouselSection()}>
                <ChevronRight className="!h-8 !w-8 translate-x-0.5" color="#4A4A4A"/>
            </Button>
        </section>
    )
}
