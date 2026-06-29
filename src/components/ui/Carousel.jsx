"use client"

import { CarouselSection } from "./carouselsection";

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
    }
];

export function Carousel() {
    const carouselSections = carouselItems.map((item) => {
        const { tipBlurb, title, linkTitle, linkHref, features, infoSections } = item;
        //return(CarouselSection(features, tipBlurb, title, infoSections, linkTitle, linkHref));
    }
    );

    for(let i = 0; i < carouselSections.length; i++) {
        console.log(carouselItems[i]);
    }
}
