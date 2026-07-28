'use client'

import React, {useState, useEffect, useRef} from 'react';
import { TopNav } from '@/components/ui/topnav';
import { Sparkles, ArrowRight, BookOpen, ExternalLink, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectSection } from '@/components/ui/project-section';
import {knightLabTimelineProjects} from '@/project-data/knightlabTimelineProjects';
import {omekaProjects} from '@/project-data/omekaProjects';
import {wordPressArticles} from '@/project-data/wordpressArticles';
import {mappingProjects} from '@/project-data/mappingProjects';
import {ourWebsites} from '@/project-data/ourWebsites';
import Link from "next/link";






export default function AllProjectsPage() {
    const [activeTab, setActiveTab] = useState(0);

    const navScrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const updateNavArrows = () => {
        const el = navScrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 1);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    };

    useEffect(() => {
        updateNavArrows();
        window.addEventListener('resize', updateNavArrows);
        return () => window.removeEventListener('resize', updateNavArrows);
    }, []);

    const scrollNav = (amount) => {
        navScrollRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
    };

    useEffect(() => {
        let mybutton = document.getElementById("scroll-to-top");
        window.onscroll = function() {scrollFunction()};

        function scrollFunction() {
        if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
            mybutton.style.display = "block";
        } 
        else {
            mybutton.style.display = "none";
        }   
    }
    });

    
    
    return (
        <div className="min-h-screen bg-transparent">
            <style jsx global>{`
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
            }
            `}</style>
              
            <TopNav activeTab={activeTab} onUseEffect={() => setLoading(true)}/>

            <main className="pt-20">
                <button id="scroll-to-top" title="Back to top" className="fixed hidden bottom-4 right-4 bg-[#0d5850] text-white p-2 rounded-full shadow-lg hover:bg-[#1a9080] border-4 border-white/30 backdrop-blur-md transition-all duration-300 cursor-pointer z-50" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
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
                    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto sm:flex sm:flex-wrap sm:gap-4 sm:max-w-none justify-center px-2">
                        {[
                            { id: 'our-websites', label: 'Our Websites' },
                            { id: 'omeka-projects', label: 'Featured Omeka Projects' },
                            { id: 'timelinejs-projects', label: 'TimelineJS Projects' },
                            { id: 'mapping-projects', label: 'Historical Mapping Projects' },
                            { id: 'wordpress-articles', label: 'WordPress Articles' },
                        ].map((section) => (
                            <Button
                                key={section.id}
                                size="lg"
                                variant="outline"
                                className="w-full sm:w-auto h-auto min-h-14 whitespace-normal border-2 border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-sm md:text-lg px-4 md:px-6 py-3 md:py-4 rounded-full font-bold cursor-pointer"
                                onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })}
                            >
                                {section.label}
                            </Button>
                        ))}
                    </div>
                    <div className="flex justify-center relative top-6">
                        <div className="inline-block py-2 text-sm font-semibold justify-center text-white">
                            Scroll down to see our projects
                        </div>
                        <ChevronDown className="text-white ml-2 relative top-2.25 max-w-5 max-h-5"/>
                    </div>
                    </div>
                </section>

                <nav className="sticky top-20 z-40 bg-white/90 backdrop-blur-md border-b border-[#26B6A2]/20 shadow-sm">
                    <div className="max-w-7xl mx-auto px-2 sm:px-4">
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                aria-label="Scroll sections left"
                                onClick={() => scrollNav(-180)}
                                disabled={!canScrollLeft}
                                className="md:hidden shrink-0 p-1 rounded-full text-[#0d5850] hover:bg-[#DBF0F4] transition-colors cursor-pointer disabled:text-gray-300 disabled:hover:bg-transparent disabled:cursor-default"
                            >
                                <ChevronLeft size={22} />
                            </button>

                            <div
                                ref={navScrollRef}
                                onScroll={updateNavArrows}
                                className="flex items-center gap-2 overflow-x-auto py-3 no-scrollbar flex-1"
                            >
                                <span className="shrink-0 text-sm font-bold text-[#0d5850] pr-1 hidden sm:inline">Jump to:</span>
                                {[
                                    { id: 'our-websites', label: 'Our Websites' },
                                    { id: 'omeka-projects', label: 'Omeka Projects' },
                                    { id: 'timelinejs-projects', label: 'TimelineJS' },
                                    { id: 'mapping-projects', label: 'Mapping' },
                                    { id: 'wordpress-articles', label: 'WordPress Articles' },
                                ].map((section) => (
                                    <button
                                        key={section.id}
                                        onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })}
                                        className="shrink-0 px-4 py-2 rounded-full text-sm font-bold text-[#2C1B39] bg-[#DBF0F4] hover:bg-[#26B6A2] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                                    >
                                        {section.label}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                aria-label="Scroll sections right"
                                onClick={() => scrollNav(180)}
                                disabled={!canScrollRight}
                                className="md:hidden shrink-0 p-1 rounded-full text-[#0d5850] hover:bg-[#DBF0F4] transition-colors cursor-pointer disabled:text-gray-300 disabled:hover:bg-transparent disabled:cursor-default"
                            >
                                <ChevronRight size={22} />
                            </button>
                        </div>
                    </div>
                </nav>

                <section className="py-24 px-4 scroll-mt-36 bg-gradient-to-b from-[#E5E6BD] to-white" id="our-websites">
                    <ProjectSection projectList={ourWebsites} header="Our Websites" subheader="View websites made within our Digital Humanities department, showcasing the history of our community." />
                </section>

                <section className="py-24 px-4 scroll-mt-36 bg-gradient-to-b from-[#E5E6BD] to-white" id="omeka-projects">
                    <ProjectSection projectList={omekaProjects} header="Featured Omeka Projects" subheader="View a curated collection of our most impactful Omeka projects. Click the button at the bottom to see all our projects made through Omeka." />
                    <div className="text-center mt-20">
                        <Link href="https://digitalhumanities.wcu.edu/omeka/" target='_blank' size="lg" className="bg-[#0d5850] text-white hover:bg-[#1a9080] rounded-full text-lg px-10 py-6 font-bold">
                            See All Omeka Projects
                        </Link>
                    </div>
                </section>

                <section className="py-24 px-4 scroll-mt-36 bg-gradient-to-b from-[#E5E6BD] to-white" id="timelinejs-projects">
                    <ProjectSection projectList={knightLabTimelineProjects} header="TimelineJS Projects" subheader="View our projects created through TimelineJS, offering an interactive way to explore historical archives and educational content." />
                </section>

                <section className="py-24 px-4 scroll-mt-36 bg-gradient-to-b from-[#E5E6BD] to-white" id="mapping-projects">
                    <ProjectSection projectList={mappingProjects} header="Historical Mapping Projects" subheader="Explore our historical mapping projects that visualize the past in innovative ways, made through StoryMaps and History Pin." />
                </section>

                <section className="py-24 px-4 scroll-mt-36 bg-gradient-to-b from-[#E5E6BD] to-white" id="wordpress-articles">
                    <ProjectSection projectList={wordPressArticles} header="WordPress Articles" subheader="Read our latest articles and blog posts about digital humanities and related topics." />
                </section>
            </main>
        </div>
    );
}