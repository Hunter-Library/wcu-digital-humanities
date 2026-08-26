"use client"

import { ExternalLink, CheckCircle2, ChevronDown } from "lucide-react"
import { Button, buttonVariants } from "./button"
import { useState } from "react";
import clsx from "clsx";
import { info } from "node:console";

function AccordionMenu(props) {
    const {toolName, features, title, infoSections, linkTitle, linkHref} = props;

    const [isInfoExpanded, setIsInfoExpanded] = useState(false);
    const [isFeaturesExpanded, setIsFeaturesExpanded] = useState(false);

    return(
        <section className="md:hidden mb-3 border-2 border-solid border-[#dbdbdb]">
            <div className="flex justify-around bg-[#dbdbdb] items-center">
                <h2 className="text-md font-black text-[#2C1B39]">{toolName}</h2>
            </div>
            
            <Button variant="outline" className="block w-full text-left rounded-none" onClick={() => setIsInfoExpanded(!isInfoExpanded)}>
                <div className="flex items-center justify-between">
                    <h2 className="text-md font-black text-[#2C1B39]">{title}</h2>
                    <ChevronDown size={16}></ChevronDown>
                </div>
            </Button>
            
            <div className={clsx("bg-gradient-to-br from-[#DBF0F4] to-[#E5E6BD] border-0 shadow-xl p-4", {"hidden" : !isInfoExpanded})}>
{/*                 {infoSections.map((infoSection, idx) => (
                    <p className="text-base text-[#2C1B39]/80 leading-relaxed mb-4" key={idx}>
                        {infoSection}
                    </p>
                ))
                } */}

                {infoSections.map((infoSection, idx) => {
                    let section = infoSection;

                    if(idx===1) {
                        return(
                            <p className="text-base text-[#2C1B39]/80 leading-relaxed mb-4" key={idx}>
                                {infoSection}

                                <Button 
                                    size="lg"
                                    variant="outline"
                                    className="border-[#0d5850] text-[#0d5850] hover:bg-[#0d5850] hover:text-white rounded-none text-base font-bold w-full mt-4"
                                    asChild
                                    >

                                    <a href={linkHref} rel="noopener noreferrer">
                                        {linkTitle}
                                        <ExternalLink />
                                    </a>
                                </Button>
                            </p>
                        )
                    } else {
                        return(
                             <p className="text-base text-[#2C1B39]/80 leading-relaxed mb-4" key={idx}>
                                {infoSection}
                            </p>
                        )
                    }
                })}

                <p className="text-base text-[#2C1B39]/80 leading-relaxed mb-4" key={idx}>
                    {infoSection}
                </p>
            </div>
            
            <Button variant="outline" className="block w-full text-left rounded-none" onClick={() => setIsFeaturesExpanded(!isFeaturesExpanded)}>
                <div className="flex items-center justify-between">
                    <h2 className="text-md font-black text-[#2C1B39]">Platform Features</h2>
                    <ChevronDown size={16}></ChevronDown>
                </div>
            </Button>

            <div className={clsx("bg-gradient-to-br from-[#DBF0F4] to-[#E5E6BD] border-0 shadow-xl p-4", {"hidden" : !isFeaturesExpanded})}>
                <ul className="list-none space-y-2">
                    {features.map((feature, idx) => (
                    <li className="flex flex-row gap-3" key={idx}>
                        <div className="w-6 h-6 rounded-full bg-[#26B6A2] flex items-center justify-center flex-shrink-0">
                            <CheckCircle2 size={16} color="white" />
                        </div>
                        <span className="text-sm text-[#2C1B39]/90 leading-relaxed">
                            {feature}
                        </span>
                    </li>
                ))}
                </ul>
            </div>
    </section>
    );
}

export default AccordionMenu;