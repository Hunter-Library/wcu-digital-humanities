'use client'

import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function TopNav({activeTab, onUseEffect}) {

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrollY, setScrollY] = useState(0);
    
    const currentPath = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {onUseEffect}, [activeTab])

    return(<nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
            <a href='/'>
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer hover:bg-[#d3d3d3]">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#26B6A2] to-[#1a9080]">
                <Sparkles size={24} color="white" />
                </div>
                <div>
                <h1 className="text-xl font-bold leading-tight text-[#2C1B39]">
                    Digital Humanities
                </h1>
                <p className="text-xs opacity-60 text-[#2C1B39]">WCU</p>
                </div>
            </div>
            </a>
            
            <div className="hidden md:flex space-x-1">
                {[
                    { label: 'Home', id: 'home', href: '/?section=home' },
                    { label: 'About', id: 'about-section', href: '/?section=about-section' },
                    { label: 'All Projects', id: 'our-work-section', href: '/?section=our-work-section' },
                    { label: 'Make Your Own', id:'make-your-own', href: '/make-your-own?section=make-your-own' },
                ].map((item) => {
                    const topLevelHref = item.href.split("?")[0];
                    
                    if(currentPath === topLevelHref) {
                        return <Button
                            key={item.id}
                            variant="ghost"
                            className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer"
                            onClick={() => {document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' })}}>
                            {item.label}
                        </Button>
                    }
                    else {
                        return <Button asChild key={item.id} 
                        variant="ghost"
                        className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer">
                            <Link href={item.href}>
                                {item.label}
                            </Link>
                        </Button>
                        }
                    }
                )}
            </div>

            <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            >
            {mobileMenuOpen ? <X size={24} color="#2C1B39" /> : <Menu size={24} color="#2C1B39" />}
            </button>
        </div>
        </div>

        {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t">
            <div className="px-4 pt-2 pb-4 space-y-2">
            {['Home', 'About', 'All Projects', 'Make Your Own'].map((item) => (
                <Button
                key={item}
                variant="ghost"
                className="w-full justify-start rounded-xl font-semibold"
                onClick={() => setMobileMenuOpen(false)}
                >
                {item}
                </Button>
            ))}
            </div>
        </div>
        )}
    </nav>);
}
