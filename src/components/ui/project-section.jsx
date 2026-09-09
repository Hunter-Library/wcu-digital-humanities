import * as React from "react"
import { Sparkles, ArrowRight, BookOpen, ExternalLink, ArrowUpRight } from 'lucide-react';
import { ProjectCard, ProjectCardHeader, ProjectCardTitle, ProjectCardContent, ProjectCardDescription } from "@/components/ui/project-card";


export function ProjectSection({ projectList, header, subheader }) {
    return (
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[#2C1B39] mb-4">
              {header}
            </h2>
            <p className="text-lg text-[#2C1B39]/70 max-w-2xl mx-auto">
              {subheader}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
            {projectList.map((project, idx) => (
              <a 
                key={idx} 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <ProjectCard className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white h-full flex flex-col gap-0">
                  <div className="flex justify-start px-2 py-2 md:py-0 md:pt-3 pt-3">
                    <div className="px-2 py-1 rounded-full text-xs md:text-sm bg-[#84C3D1] font-semibold text-black backdrop-blur-dark shadow-md">
                      {project.category}
                    </div>
                  </div>
                  <div className="relative overflow-hidden h-36 sm:h-44 md:h-52 bg-[#f3f4f6]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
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
                  </div>
                  <ProjectCardHeader className="pt-3 md:pt-4">
                    <ProjectCardTitle className="hidden md:block md:leading-snug md:text-xl md:font-bold md:text-[#2C1B39] md:group-hover:text-[#26B6A2] md:transition-colors">
                      {project.title}
                    </ProjectCardTitle>
                    <ProjectCardTitle className="md:hidden text-sm md:text-lg md:text-xl font-bold text-[#2C1B39] group-hover:text-[#26B6A2] transition-colors">
                      {project.mobileTitle ?? project.title}
                    </ProjectCardTitle>
                  </ProjectCardHeader>
                  <ProjectCardContent className="flex-1 flex flex-col pt-1 md:pt-1 pb-3 md:pb-5">
                    <ProjectCardDescription className="text-xs md:text-sm leading-relaxed text-[#2C1B39]/80 line-clamp-3 pb-1 md:mb-2 md:-mt-3">
                      {project.description}
                    </ProjectCardDescription>
                    <span className="mt-auto inline-flex items-center gap-1 text-[#0d5850] font-bold text-xs md:text-sm">
                      View Project
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </ProjectCardContent>
                </ProjectCard>
              </a>
            ))}
          </div>
        </div>
    )
}
    