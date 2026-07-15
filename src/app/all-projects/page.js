'use client'

import React, {useState, useEffect} from 'react';
import { TopNav } from '@/components/ui/topnav';
import { Sparkles, ArrowRight, BookOpen, ExternalLink, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectSection } from '@/components/ui/project-section';
import {knightLabTimelineProjects} from '@/project-data/knightlabTimelineProjects';
import {omekaProjects} from '@/project-data/omekaProjects';
import {wordPressArticles} from '@/project-data/wordpressArticles';
import {mappingProjects} from '@/project-data/mappingProjects';
import Link from "next/link";






export default function AllProjectsPage() {
    const [activeTab, setActiveTab] = useState(0);

    // Get the button
    let mybutton = typeof document !== "undefined" ? document.getElementById("scroll-to-top") : null;

    useEffect(() => {
        // When the user scrolls down 20px from the top of the document, show the button
        window.onscroll = function() {scrollFunction()};
    });

    function scrollFunction() {
        if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
            mybutton.style.display = "block";
        } 
        else {
            mybutton.style.display = "none";
        }   
    }
    
    return (
        <div className="min-h-screen bg-white">
            <style jsx global>{`
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
            }
            `}</style>
              
            <TopNav activeTab={activeTab} onUseEffect={() => setLoading(true)}/>

            <main className="pt-20">
                <button id="scroll-to-top" title="Back to top" className="fixed hidden bottom-4 right-4 bg-[#26B6A2] text-white p-2 rounded-full shadow-lg hover:bg-[#1a9080] border-4 border-white/30 backdrop-blur-md transition-all duration-300 cursor-pointer z-50" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <ChevronUp />
                </button>
                <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-[#26B6A2] via-[#1a9080] to-[#0d5850] scroll-mt-20" id="make-your-own">
                    <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]"></div>
                    </div>
                    
                    <div className="max-w-5xl mx-auto text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                        See Our Work
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 mb-1 leading-relaxed max-w-3xl mx-auto">
                        Explore projects made through our digital humanities platform, showcasing the creativity and scholarship of our community.
                    </p>
                    <h3 className="text-2xl md:text-2xl font-black text-white mb-6 leading-tight mt-8">Jump to section:</h3>
                    </div>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Button size="lg" variant="outline" className="border-2 border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg px-6 py-4 rounded-full font-bold cursor-pointer" onClick={() => document.getElementById('omeka-projects')?.scrollIntoView({ behavior: 'smooth' })}>
                            Featured Omeka Projects
                        </Button>
                        <Button size="lg" variant="outline" className="border-2 border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg px-6 py-4 rounded-full font-bold cursor-pointer" onClick={() => document.getElementById('timelinejs-projects')?.scrollIntoView({ behavior: 'smooth' })}>
                            TimelineJS Projects
                        </Button>
                        <Button size="lg" variant="outline" className="border-2 border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg px-6 py-4 rounded-full font-bold cursor-pointer" onClick={() => document.getElementById('mapping-projects')?.scrollIntoView({ behavior: 'smooth' })}>
                            Historical Mapping Projects
                        </Button>
                        <Button size="lg" variant="outline" className="border-2 border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg px-6 py-4 rounded-full font-bold cursor-pointer" onClick={() => document.getElementById('wordpress-articles')?.scrollIntoView({ behavior: 'smooth' })}>
                            WordPress Articles
                        </Button>
                    </div>
                    <div className="flex justify-center relative top-6">
                        <div className="inline-block py-2 text-sm font-semibold justify-center text-white">
                            Scroll down to see our projects 
                        </div>
                        <ChevronDown className="text-white ml-2 relative top-2.25 max-w-5 max-h-5"/>
                    </div>
                </section>

                <section className="py-24 px-4 bg-gradient-to-b from-[#E5E6BD] to-white" id="omeka-projects">
                    <ProjectSection projectList={omekaProjects} header="Featured Omeka Projects" subheader="View a curated collection of our most impactful Omeka projects. Click the button at the bottom to see all our projects made through Omeka." />
                    <div className="text-center mt-20">
                        <Link href="https://digitalhumanities.wcu.edu/omeka/" target='_blank' size="lg" className="bg-[#26B6A2] text-white hover:bg-[#1a9080] rounded-full text-lg px-10 py-6 font-bold">
                            See All Omeka Projects
                        </Link>
                    </div>
                </section>

                <section className="py-24 px-4 bg-gradient-to-b from-[#E5E6BD] to-white" id="timelinejs-projects">
                    <ProjectSection projectList={knightLabTimelineProjects} header="TimelineJS Projects" subheader="View our projects created through TimelineJS, offering an interactive way to explore historical archives and educational content." />
                </section>

                <section className="py-24 px-4 bg-gradient-to-b from-[#E5E6BD] to-white" id="mapping-projects">
                    <ProjectSection projectList={mappingProjects} header="Historical Mapping Projects" subheader="Explore our historical mapping projects that visualize the past in innovative ways, made through StoryMaps and History Pin." />
                </section>

                <section className="py-24 px-4 bg-gradient-to-b from-[#E5E6BD] to-white" id="wordpress-articles">
                    <ProjectSection projectList={wordPressArticles} header="WordPress Articles" subheader="Read our latest articles and blog posts about digital humanities and related topics." />
                </section>
            </main>
        </div>
    );
}