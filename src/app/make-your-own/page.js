'use client'

import React, { useState, useEffect } from 'react';
import { Mail, ExternalLink, ArrowRight, BookOpen, Users, Lightbulb, CheckCircle2, Sparkles, Menu, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';

export default function MakeYourOwnPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'All Projects', href: '/projects' },
    { label: 'Make Your Own', href: '/make-your-own' }
  ];

  const steps = [
    {
      number: "01",
      title: "Request Your Account",
      description: "Email our Digital Humanities coordinator to schedule a consultation and request your Omeka account.",
      icon: Mail,
      action: "Email Now",
      link: "mailto:kcarpenter@email.wcu.edu"
    },
    {
      number: "02",
      title: "Meet & Plan",
      description: "Discuss your project goals, timeline, and resources. We'll help you plan your digital humanities project from start to finish.",
      icon: Users,
      action: "Learn More"
    },
    {
      number: "03",
      title: "Start Creating",
      description: "Once your account is approved, access the Omeka platform and begin building your digital collection or exhibit.",
      icon: Lightbulb,
      action: "Visit Omeka",
      link: "https://digitalhumanities.wcu.edu/omeka/"
    }
  ];

  const exampleProjects = [
    {
      title: "55 and Time to Jive",
      description: "Nathaniel Lowery (aka 'Nat the Cat') worked as a DJ at WWIT radio station in Canton during the 1950s, helping to bring the black and white community together through music.",
      image: "https://digitalhumanities.wcu.edu/omeka/files/square_thumbnails/19839c1135dda856be5977afd3144555.jpg",
      category: "Cultural History",
      link: "https://digitalhumanities.wcu.edu/omeka/exhibits/show/55-and-time-to-jive"
    },
    {
      title: "Cherokee Structures",
      description: "An archaeological exploration of Cherokee structures across different phases including Woodland, Pisgah, and Qualla phases in Western North Carolina.",
      image: "https://digitalhumanities.wcu.edu/omeka/files/square_thumbnails/971b5b49e554ce72f6858a6ed34445ca.jpg",
      category: "Archaeology",
      link: "https://digitalhumanities.wcu.edu/omeka/exhibits/show/cherokee-structures"
    },
    {
      title: "Appalachian Women's Museum",
      description: "Stories of ordinary women leading extraordinary lives in Appalachia, preserving their achievements in arts, government, education and social causes.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop",
      category: "Women's History",
      link: "https://digitalhumanities.wcu.edu/omeka/exhibits/show/appalachian-women-s-museum"
    },
    {
      title: "Frank Fry Collection",
      description: "Mining superintendent and hotel owner Frank Fry's photographs documenting life in Western North Carolina at the turn of the 20th century.",
      image: "https://digitalhumanities.wcu.edu/omeka/files/square_thumbnails/e08c525a0d3b0b4d541bbd533ca158b3.jpg",
      category: "Photography",
      link: "https://digitalhumanities.wcu.edu/omeka/exhibits/show/frank-fry"
    },
    {
      title: "Breaking Down Barriers",
      description: "The desegregation of Haywood County Schools and the struggle to overcome adversity, racism, and changes in school demographics.",
      image: "https://digitalhumanities.wcu.edu/omeka/files/square_thumbnails/ceeda5eb9de682249bcb691bbb19726c.jpg",
      category: "Civil Rights",
      link: "https://digitalhumanities.wcu.edu/omeka/exhibits/show/breaking-down-the-barriers--de"
    },
    {
      title: "Lost But Not Forgotten",
      description: "Mapping Jackson County's historic communities using historic maps, photos, oral histories, and written sources from the early 20th century.",
      image: "https://digitalhumanities.wcu.edu/omeka/files/square_thumbnails/1e3cc59b06c901efb1a955ce1da4424c.jpg",
      category: "Geography",
      link: "https://digitalhumanities.wcu.edu/omeka/exhibits/show/lost-but-not-forgotten--mappin"
    }
  ];

  const features = [
    "Easy-to-use content management system",
    "Beautiful, customizable themes",
    "Dublin Core metadata standards",
    "Support for images, audio, video, and documents",
    "Public or private collections",
    "Free hosting and technical support"
  ];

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
              { label: 'Home', href: '/' },
              { label: 'About', href: '/#about-section' },
              { label: 'All Projects', href: '/#our-work-section' },
              { label: 'Omeka Projects', href: 'https://digitalhumanities.wcu.edu/omeka/'},
              { label: 'Make Your Own', href: '/make-your-own' },
            ].map((item) => (
              <Link key={item.label} href={item.href}>
                <Button
                  variant="ghost"
                  className="rounded-full font-semibold hover:bg-[#26B6A2] hover:text-white transition-all cursor-pointer"
                >
                  {item.label}
                </Button>
              </Link>
            ))}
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
      {/* Hero Section - Smaller */}
      <section className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-[#26B6A2] via-[#1a9080] to-[#0d5850]">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_2px_2px,white_1px,transparent_0)] bg-[length:40px_40px]"></div>
        </div>
        
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 rounded-full text-sm font-semibold bg-white/10 backdrop-blur-md border border-white/20 text-white">
            <Sparkles size={16} />
            Get Started Today
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
            Make Your Own Digital Project
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-6 leading-relaxed max-w-3xl mx-auto">
            Create digital collections and online exhibitions using Omeka
          </p>
          <Button 
            size="lg" 
            className="bg-white text-[#26B6A2] hover:bg-gray-100 text-base px-8 py-5 rounded-full font-bold"
            asChild
          >
            <a href="mailto:kcarpenter@email.wcu.edu">
              Request an Account
              <ArrowRight className="ml-2" />
            </a>
          </Button>
        </div>
      </section>

      {/* Steps Section - More Visual */}
      <section className="py-24 px-4 bg-gradient-to-b from-white to-[#DBF0F4]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 rounded-full text-sm font-bold bg-[#26B6A2]/10 text-[#26B6A2]">
              <Sparkles size={16} />
              Simple Process
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#2C1B39] mb-4">
              Three Easy Steps
            </h2>
            <p className="text-lg text-[#2C1B39]/70 max-w-2xl mx-auto">
              From initial consultation to published project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const gradients = [
                'from-[#26B6A2] to-[#1a9080]',
                'from-[#DAF55B] to-[#b8d145]',
                'from-[#2C1B39] to-[#1a1123]'
              ];
              return (
                <Card key={idx} className="relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group bg-white">
                  <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${gradients[idx]}`}></div>
                  <div className="absolute -top-10 -right-10 text-[140px] font-black text-[#DBF0F4]/30 leading-none">
                    {step.number}
                  </div>
                  <CardHeader className="relative z-10 pt-8">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradients[idx]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                      <Icon size={28} color="white" />
                    </div>
                    <CardTitle className="text-2xl font-black text-[#2C1B39]">
                      {step.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <CardDescription className="text-sm leading-relaxed mb-4 text-[#2C1B39]/80">
                      {step.description}
                    </CardDescription>
                    {step.link && (
                      <Button 
                        variant="ghost" 
                        className="text-[#26B6A2] hover:text-[#26B6A2] p-0 h-auto font-bold text-sm"
                        asChild
                      >
                        <a href={step.link}>
                          {step.action}
                          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Contact Card - More Prominent */}
          <Card className="relative overflow-hidden border-0 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#26B6A2] to-[#1a9080]"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
            <CardContent className="relative z-10 p-10 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                <Mail size={32} color="white" />
              </div>
              <h3 className="text-2xl font-black text-white mb-2">
                Ready to Begin?
              </h3>
              <p className="text-base text-white/90 mb-6 max-w-2xl mx-auto">
                Contact our Digital Humanities Coordinator: <strong>kcarpenter@email.wcu.edu</strong>
              </p>
              <Button 
                size="lg"
                className="bg-white text-[#26B6A2] hover:bg-gray-100 rounded-full text-base px-8 py-5 font-bold shadow-xl"
                asChild
              >
                <a href="mailto:kcarpenter@email.wcu.edu">
                  Send Email
                  <Mail className="ml-2" />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Example Projects Section - More Dynamic */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#E5E6BD] to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 rounded-full text-sm font-bold bg-white text-[#2C1B39] shadow-md">
              <BookOpen size={16} />
              Current Projects
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#2C1B39] mb-4">
              Explore Student & Faculty Work
            </h2>
            <p className="text-lg text-[#2C1B39]/70 max-w-2xl mx-auto">
              See what others have created with Omeka at WCU
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {exampleProjects.map((project, idx) => (
              <a 
                key={idx} 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white h-full">
                  <div className="relative overflow-hidden h-52">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-white font-bold flex items-center gap-2">
                        View Project
                        <ExternalLink size={16} />
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-[#2C1B39] backdrop-blur-sm shadow-md">
                      {project.category}
                    </div>
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl font-bold text-[#2C1B39] group-hover:text-[#26B6A2] transition-colors line-clamp-2">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed text-[#2C1B39]/80 line-clamp-3">
                      {project.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-[#26B6A2] to-[#1a9080] text-white hover:shadow-2xl rounded-full text-base px-8 py-5 font-bold"
              asChild
            >
              <a href="https://digitalhumanities.wcu.edu/omeka/" target="_blank" rel="noopener noreferrer">
                Browse All Projects
                <ExternalLink className="ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* What is Omeka Section - Side by Side */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 rounded-full text-sm font-bold bg-[#DBF0F4] text-[#2C1B39]">
                <Sparkles size={16} />
                About the Platform
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-[#2C1B39] mb-6">
                What is Omeka?
              </h2>
              <p className="text-base text-[#2C1B39]/80 leading-relaxed mb-4">
                Omeka is a free, open-source content management system designed specifically for digital humanities projects. It's perfect for creating digital collections, online exhibitions, and scholarly archives.
              </p>
              <p className="text-base text-[#2C1B39]/80 leading-relaxed mb-6">
                Whether you're a faculty member, student, or community partner, Omeka provides the tools you need to share your research and cultural heritage with the world.
              </p>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-[#26B6A2] text-[#26B6A2] hover:bg-[#26B6A2] hover:text-white rounded-full text-base px-8 py-5 font-bold"
                asChild
              >
                <a href="https://omeka.org" target="_blank" rel="noopener noreferrer">
                  Learn About Omeka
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

      {/* CTA Section - More Engaging */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#26B6A2] to-[#0d5850]"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[length:30px_30px]"></div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#DAF55B]/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#DBF0F4]/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
            <BookOpen size={40} color="white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Your Story Deserves to Be Told
          </h2>
          <p className="text-lg text-white/90 mb-10 leading-relaxed max-w-2xl mx-auto">
            Join the community of scholars, students, and cultural organizations using Omeka to preserve and share digital collections.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-white text-[#26B6A2] hover:bg-gray-100 text-base px-8 py-5 rounded-full font-bold shadow-xl"
              asChild
            >
              <a href="mailto:kcarpenter@email.wcu.edu">
                Request an Account
                <Mail className="ml-2" />
              </a>
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 text-base px-8 py-5 rounded-full font-bold"
              asChild
            >
              <a href="https://digitalhumanities.wcu.edu/omeka/" target="_blank" rel="noopener noreferrer">
                View All Projects
                <ExternalLink className="ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
}