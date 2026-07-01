"use client"

import { CarouselSection } from "./carouselsection";
import { Button } from "./button";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
    }
];

export function Carousel() {
    return(
        <div className="grid grid-cols-[5%_90%_5%] items-center justify-items-center">
            <Button className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer" size="icon">
                <ChevronLeft size={16}/>
            </Button>

            <div className="flex overflow-scroll">
                {
                carouselItems.map((item, idx) => (
                    <CarouselSection key={idx} id={idx} tipBlurb={item.tipBlurb} title={item.title} linkTitle={item.linkTitle} linkHref={item.linkHref} features={item.features} infoSections={item.infoSections}/>
                    )
                )
                }
            </div>

            <Button className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer" size="icon">
                <ChevronRight size={16}/>
            </Button>
        </div>
    )
}
