"use client"

import Button from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Sparkles, ExternalLink, CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { useEffect, useRef, useState, forwardRef } from "react";

const CarouselSection = forwardRef(function CarouselSection(props, ref) {
    const {features, tipBlurb, title, infoSections, linkTitle, linkHref} = props;
    return(
        <section ref={ref} className="hidden md:grid md:grid-cols-2 md:place-content-start md:snap-start md:shrink-0 md:basis-full md:mx-[1vw]">
             <div className="md:flex place-items-center col-1 row-1 w-fit h-fit px-6 py-3 mb-3 rounded-full text-sm font-bold bg-[#DBF0F4] text-[#2C1B39]">
                <Sparkles size={16}/>
                {tipBlurb}
            </div>

            <h2 className="col-1 row-2 mb-3 text-4xl md:text-5xl font-black text-[#2C1B39]">
            {title}
            </h2>
            
            <div className="col-1 row-3 h-fit">
                {infoSections.map((infoSection, idx) => (
                    <p key={idx} className="text-base text-[#2C1B39]/80 leading-relaxed mb-4">
                        {infoSection}
                    </p>
                ))}
            </div>

            <Card className="col-2 row-span-3 mb-3 h-max bg-gradient-to-br from-[#DBF0F4] to-[#E5E6BD] border-0 shadow-xl">
                <CardHeader>
                    <CardTitle className="text-2xl font-black text-[#2C1B39]">
                    Platform Features
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="flex flex-col space-y-3 items-start content-between">
                    {features.map((feature, idx) => (
                        <li key={idx} className="flex gap-3">
                            <div className="w-6 h-6 rounded-full bg-[#26B6A2] flex items-center justify-center flex-shrink-0">
                                <CheckCircle2 size={16} color="white" />
                            </div>
                            <span className="text-sm text-[#2C1B39]/90 leading-relaxed">
                                {feature}
                            </span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
            </Card>

            <Button 
                size="lg"
                variant="outline"
                className="row-4 col-span-2 mb-3 justify-self-center border-[#0d5850] text-[#0d5850] hover:bg-[#0d5850] hover:text-white rounded-full text-base font-bold"
                asChild
                >
                <a href={linkHref} rel="noopener noreferrer" className="mt-4">
                    {linkTitle}
                    <ExternalLink className="ml-2" />
                </a>
            </Button>
    </section>
    );
});

function CarouselMenu({tools}) {
    const sectionsRef = useRef([]);
    const [currentSectionIdx, setCurrentSectionIdx] = useState(0);
    const containerRef = useRef(null);

    useEffect(() => {
        const interval = setInterval(() => scrollToNextCarouselSection(), 5000);

        return () => {
            clearInterval(interval);
        }
    }, [currentSectionIdx]);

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

export default CarouselMenu;