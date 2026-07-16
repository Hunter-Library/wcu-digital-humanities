"use client"

import CarouselSection from "./carouselsection";
import { Button } from "./button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

export function Carousel() {
    const sectionsRef = useRef([]);
    const [currentSectionIdx, setCurrentSectionIdx] = useState(0);

    function scrollToNextCarouselSection() {
        let nextIdx = currentSectionIdx + 1;

        if(nextIdx >= sectionsRef.current.length) {
            nextIdx = 0;
        }
        
        sectionsRef.current[nextIdx].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest"});

        setCurrentSectionIdx(nextIdx);
    }

    function scrollToPrevCarouselSection() {
        let prevIdx = currentSectionIdx - 1;

        if(prevIdx < 0) {
            prevIdx = sectionsRef.current.length - 1;
        }
        
        sectionsRef.current[prevIdx].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest"});

        setCurrentSectionIdx(prevIdx);
    }
    
    const carouselItems = [
    {
        "tipBlurb": "About the Platform",
        "title": "What is Omeka?",
        "linkTitle": "Learn About Omeka",
        "linkHref": "https://omeka.org",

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
    "title": "What is Omeka?",
    "linkTitle": "Learn About Omeka",
    "linkHref": "https://omeka.org",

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
    "title": "What is Omeka?",
    "linkTitle": "Learn About Omeka",
    "linkHref": "https://omeka.org",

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
    "title": "What is Omeka?",
    "linkTitle": "Learn About Omeka",
    "linkHref": "https://omeka.org",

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
    "title": "What is Omeka?",
    "linkTitle": "Learn About Omeka",
    "linkHref": "https://omeka.org",

    "features": ["Easy-to-use content management system",
                "Beautiful, customizable themes",
                "Dublin Core metadata standards",
                "Support for images, audio, video, and documents",
                "Public or private collections",
                "Free hosting and technical support"],

    "infoSections": ["Omeka is a free, open-source content management system designed specifically for digital humanities projects. It's perfect for creating digital collections, online exhibitions, and scholarly archives.",
                    "Whether you're a faculty member, student, or community partner, Omeka provides the tools you need to share your research and cultural heritage with the world."]
    },
    ];

    return(
        <section id="information-carousel" className="flex items-center py-[1vh]">
            <Button className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer mx-[1vw]"
            size="icon-lg"
            onClick={() => scrollToPrevCarouselSection()}>
                <ChevronLeft className="!h-8 !w-8 -translate-x-0.5" color="#4A4A4A"/>
            </Button>

            <div className="flex overflow-hidden snap-x flex-row flex-nowrap">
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
            onClick={() => scrollToNextCarouselSection()}>
                <ChevronRight className="!h-8 !w-8 translate-x-0.5" color="#4A4A4A"/>
            </Button>
        </section>
    )
}
