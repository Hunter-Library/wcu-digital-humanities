'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { Suspense } from 'react';
import { ChevronDown } from 'lucide-react';


export function AboutContent() {
  const infoCards = [
    {
      title: 'What is Digital Humanities?',
      text: 'Digital Humanities combines traditional humanities scholarship with digital tools and methods, creating new ways to research, preserve, and share cultural knowledge.',
    },
    {
      title: 'Our Services',
      text: 'We offer digitization, archiving, web development, data visualization, and consultation services to help bring your humanities projects into the digital age.',
    },
    {
      title: 'Collaborate With Us',
      text: "Whether you're a faculty member, student, or community partner, we're here to help you explore the possibilities of digital scholarship and public engagement.",
    },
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

      <main>
        {/* About Cards Section */}
        <section
          className="flex items-center px-4 h-fit md:h-screen py-30 md:py-0 relative overflow-hidden bg-gradient-to-br from-[#26B6A2] via-[#1a9080] to-[#0d5850]"
          id="about-section"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-5xl md:text-6xl font-black mb-6 text-white">
                About Digital Humanities
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {infoCards.map((card, idx) => (
                <Card
                  key={idx}
                  className={"group relative overflow-hidden border border-white/25 bg-white/10 backdrop-blur-md shadow-lg shadow-[#083a34]/10 hover:bg-white/20 hover:border-white/40 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"}
                >
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl
                                    bg-white/20 backdrop-blur-sm
                                    border border-white/20
                                    flex items-center justify-center mb-6
                                    group-hover:scale-110 transition-transform`}>
                      <Sparkles size={32} color="white" />
                    </div>
                    <CardTitle className="text-3xl font-black text-white">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed text-white/85">{card.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-center relative top-25">
              <div className="inline-block text-sm sm:text-base font-semibold justify-center text-white">
                Scroll down to see our featured projects
              </div>
              <ChevronDown className="text-white ml-2 relative top-1 max-w-5 max-h-5" />
            </div>
          </div>
        </section>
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