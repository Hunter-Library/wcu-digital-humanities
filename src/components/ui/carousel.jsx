"use client"

import CarouselSection from "./carouselsection";
import { Button } from "./button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function Carousel() {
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
    
    const carouselItems = [
    {
        "tipBlurb": "About the Platform",
        "title": "What is Omeka?",
        "linkTitle": "View our Omeka Projects",
        "linkHref": "/all-projects#omeka-projects",

        "features": ["Easy-to-use content management system",
                    "Beautiful, customizable themes",
                    "Dublin Core metadata standards",
                    "Support for images, audio, video, and documents",
                    "Public or private collections",
                    "Free hosting and technical support"],

        "infoSections": ["Omeka is a free, open-source content management system designed specifically for digital humanities projects. It's perfect for creating digital collections, online exhibitions, and scholarly archives.",
                        "Whether you're a faculty member, student, or community partner, Omeka provides the tools you need to share your research and cultural heritage with the world."]
    },
    {
    "tipBlurb": "About the Platform",
    "title": "What is Storymap?",
    "linkTitle": "View our StoryMap Projects",
    "linkHref": "/all-projects#historical-mapping",

    "features": ["Easy-to-use content management system",
                "Beautiful, customizable themes",
                "Dublin Core metadata standards",
                "Support for images, audio, video, and documents",
                "Public or private collections",
                "Free hosting and technical support"],

    "infoSections": ["Storymap is a free, open-source tool for creating interactive maps and timelines. It's perfect for telling stories with geographic data.",
                    "Whether you're a faculty member, student, or community partner, Storymap provides the tools you need to share your research and cultural heritage with the world."]
    },
    {
    "tipBlurb": "About the Platform",
    "title": "What is TimelineJS?",
    "linkTitle": "View our TimelineJS Projects",
    "linkHref": "/all-projects#educational-projects",

    "features": ["Easy-to-use content management system",
                "Beautiful, customizable themes",
                "Dublin Core metadata standards",
                "Support for images, audio, video, and documents",
                "Public or private collections",
                "Free hosting and technical support"],

    "infoSections": ["TimelineJS is a free, open-source tool for creating interactive timelines. It's perfect for telling stories with temporal data.",
                    "Whether you're a faculty member, student, or community partner, TimelineJS provides the tools you need to share your research and cultural heritage with the world."]
    }
    ];

    return(
        <section id="information-carousel" className="flex items-center py-[1vh]">
            <Button className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer mx-[1vw]"
            size="icon-lg"
            aria-label="Previous platform"
            onClick={() => scrollToPrevCarouselSection()}>
                <ChevronLeft className="!h-8 !w-8 -translate-x-0.5" color="#4A4A4A"/>
            </Button>
            <div className="flex overflow-hidden snap-x flex-row flex-nowrap" ref={containerRef}>
                {
                carouselItems.map((item, idx) => (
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
