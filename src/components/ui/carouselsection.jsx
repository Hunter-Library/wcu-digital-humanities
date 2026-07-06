"use client"

import { Sparkles, ExternalLink, CheckCircle2 } from "lucide-react"
import { Button } from "./button"
import { Card, CardHeader, CardTitle, CardContent } from "./card"
import { forwardRef } from "react"

const CarouselSection = forwardRef(function CarouselSection(props, ref) {
    const {features, tipBlurb, title, infoSections, linkTitle, linkHref} = props;
    return(
    <section ref={ref} className="min-w-full py-24 bg-white">
        <div>
            <div className="grid grid-cols-[50%_50%] items-stretch justify-items-stretch">
                <div>
                    <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 rounded-full text-sm font-bold bg-[#DBF0F4] text-[#2C1B39]">
                    <Sparkles size={16} />
                    {tipBlurb}
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-[#2C1B39] mb-6">
                    {title}
                    </h2>
                    
                    {infoSections.map((infoSection, idx) => (
                        <p key={idx} className="text-base text-[#2C1B39]/80 leading-relaxed mb-4">
                            {infoSection}
                        </p>
                    ))}

                    <Button 
                    size="lg"
                    variant="outline"
                    className="border-2 border-[#26B6A2] text-[#26B6A2] hover:bg-[#26B6A2] hover:text-white rounded-full text-base px-8 py-5 font-bold mt-2"
                    asChild
                    >
                    <a href={linkHref} target="_blank" rel="noopener noreferrer">
                        {linkTitle}
                        <ExternalLink className="ml-2" />
                    </a>
                    </Button>
                </div>

                <div>
                    <Card className="bg-gradient-to-br from-[#DBF0F4] to-[#E5E6BD] border-0 shadow-xl">
                    <CardHeader>
                        <CardTitle className="text-2xl font-black text-[#2C1B39]">
                        Platform Features
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                        {features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-[#26B6A2] flex items-center justify-center flex-shrink-0 mt-0.5">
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
                </div>
            </div>
        </div>
    </section>
    );
});

export default CarouselSection;