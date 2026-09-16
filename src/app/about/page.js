'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';
import { Suspense } from 'react';

function AboutContent() {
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
        {/* About Cards Section */}
        <section
          className="py-32 px-4 relative overflow-hidden bg-gradient-to-r from-gray-100 to-gray-300"
          id="about-section"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-5xl md:text-6xl font-black mb-6 text-[#2C1B39]">
                Why Digital Humanities?
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'What is Digital Humanities?',
                  text: 'Digital Humanities combines traditional humanities scholarship with digital tools and methods, creating new ways to research, preserve, and share cultural knowledge.',
                  gradient: 'from-[#26B6A2] to-[#1a9080]',
                },
                {
                  title: 'Our Services',
                  text: 'We offer digitization, archiving, web development, data visualization, and consultation services to help bring your humanities projects into the digital age.',
                  gradient: 'from-[#1a9080] to-[#0d5850]',
                },
                {
                  title: 'Collaborate With Us',
                  text: "Whether you're a faculty member, student, or community partner, we're here to help you explore the possibilities of digital scholarship and public engagement.",
                  gradient: 'from-[#0d5850] to-[#083a34]',
                },
              ].map((card, idx) => (
                <Card
                  key={idx}
                  className={`group relative overflow-hidden border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:-translate-y-2 bg-gradient-to-br ${card.gradient}`}
                >
                  <CardHeader>
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Sparkles size={32} color="white" />
                    </div>
                    <CardTitle className="text-3xl font-black text-white">{card.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-relaxed text-white/90">{card.text}</p>
                  </CardContent>
                </Card>
              ))}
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
