"use client"

import CarouselSection from "./carouselsection";
import { Button } from "./button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

export function Carousel() {
    const sectionsRef = useRef([]);
    const [currentSectionIdx, setCurrentSectionIdx] = useState(1);

    function scrollToNextCarouselSection() {
        const nextIdx = currentSectionIdx + 1;
        console.log(nextIdx);

        if(nextIdx < sectionsRef.current.length) {
            sectionsRef.current[nextIdx].scrollIntoView({
                behavior: "smooth",
                block: "nearest",
                inline: "center", 
            });
            
            setCurrentSectionIdx(nextIdx);
        }
    }

    function scrollToPrevCarouselSection() {
        const prevIdx = currentSectionIdx - 1;
        console.log(prevIdx);

        if(prevIdx >= 0) {
            sectionsRef.current[prevIdx].scrollIntoView({
                behavior: "smooth",
                block: "nearest", 
            });

            setCurrentSectionIdx(prevIdx);
        }
    }
    
    const carouselItems = [
    {
        "listIndex": 0,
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
    "listIndex": 1,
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
    "listIndex": 2,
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
    "listIndex": 3,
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
    "listIndex": 4,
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
        <div className="grid grid-cols-[5%_90%_5%] items-center justify-items-center">
            <Button className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer" size="icon"
            onClick={() => scrollToPrevCarouselSection()}>
                <ChevronLeft size={16}/>
            </Button>

            <div className="flex overflow-hidden">
                {
                carouselItems.map((item) => (
                    <CarouselSection key={item.listIndex}
                    ref={(node) => {
                        sectionsRef.current[item.listIndex] = node;
                    }}
                    listIndex={item.listIndex} tipBlurb={item.tipBlurb} title={item.title} linkTitle={item.linkTitle} linkHref={item.linkHref} features={item.features} infoSections={item.infoSections}/>
                    )
                )
                }
            </div>

            <Button className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer"
            size="icon"
            onClick={() => scrollToNextCarouselSection()}>
                <ChevronRight size={16}/>
            </Button>
        </div>
    )
}
