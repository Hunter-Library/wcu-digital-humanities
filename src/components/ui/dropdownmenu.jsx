"use client"

import { ExternalLink, CheckCircle2 } from "lucide-react"
import { Button } from "./button"
import { useRef, useState } from "react";

function DropdownMenu(props) {
    const {features, title, infoSections, linkTitle, linkHref} = props;

    const [isInfoExpanded, setIsInfoExpanded] = useState(false);
    const [isFeaturesExpanded, setIsFeaturesExpanded] = useState(false);

    const infoDropdown = useRef();
    const featuresDropdown = useRef();

    const expandInfoDropdown = () => {
        if(!isInfoExpanded) {
            infoDropdown.current.className = "";
        } else {
            infoDropdown.current.className = "hidden";
        }

        setIsInfoExpanded(!isInfoExpanded);
    }

    const expandFeaturesDropdown = () => {
        if(!isFeaturesExpanded) {
            featuresDropdown.current.className = "";
        } else {
            featuresDropdown.current.className = "hidden";
        }

        setIsFeaturesExpanded(!isFeaturesExpanded);
    }

    return(
        <section className="md:hidden">
            <Button className="block" onClick={expandInfoDropdown}>
                {title}
            </Button>
            
            <div className="hidden" ref={infoDropdown}>
                {infoSections.map((infoSection, idx) => (
                    <p key={idx}>
                        {infoSection}
                    </p>
                ))
                }
            </div>
            
            <Button className="block" onClick={expandFeaturesDropdown}>
                Platform Features
            </Button>

            <div className="hidden" ref={featuresDropdown}>
                <ul className="list-disc" ref={featuresDropdown}>
                    {features.map((feature, idx) => (
                    <li key={idx}>
                        {feature}
                    </li>
                ))}
                </ul>
            </div>

            <Button 
                size="lg"
                variant="outline"
                className="border-[#0d5850] text-[#0d5850] hover:bg-[#0d5850] hover:text-white rounded-full text-base font-bold"
                asChild
                >

                <a href={linkHref} rel="noopener noreferrer">
                    {linkTitle}
                    <ExternalLink />
                </a>
            </Button>
    </section>
    );
}

export default DropdownMenu;