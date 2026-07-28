'use client'

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    { label: 'Home', id: 'home', href: '/?section=home' },
    { label: 'About', id: 'about-section', href: '/?section=about-section' },
    { label: 'All Projects', id: 'our-work-section', href: '/all-projects' },
    { label: 'Make Your Own', id: 'make-your-own', href: '/make-your-own?section=make-your-own' },
];

export function TopNav({ activeTab, onUseEffect }) {

    const [open, setOpen] = useState(false);
    const [scrollY, setScrollY] = useState(0);

    const currentPath = usePathname();

    const toggleRef = useRef(null);
    const panelRef = useRef(null);
    const closeBtnRef = useRef(null);
    const firstRender = useRef(true);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => { onUseEffect }, [activeTab]);

    const openMenu = () => setOpen(true);
    const closeMenu = () => setOpen(false);

    useEffect(() => {
        const panel = panelRef.current;
        if (firstRender.current) {
            firstRender.current = false;
            if (panel) panel.inert = true;
            return;
        }
        if (open) {
            if (panel) panel.inert = false;
            document.body.style.overflow = 'hidden';
            closeBtnRef.current?.focus();
        } else {
            if (panel) panel.inert = true;
            document.body.style.overflow = '';
            toggleRef.current?.focus();
        }
    }, [open]);

    const handlePanelKeyDown = (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            closeMenu();
            return;
        }
        if (e.key !== 'Tab') return;
        const focusables = panelRef.current?.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    };

    return (
        <>
        <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <a href='/' className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26B6A2] focus-visible:ring-offset-2">
                        <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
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
                        {NAV_ITEMS.map((item) => {
                            const topLevelHref = item.href.split("?")[0];

                            if (currentPath === topLevelHref) {
                                return <Button
                                    key={item.id}
                                    variant="ghost"
                                    className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer"
                                    onClick={() => { document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' }) }}>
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
                        ref={toggleRef}
                        className="md:hidden p-2 rounded-lg text-[#2C1B39] hover:bg-gray-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26B6A2] focus-visible:ring-offset-2"
                        onClick={openMenu}
                        aria-label="Open navigation menu"
                        aria-haspopup="dialog"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                    >
                        <Menu size={24} />
                    </button>
                </div>
            </div>
        </nav>

        <div className="md:hidden">
                <div
                    onClick={closeMenu}
                    aria-hidden="true"
                    className={`fixed inset-0 z-[55] bg-[#2C1B39]/60 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                />

                <div
                    ref={panelRef}
                    id="mobile-menu"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Main menu"
                    onKeyDown={handlePanelKeyDown}
                    className={`fixed top-0 right-0 z-[60] h-full w-4/5 max-w-xs flex flex-col bg-gradient-to-b from-[#0d5850] to-[#2C1B39] shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${open ? 'translate-x-0' : 'translate-x-full'}`}
                >
                    <div className="flex items-center justify-between px-5 h-20 border-b border-white/15">
                        <div className="flex items-center gap-2">
                            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white/15">
                                <Sparkles size={20} color="white" />
                            </div>
                            <div>
                                <p className="text-base font-bold leading-tight text-white">Digital Humanities</p>
                                <p className="text-xs text-white/60">WCU</p>
                            </div>
                        </div>
                        <button
                            ref={closeBtnRef}
                            onClick={closeMenu}
                            aria-label="Close navigation menu"
                            className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DAF55B]"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    <nav aria-label="Primary" className="flex-1 overflow-y-auto px-4 py-6">
                        <ul className="space-y-2">
                            {NAV_ITEMS.map((item) => {
                                const topLevelHref = item.href.split("?")[0];
                                const isCurrent = currentPath === topLevelHref;
                                const baseClasses = "flex items-center w-full px-4 py-3.5 rounded-xl text-lg font-semibold text-white transition-colors hover:bg-white/10 active:bg-[#DAF55B] active:text-[#2C1B39] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DAF55B]";

                                if (isCurrent) {
                                    return (
                                        <li key={item.id}>
                                            <button
                                                aria-current="page"
                                                onClick={() => {
                                                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                                                    closeMenu();
                                                }}
                                                className={`${baseClasses} bg-white/10 border-l-4 border-[#DAF55B]`}
                                            >
                                                {item.label}
                                            </button>
                                        </li>
                                    );
                                }
                                return (
                                    <li key={item.id}>
                                        <Link
                                            href={item.href}
                                            onClick={closeMenu}
                                            className={baseClasses}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </div>
            </div>
        </>
    );
}
