'use client'

import React, { Suspense, useState } from 'react';
import {ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from 'next/navigation';
import { TopNav } from '@/components/ui/topnav';
import { useScrollToSection } from '@/hooks/useScrollToSection';

function AboutContent() {

  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useScrollToSection();

  const projects = [
    {
      id: 1,
      title: "Cherokee Dalip",
      description: "Digital tools and resources supporting the preservation and teaching of the Cherokee language.",
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=300&fit=crop",
      category: "Archive",
      link: "https://cherokeelanguage.wcu.edu/"
    },
    {
      id: 2,
      title: "Carlyle Letters",
      description: "A digital archive based on the Duke-Edinburgh edition of The Collected Letters of Thomas and Jane Welsh Carlyle.",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop",
      category: "Education",
      link: "https://carlyleletters.wcu.edu/"
    },
    {
      id: 3,
      title: "Misemer-McFee Letters StoryMap",
      description: "Interactive mapping project showcasing the historical development of Western North Carolina.",
      image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=300&fit=crop",
      category: "Mapping",
      link: "https://storymaps.arcgis.com/stories/30e7a2078e5249ca8cca1cd1cf2660f2"
    },
    {
      id: 4,
      title: "Tree Map",
      description: "Interactive map of trees on the WCU campus, including species, location, and historical significance.",
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=400&h=300&fit=crop",
      category: "Community",
      link: "https://otm.wcu.edu/wcu/map/"
    }
  ];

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
        {/* About Cards Section */}
        <section className="py-32 px-4 relative overflow-hidden bg-gradient-to-r from-gray-100 to-gray-300" id="about-section">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-5xl md:text-6xl font-black mb-6 text-[#2C1B39]">
                Why Digital Humanities?
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "What is Digital Humanities?",
                  text: "Digital Humanities combines traditional humanities scholarship with digital tools and methods, creating new ways to research, preserve, and share cultural knowledge.",
                  gradient: "from-[#26B6A2] to-[#1a9080]"
                },
                {
                  title: "Our Services",
                  text: "We offer digitization, archiving, web development, data visualization, and consultation services to help bring your humanities projects into the digital age.",
                  gradient: "from-[#1a9080] to-[#0d5850]"
                },
                {
                  title: "Collaborate With Us",
                  text: "Whether you're a faculty member, student, or community partner, we're here to help you explore the possibilities of digital scholarship and public engagement.",
                  gradient: "from-[#0d5850] to-[#083a34]"
                }
              ].map((card, idx) => (
                <Card
                  key={idx}
                  className={`group relative overflow-hidden border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br ${card.gradient}`}
                >
                  <CardHeader>
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Sparkles size={32} color="white" />
                    </div>
                    <CardTitle className="text-3xl font-black text-white">
                      {card.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed text-white/90">
                      {card.text}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-[#26B6A2] to-[#1a9080]">
          {/* {mounted && (
            <div className="absolute inset-0 opacity-10">
              {[...Array(30)].map((_, i) => {
                const size = Math.random() * 8 + 3; // 3-11vw (responsive to viewport)
                return (
                  <div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      width: `${size}vw`,
                      height: `${size}vw`,
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      background: 'radial-gradient(circle, #DAF55B, transparent)',
                      animation: `float ${Math.random() * 15 + 10}s ease-in-out infinite`,
                      animationDelay: `${Math.random() * 5}s`
                    }}
                  />
                );
              })}
            </div>
          )} */}
          
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <h3 className="text-4xl font-black mb-4 text-white">Get In Touch</h3>
            <p className="text-xl mb-10 text-white/80">Have a project idea or question? We'd love to hear from you.</p>
            <Button
              size="lg"
              className="bg-white text-[#0d5850] hover:bg-gray-100 rounded-full text-lg px-10 py-6 font-bold"
              asChild
            >
              <a href="https://forms.microsoft.com" target="_blank" rel="noopener noreferrer">
                Contact Us
              </a>
            </Button>
            <div className="mt-16 text-sm text-white/60">
              <p>© 2025 Western Carolina University Digital Humanities</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default function About() {
  return (
    <Suspense fallback={null}>
      <AboutContent />
    </Suspense>
  );
}