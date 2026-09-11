"use client"

import Link from "next/link";
import Button from "@/components/ui/button";

function Footer() {
    return(
        <footer className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-[#26B6A2] to-[#1a9080]">
            <div className="max-w-7xl mx-auto text-center relative z-10">
            
            <h3 className="text-4xl font-black mb-4 text-white">Get In Touch</h3>
            
            <p className="text-xl mb-10 text-white/80">Have a project idea or question? We'd love to hear from you.</p>
            
            <Button
                size="lg"
                className="bg-white text-[#0d5850] hover:bg-gray-100 rounded-full text-lg px-10 py-6 font-bold"
                asChild>
                <Link href="https://forms.microsoft.com" target="_blank" rel="noopener noreferrer">
                Contact Us
                </Link>
            </Button>
            
            <div className="mt-16 text-sm text-white/60">
                <p>© 2025 Western Carolina University Digital Humanities</p>
            </div>
            
            </div>
        </footer>
    );
}

export default Footer;