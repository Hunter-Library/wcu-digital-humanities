'use client';

import Button from '@/components/ui/button';
import { ArrowRight, BookOpen, ExternalLink, Mail, Sparkles } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CarouselMenu from '@/components/ui/CarouselMenuUI';
import ToolCarouselSections from '@/components/ui/ToolsCarouselSections';
import { projectSteps } from '@/project-data/project-steps';
import { Suspense } from 'react';

function MakeYourOwnContent() {
  return (
    <div className="min-h-screen min-w-screen bg-transparent">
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
        {/* Hero Section - Smaller */}
        <section
          className="relative py-20 px-4 overflow-hidden bg-gradient-to-br from-[#26B6A2] via-[#1a9080] to-[#0d5850] scroll-mt-20"
          id="make-your-own"
        >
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
              Create digital collections and online exhibitions using our tools
            </p>
            <Button
              size="lg"
              className="bg-white text-[#0d5850] hover:bg-gray-100 text-base px-8 py-5 rounded-full font-bold"
              asChild
            >
              <a
                href="https://forms.cloud.microsoft/r/XWNGMHkd0P"
                target="_blank"
                rel="noopener noreferrer"
              >
                Submit a Request
                <ArrowRight className="ml-2" />
              </a>
            </Button>
          </div>
        </section>

        {/* Steps Section - More Visual */}
        <section className="py-24 px-4 bg-gradient-to-b from-white to-[#DBF0F4]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 mb-4 px-6 py-2 rounded-full text-sm font-bold bg-[#26B6A2]/10 text-[#0d5850]">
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
              {projectSteps.map((step, idx) => {
                const Icon = step.icon;
                const gradients = [
                  'from-[#26B6A2] to-[#1a9080]',
                  'from-[#DAF55B] to-[#b8d145]',
                  'from-[#2C1B39] to-[#1a1123]',
                ];
                return (
                  <Card
                    key={idx}
                    className="relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group bg-white"
                  >
                    <div
                      className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${gradients[idx]}`}
                    ></div>
                    <div className="absolute top-2 right-4 text-[140px] font-black text-[#26B6A2]/15 leading-none pointer-events-none">
                      {step.number}
                    </div>
                    <CardHeader className="relative z-10 pt-8">
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradients[idx]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}
                      >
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
                          className="text-[#0d5850] hover:text-[#0d5850] p-0 h-auto font-bold text-sm"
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
            <Card className="relative overflow-hidden border-0 shadow-2xl bg-[#0d5850]">
              <div className="absolute inset-0 bg-gradient-to-br from-[#26B6A2] to-[#1a9080]"></div>
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
              <CardContent className="relative z-10 p-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-4">
                  <Mail size={32} color="white" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2">Ready to Begin?</h3>
                <p className="text-base text-white/90 mb-6 max-w-2xl mx-auto">
                  Click the button below to submit a request, and we'll be with you as soon as
                  possible.
                </p>
                <Button
                  size="lg"
                  className="bg-white text-[#0d5850] hover:bg-gray-100 rounded-full text-base px-8 py-5 font-bold shadow-xl"
                  asChild
                >
                  <a
                    href="https://forms.cloud.microsoft/r/XWNGMHkd0P"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Submit a Form
                    <ExternalLink className="ml-2" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* What is Omeka Section - Side by Side */}
        <section className="px-4 g-gradient-to-b from-[#E5E6BD] to-white" id="tools-we-use-section">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <h2 className="text-4xl md:text-5xl font-black text-[#2C1B39] mt-4 mb-4">
                The Tools We Use
              </h2>
            </div>
          </div>

          <CarouselMenu>
            <ToolCarouselSections></ToolCarouselSections>
          </CarouselMenu>
        </section>

        {/* CTA Section - More Engaging */}
        <section className="py-20 px-4 relative overflow-hidden bg-[#0d5850]">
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
              Join the community of scholars, students, and cultural organizations working with us
              to preserve and share digital collections.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-[#0d5850] hover:bg-gray-100 text-base px-8 py-5 rounded-full font-bold shadow-xl"
                asChild
              >
                <a
                  href="https://forms.cloud.microsoft/r/XWNGMHkd0P"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Submit a Request
                  <ExternalLink className="ml-2" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white bg-transparent text-white hover:bg-white/10 text-base px-8 py-5 rounded-full font-bold"
                asChild
              >
                <a href="/all-projects" target="_blank" rel="noopener noreferrer">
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

export default function MakeYourOwnPage() {
  return (
    <Suspense fallback={null}>
      <MakeYourOwnContent />
    </Suspense>
  );
}
