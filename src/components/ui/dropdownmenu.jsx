"use client"

import { ExternalLink, CheckCircle2 } from "lucide-react"
import { Button } from "./button"

function DisplayDropdown(div_id) {
    const dropdownDiv = document.getElementById(div_id);

    dropdownDiv.shouldDisplay = !dropdownDiv.shouldDisplay;

    if(dropdownDiv.shouldDisplay) {
        dropdownDiv.className = "";
    } else {
        dropdownDiv.className = "hidden";
    }
}

function DropdownMenu(props) {
    const {uniqueId, features, title, infoSections, linkTitle, linkHref} = props;

    return(
        <section className="md:hidden">
            <Button className="block" onClick={DisplayDropdown("infoSections-" + uniqueId.toString())}>
                {title}
            </Button>
            
            <div id={"infoSections-" + {uniqueId}} shouldDisplay={false}>
                {infoSections.map((infoSection, idx) => (
                    <p key={idx}>
                        {infoSection}
                    </p>
                ))
                }
            </div>
            
            <Button className="block">
                Platform Features
            </Button>

            <ul className="list-disc">
                {features.map((feature, idx) => (
                    <li key={idx}>
                        {feature}
                    </li>
                ))}
            </ul>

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