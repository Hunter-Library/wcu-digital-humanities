'use client'

import React, { useState, useEffect, act } from 'react';
import { Menu, X, ExternalLink, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setLoading(true);
  }, [activeTab])

  const projects = [
    {
      id: 1,
      title: "Appalachian Oral Histories",
      description: "Preserving and digitizing the voices and stories of Appalachian communities through interactive multimedia archives.",
      image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=300&fit=crop",
      category: "Archive"
    },
    {
      id: 2,
      title: "Cherokee Language Revitalization",
      description: "Digital tools and resources supporting the preservation and teaching of the Cherokee language.",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=300&fit=crop",
      category: "Education"
    },
    {
      id: 3,
      title: "Historic Maps Digitization",
      description: "Interactive mapping project showcasing the historical development of Western North Carolina.",
      image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=400&h=300&fit=crop",
      category: "Mapping"
    },
    {
      id: 4,
      title: "Community Memory Project",
      description: "Collaborative digital storytelling platform connecting generations through shared memories.",
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=400&h=300&fit=crop",
      category: "Community"
    }
  ];

  const ourWork = [
    {
      title: "Body Electricity: A Timeline",
      description: "We help institutions and communities preserve their cultural heritage through digitization, metadata creation, and sustainable digital repositories.",
      link: "https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=1PzQuHJFkmkm41JzJOQd1HkuQdJE8wS2z2Shf7Dw7pk8&font=Default&lang=en&initial_zoom=2&height=650"
    },
    {
      title: "History Pin",
      description: "Developing spatial humanities projects that explore the geographic dimensions of historical and cultural phenomena.",
      link: "https://www.historypin.org/en/wcu-digital-collections-s-collection/geo/35.309046,-83.181241,15/bounds/35.299327,-83.208235,35.318763,-83.154247/paging/1/state/map"
    },
    {
      title: "A Comparison of Hurricane Helene and Hurricane Katrina",
      description: "Developing spatial humanities projects that explore the geographic dimensions of historical and cultural phenomena.",
      link: "/WordpressPosts/weider-helene.html"
    },
    {
      title: "Travel WNC 1890s",
      description: "Developing spatial humanities projects that explore the geographic dimensions of historical and cultural phenomena.",
      link: "https://s3.amazonaws.com/uploads.knightlab.com/storymapjs/3f1e4b58fe42b49bbc829f1eab941b85/travel-western-north-carolina-1890s/index.html"
    },
    {
      title: "Travel WNC 1910s",
      description: "Developing spatial humanities projects that explore the geographic dimensions of historical and cultural phenomena.",
      link: "https://s3.amazonaws.com/uploads.knightlab.com/storymapjs/3f1e4b58fe42b49bbc829f1eab941b85/travel-western-north-carolina-1910s/index.html"
    },
    {
      title: "Travel WNC 1930s",
      description: "Developing spatial humanities projects that explore the geographic dimensions of historical and cultural phenomena.",
      link: "https://s3.amazonaws.com/uploads.knightlab.com/storymapjs/3f1e4b58fe42b49bbc829f1eab941b85/travel-western-north-carolina-1/index.html"
    },
    {
      title: "Recreating Campus Life: A Look back at WCU's campus",
      description: "Developing spatial humanities projects that explore the geographic dimensions of historical and cultural phenomena.",
      link: "https://storymaps.arcgis.com/stories/be0e108e544e42db96e414d0407f9fc4"
    },
    {
      title: "WCU History",
      description: "Transforming complex humanities research into accessible, interactive visualizations that reveal patterns and insights.",
      link: "https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=1fabw6X1EFMvEA1DzgZS6GIemtMw2WSZvG2-Z0Msg4T4&font=Default&lang=en&initial_zoom=2&height=650"
    },
    {
      title: "WCU Political Science Department History",
      description: "Creating engaging online exhibitions that bring history and culture to life through multimedia storytelling and innovative web technologies.",
      link: "https://cdn.knightlab.com/libs/timeline3/latest/embed/index.html?source=11zSM2c4nkm3taxnhCvKeg4DFcAKii3jX627W5uCmpl8&font=Default&lang=en&timenav_position=top&initial_zoom=2&height=650"
    },
    {
      title: "Welcome to DegreePlus-Digital at Hunter Library!",
      description: "Developing spatial humanities projects that explore the geographic dimensions of historical and cultural phenomena.",
      link: "/WordpressPosts/degree-plus.html"
    },
  ];

  const ScrollToSectionOnClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const Navigation = () => (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/80 backdrop-blur-sm'}`}>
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
              { label: 'Home', type: 'page', href: '/' },
              { label: 'About', type: 'section', id: 'about-section' },
              { label: 'All Projects', type: 'section', id: 'our-work-section' },
              { label: 'Make Your Own', type: 'page', href: '/make-your-own' },
            ].map((item) => {
              if(item.type === 'section') {
                return <Button key={item.id}
                  variant="ghost"
                  className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer" onClick={() => ScrollToSectionOnClick(item.id)}>
                  {item.label}
                </Button>
              }
              else if(item.type === 'page') {
                return <Link key={item.label} href={item.href}>
                  <Button key={item.id}
                    variant="ghost"
                    className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer"
                  >
                    {item.label}
                  </Button>
                </Link>
              }
          })}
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
    </nav>
  );

  return (
    <div className="min-h-screen bg-white">
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
      
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
          {/* Video Background */}
          <div className="absolute inset-0">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/hero-video.mp4" type="video/mp4" />
            </video>
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#26B6A2]/80 via-[#1a9080]/70 to-[#0d5850]/80"></div>
          </div>
          
          <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
            <div className="inline-block mb-6 px-6 py-2 rounded-full text-sm font-semibold bg-white/10 backdrop-blur-md border border-white/20">
              Innovating at WCU
            </div>
            <h2 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
              Shaping Digital
              <br />
              <span className="bg-gradient-to-r from-[#DAF55B] to-[#E5E6BD] bg-clip-text text-transparent">
                Futures
              </span>
            </h2>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-12 opacity-90 leading-relaxed">
              Exploring the intersection of technology, culture, and scholarship in Western North Carolina
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#26B6A2] hover:bg-gray-100 text-lg px-8 py-6 rounded-full font-bold cursor-pointer" onClick={() => ScrollToSectionOnClick('our-work-section')}>
                Explore Projects
                <ChevronRight className="ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg px-8 py-6 rounded-full font-bold cursor-pointer" onClick={() => {
                router.push('/make-your-own');
              }}>
                Learn More
              </Button>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1.5 h-1.5 bg-white/60 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-32 px-4 relative overflow-hidden bg-gradient-to-b from-[#E5E6BD] to-[#f5f5dc]">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,#2C1B39_1px,transparent_0)] bg-[length:40px_40px]"></div>
          </div>
          
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-20">
              <div className="inline-block mb-4 px-6 py-2 rounded-full text-sm font-bold bg-[#DBF0F4] text-[#2C1B39]">
                Community Spotlight
              </div>
              <h3 className="text-5xl md:text-6xl font-black mb-6 text-[#2C1B39]">
                Featured Projects
              </h3>
              <p className="text-xl opacity-70 max-w-2xl mx-auto text-[#2C1B39]">
                Discover innovative digital humanities projects from our community
              </p>
            </div>
            
            <div className="relative" style={{ minHeight: '900px' }}>
              {/* Desktop: Staggered floating layout */}
              <div className="hidden md:block">
                {projects.map((project, idx) => {
                  const positions = [
                    { top: '0%', left: '5%', maxWidth: '380px' },
                    { top: '15%', left: '55%', maxWidth: '400px' },
                    { top: '55%', left: '8%', maxWidth: '390px' },
                    { top: '75%', left: '60%', maxWidth: '385px' }
                  ];
                  
                  return (
                    <div
                      key={project.id}
                      className="absolute transform hover:scale-105 hover:z-50 transition-all duration-500"
                      style={{
                        top: positions[idx].top,
                        left: positions[idx].left,
                        animation: `float ${4 + idx * 0.5}s ease-in-out infinite`,
                        animationDelay: `${idx * 0.3}s`,
                        maxWidth: positions[idx].maxWidth,
                        width: '90%',
                        zIndex: 10 + idx
                      }}
                    >
                      <div className="relative group cursor-pointer">
                        <div className="absolute inset-0 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity bg-[radial-gradient(circle,#26B6A2,transparent)] scale-110"></div>
                        
                        <div className="relative">
                          <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden shadow-2xl border-4 border-[#DAF55B] mx-auto mb-6 group-hover:border-8 transition-all duration-300">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                          
                          <Card className="bg-white/95 backdrop-blur-md border-0 shadow-xl">
                            <CardHeader>
                              <span className="inline-block px-4 py-1 rounded-full text-xs font-bold mb-3 bg-[#DBF0F4] text-[#2C1B39]">
                                {project.category}
                              </span>
                              <CardTitle className="text-2xl text-[#2C1B39]">
                                {project.title}
                              </CardTitle>
                            </CardHeader>
                            <CardContent>
                              <CardDescription className="text-sm leading-relaxed mb-4 text-[#2C1B39]/80">
                                {project.description}
                              </CardDescription>
                              <Button variant="ghost" className="text-[#26B6A2] hover:text-[#26B6A2] p-0 h-auto font-bold">
                                Learn More
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                              </Button>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Mobile/Narrow: 2x2 Grid */}
              <div className="md:hidden grid grid-cols-2 gap-6 px-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="relative group cursor-pointer"
                  >
                    <div className="relative">
                      <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden shadow-2xl border-4 border-[#DAF55B] mx-auto mb-4 group-hover:border-6 transition-all duration-300">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      
                      <Card className="bg-white/95 backdrop-blur-md border-0 shadow-xl">
                        <CardHeader className="p-4">
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 bg-[#DBF0F4] text-[#2C1B39]">
                            {project.category}
                          </span>
                          <CardTitle className="text-lg text-[#2C1B39]">
                            {project.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                          <CardDescription className="text-xs leading-relaxed mb-3 text-[#2C1B39]/80">
                            {project.description}
                          </CardDescription>
                          <Button variant="ghost" className="text-[#26B6A2] hover:text-[#26B6A2] p-0 h-auto font-bold text-xs">
                            Learn More
                            <ArrowRight className="ml-1 h-3 w-3" />
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-32">
              <Button size="lg" className="bg-gradient-to-r from-[#26B6A2] to-[#1a9080] text-white hover:shadow-2xl rounded-full text-lg px-10 py-6 font-bold">
                View All Projects
                <ChevronRight className="ml-2" />
              </Button>
            </div>
          </div>
        </section>

        {/* Our Work Section */}
        <section className="py-32 px-4 relative overflow-hidden bg-white" id="our-work-section">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-block mb-4 px-6 py-2 rounded-full text-sm font-bold bg-[#E5E6BD] text-[#2C1B39]">
                What We Do
              </div>
              <h3 className="text-5xl md:text-6xl font-black mb-6 text-[#2C1B39]">
                Our Work
              </h3>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4">
                <div className='space-y-3 max-h-50 md:max-h-55 lg:max-h-140 xl:max-h-160 overflow-y-auto'>
                  {ourWork.map((item, idx) => (
                    <Button
                      key={idx}
                      onClick={() => setActiveTab(idx)}
                      variant={activeTab === idx ? "default" : "outline"}
                      className={`w-full justify-between overflow-hidden text-ellipsis text-left px-8 py-6 rounded-2xl transition-all duration-300 font-bold text-lg h-auto cursor-pointer ${
                        activeTab === idx 
                          ? 'bg-[#26B6A2] text-white hover:bg-[#26B6A2]' 
                          : 'border-2 hover:bg-gray-50'
                      }`}
                    >
                      <span className='w-full whitespace-nowrap overflow-hidden text-ellipsis'>{item.title}</span>
                      <ChevronRight className={`flex-shrink-0 transition-transform ${activeTab === idx ? 'translate-x-1' : ''}`} />
                    </Button>
                  ))}
                </div>
              </div>

              <div className="grid lg:col-span-8 sm:mt-10 md:mt-0 lg:mt-0 justify-items-center">
  
                <span className='font-bold justify-center center-items text-2xl content-center'>
                  {ourWork[activeTab].title}
                </span>

                {loading && (
                  <div className="flex justify-center items-center h-[650px] w-full">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-[#26B6A2] border-t-transparent"></div>
                  </div>
                )}

                {/* Iframe */}
                <iframe
                  src={ourWork[activeTab].link}
                  width="100%"
                  height="650"
                  frameBorder="0"
                  style={{ display: loading ? "none" : "block" }}
                  onLoad={() => setLoading(false)}
                ></iframe>

                <div className="mt-4 flex justify-end">
                  <a
                    href={ourWork[activeTab].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-[#26B6A2] font-semibold hover:underline"
                  >
                    Open in New Window
                    <ExternalLink size={16} />
                  </a>
                </div>

              </div>

            </div>

            <div className="text-center mt-20">
              <Link href="https://digitalhumanities.wcu.edu/omeka/" target='_blank' size="lg" className="bg-[#26B6A2] text-white hover:bg-[#1a9080] rounded-full text-lg px-10 py-6 font-bold">
                Browse Omeka Projects
              </Link>
            </div>
          </div>
        </section>

        {/* About Cards Section */}
        <section className="py-32 px-4 relative overflow-hidden bg-gradient-to-b from-[#E5E6BD] to-[#DBF0F4]" id="about-section">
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
                  gradient: "from-[#DAF55B] to-[#b8d145]"
                },
                {
                  title: "Collaborate With Us",
                  text: "Whether you're a faculty member, student, or community partner, we're here to help you explore the possibilities of digital scholarship and public engagement.",
                  gradient: "from-[#2C1B39] to-[#1a1123]"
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
              className="bg-white text-[#26B6A2] hover:bg-gray-100 rounded-full text-lg px-10 py-6 font-bold"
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