import React, { useState } from 'react';
import { ExternalLink, Github, Code, Database, Globe } from 'lucide-react';

const ProjectsSection = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  const getProjectIcon = (type) => {
    switch (type) {
      case 'Full Stack Web Application':
        return <Database size={20} />;
      case 'Web Application':
        return <Globe size={20} />;
      case 'Frontend Design':
        return <Code size={20} />;
      case 'Backend Application':
        return <Database size={20} />;
      default:
        return <Code size={20} />;
    }
  };

  return (
    <section className="py-20 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="font-normal text-[#232323] leading-none uppercase mb-6"
            style={{
              fontFamily: 'ui-sans-serif, system-ui, sans-serif',
              fontSize: 'clamp(40px, 8vw, 150px)'
            }}
          >
            PROJECTS
          </h2>
          <div 
            className="font-mono text-[#232323] uppercase tracking-wider"
            style={{ fontSize: 'clamp(10px, 1.5vw, 18px)' }}
          >
            SELECTED WORK
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#F2F2F2] border border-[#232323]/10 p-8 transition-all duration-200 hover:transform hover:translate-y-[-2px] hover:shadow-[0_4px_20px_rgba(35,35,35,0.1)] cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="text-[#38FF62]">
                    {getProjectIcon(project.type)}
                  </div>
                  <div>
                    <h3 
                      className="font-normal text-[#232323] mb-1"
                      style={{
                        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                        fontSize: 'clamp(16px, 2.5vw, 30px)'
                      }}
                    >
                      {project.name}
                    </h3>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70">
                      {project.type}
                    </p>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <button className="text-[#232323]/50 hover:text-[#38FF62] transition-colors">
                    <Github size={18} />
                  </button>
                  <button className="text-[#232323]/50 hover:text-[#38FF62] transition-colors">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>

              {/* Project Description */}
              <p 
                className="text-[#232323] leading-relaxed mb-6"
                style={{
                  fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                  fontSize: 'clamp(14px, 1.8vw, 18px)',
                  lineHeight: '1.33'
                }}
              >
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-4">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#232323] mb-3">
                  TECHNOLOGIES
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech, index) => (
                    <span
                      key={index}
                      className="bg-white border border-[#232323]/20 px-3 py-1 font-mono text-xs text-[#232323] uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="bg-[#38FF62] px-3 py-1 font-mono text-xs text-[#232323] uppercase tracking-wider">
                      +{project.technologies.length - 4} MORE
                    </span>
                  )}
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#38FF62]">
                  {project.status}
                </span>
                <button className="btn-ghost bg-transparent border-none px-4 py-2 font-mono text-xs font-normal text-[#232323] uppercase tracking-wider cursor-pointer transition-all duration-150 hover:opacity-70 hover:underline">
                  VIEW DETAILS
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Details Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 
                    className="font-normal text-[#232323] mb-2"
                    style={{
                      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                      fontSize: 'clamp(24px, 4vw, 36px)'
                    }}
                  >
                    {selectedProject.name}
                  </h3>
                  <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70">
                    {selectedProject.type}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-[#232323]/50 hover:text-[#232323] transition-colors text-2xl"
                >
                  ×
                </button>
              </div>

              <p className="text-[#232323] leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="mb-6">
                <h4 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-4">
                  ALL TECHNOLOGIES
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-[#F2F2F2] border border-[#232323]/20 px-3 py-1 font-mono text-xs text-[#232323] uppercase tracking-wider"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <button className="btn-accent bg-[#38FF62] border-none px-6 py-3 font-mono text-xs font-normal text-[#232323] uppercase tracking-wider cursor-pointer transition-all duration-200 hover:bg-[#2AE052] hover:transform hover:scale-[1.02]">
                  VIEW LIVE
                </button>
                <button className="btn-primary bg-transparent border border-[#232323] px-6 py-3 font-mono text-xs font-normal text-[#232323] uppercase tracking-wider cursor-pointer transition-all duration-200 hover:bg-[#232323]/5">
                  VIEW CODE
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;