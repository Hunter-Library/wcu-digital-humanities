"use client"

import { ExternalLink, CheckCircle2, ChevronDown } from "lucide-react"
import { Button, buttonVariants } from "./button"
import { useState } from "react";
import clsx from "clsx";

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
                {infoSections.map((infoSection, idx) => (
                    <div key={idx}>
                        <p className="text-base text-[#2C1B39]/80 leading-relaxed mb-2">
                            {infoSection}
                        </p>

                        {(idx === 0) ?
                            <Button 
                                size="lg"
                                variant="outline"
                                className="border-[#0d5850] text-[#0d5850] hover:bg-[#0d5850] hover:text-white rounded-none text-base font-bold w-full mb-2"
                                asChild
                                >

                                <a href={linkHref} rel="noopener noreferrer">
                                    {linkTitle}
                                    <ExternalLink />
                                </a>
                            </Button>
                        :
                            null       
                        }
                    </div>
                ))
                }
            </div>
            
            <Button variant="outline" className="block w-full text-left rounded-none" onClick={() => setIsFeaturesExpanded(!isFeaturesExpanded)}>
                <div className="flex items-center justify-between">
                    <h2 className="text-md font-black text-[#2C1B39]">Platform Features</h2>
                    <ChevronDown size={16}></ChevronDown>
                </div>
            </Button>

            <div className={clsx("bg-gradient-to-br from-[#DBF0F4] to-[#E5E6BD] border-0 shadow-xl p-4", {"hidden" : !isFeaturesExpanded})}>
                <ul className="list-none">
                    {features.map((feature, idx) => (
                        <div key={idx}>
                            {(idx != (features.length - 1)) ?
                                <li className="flex flex-row gap-3 justify-start items-center border-b-2 border-solid border-[#bfbfbf] py-2" key={idx}>
                                    <CheckCircle2 size={16} color="white" className="w-6 h-6 rounded-full bg-[#26B6A2] flex items-center justify-between flex-shrink-0" />
                                    {feature}
                                </li>
                                :
                                <li className="flex flex-row gap-3 justify-start items-center py-2" key={idx}>
                                    <CheckCircle2 size={16} color="white" className="w-6 h-6 rounded-full bg-[#26B6A2] flex items-center justify-between flex-shrink-0" />
                                    {feature}
                                </li>
                            }
                        </div>
                ))}
                </ul>
            </div>
    </section>
    );
}

export default AccordionMenu;