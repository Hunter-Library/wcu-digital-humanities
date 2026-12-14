'use client';

import Button from '@/components/ui/button';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Suspense } from 'react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { featuredProjects } from '@/project-data/featured-projects';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ImageCarousel from '@/components/ui/ImageCarousel/image-carousel';
import AboutSection from '@/components/ui/about-section';

function HomeContent() {
  const router = useRouter();
  const heroSectionImages = ['hero-video.mp4', 'mountain-photo.jpg', 'hunter-library.jpg']; //Images that the hero section carousel will scroll through.

  const projects = [
    {
      id: 1,
      title: "Southern Appalachian Digital Collections",
      description: "A digital collection of historical photographs, documents, and other materials related to the Southern Appalachian region.",
      image: "/wcu-digital-humanities/Images/ProjectCards/sadc-letter.jpg",
      category: "Archive",
      link: "https://southernappalachiandigitalcollections.org/"
    },
    {
      id: 2,
      title: "Carlyle Letters",
      description: "A digital archive based on the Duke-Edinburgh edition of The Collected Letters of Thomas and Jane Welsh Carlyle.",
      image: "/wcu-digital-humanities/Images/ProjectCards/CarlyleLetters.png",
      category: "Education",
      link: "https://carlyleletters.wcu.edu/"
    },
    {
      id: 3,
      title: "Misemer-McFee Letters StoryMap on WCU History",
      description: "Interactive mapping project showcasing the historical development of Western North Carolina.",
      image: "/wcu-digital-humanities/Images/ProjectCards/wcu-history-timeline.png",
      category: "Mapping",
      link: "https://storymaps.arcgis.com/stories/30e7a2078e5249ca8cca1cd1cf2660f2"
    },
    {
      id: 4,
      title: "Tree Map",
      description: "Interactive map of trees on the WCU campus, including species, location, and historical significance.",
      image: "/wcu-digital-humanities/Images/ProjectCards/tree-map.png",
      category: "Community",
      link: "https://otm.wcu.edu/wcu/map/"
    }
  ];

  return (
    <div className="min-h-screen bg-transparent">
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
      `}</style>

      <main className="pt-20">
        {/* Hero Section */}
        <section
          className="relative h-screen flex items-center justify-center overflow-hidden scroll-mt-20 bg-[#0d5850]"
          id="home"
        >

          <ImageCarousel images={heroSectionImages} />

          <div className="relative z-10 h-fit text-center text-white px-4 max-w-5xl mx-auto">
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight break-words">
              Digital Humanities and Scholarships at
              <br />
              <span className="bg-gradient-to-r from-[#DAF55B] to-[#E5E6BD] bg-clip-text text-transparent">
                WCU
              </span>
            </h2>
            <h3 className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-12 opacity-90 leading-relaxed">
              A showcase of digital projects from across WCU, and a starting point for your own.
            </h3>

            <div className="grid gap-x-3 grid-cols-1 grid-rows-3 w-fit md:grid-cols-2 md:grid-rows-2 mx-auto">
              <Button
                size="lg"
                className="bg-white row-1 md:col-span-2 text-[#0d5850] hover:bg-gray-100 text-lg py-6 rounded-full font-bold cursor-pointer"
                onClick={() =>
                  document
                    .getElementById('featured-projects-section')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Explore Projects
                <ChevronRight className="-ml-1.5 min-h-4.5 min-w-4.5 mt-0.5" strokeWidth={3} />
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="row-2 md:row-2 md:col-1 border-2 border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg py-6 rounded-full font-bold cursor-pointer md:mt-1 mt-0"
              >
                <Link href="/make-your-own">Make Your Own</Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="row-3 md:row-2 md:col-2 border-2 border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 text-lg py-6 rounded-full font-bold cursor-pointer md:mt-1 mt-1"
                onClick={() =>
                  document
                    .getElementById('about-section')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                Learn More
                
              </Button>
            </div>
          </div>
        </section>

        <section
          className="relative overflow-hidden"
          id="about-section"
        >
          <AboutSection />
        </section>

        {/* Featured Projects Section */}
        <section
          className="py-32 px-4 relative overflow-hidden bg-gradient-to-b from-[#E5E6BD] to-[#f5f5dc]"
          id="featured-projects-section"
        >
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

            <div className="relative min-h-[900px] lg:min-h-[1000px]">
              {/* Desktop: Staggered floating layout */}
              <div className="hidden lg:block">
                {projects.map((project, idx) => {
                  const positions = [
                    { top: '0%', left: '5%', maxWidth: '380px' },
                    { top: '15%', left: '55%', maxWidth: '400px' },
                    { top: '55%', left: '8%', maxWidth: '390px' },
                    { top: '75%', left: '60%', maxWidth: '385px' },
                  ];

                  return (
                    <div
                      key={project.id}
                      className="absolute"
                      style={{
                        top: positions[idx].top,
                        left: positions[idx].left,
                        maxWidth: positions[idx].maxWidth,
                        width: '90%',
                        zIndex: 10 + idx,
                      }}
                      onClick={() => window.open(project.link, '_blank')}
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
                              <span className="inline-block px-4 py-1 mt-2 rounded-full text-xs font-bold mb-3 bg-[#DBF0F4] text-[#2C1B39]">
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
                              <Button
                                variant="ghost"
                                className="text-[#0d5850] hover:text-[#0d5850] p-0 h-auto font-bold"
                              >
                                View Project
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
              <div className="lg:hidden grid grid-cols-2 gap-6 px-4">
                {projects.map(project => (
                  <div key={project.id} className="relative group cursor-pointer">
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
                          <CardTitle className="text-lg text-[#2C1B39]">{project.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 pt-0">
                          <CardDescription className="text-xs leading-relaxed mb-3 text-[#2C1B39]/80">
                            {project.description}
                          </CardDescription>
                          <Button
                            variant="ghost"
                            className="text-[#0d5850] hover:text-[#0d5850] p-0 h-auto font-bold text-xs"
                          >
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

            <div className="text-center mt-16 lg:mt-32">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#26B6A2] to-[#1a9080] text-white hover:shadow-2xl rounded-full text-lg px-10 py-6 font-bold cursor-pointer"
                onClick={() => {
                  router.push('/all-projects');
                }}
              >
                View All Projects
                <ChevronRight className="max-w-5 max-h-5" />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
