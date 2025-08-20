import React from 'react';
import { ArrowDown, Github, Linkedin, Mail, Phone } from 'lucide-react';

const HeroSection = ({ data }) => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-8">
          {/* Main Title */}
          <div className="space-y-4">
            <h1 
              className="font-bold text-[#232323] leading-none uppercase tracking-tight"
              style={{
                fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                fontSize: 'clamp(60px, 15vw, 280px)'
              }}
            >
              {data.name}
            </h1>
            
            <div 
              className="font-normal text-[#232323] leading-tight"
              style={{
                fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                fontSize: 'clamp(32px, 6vw, 84px)'
              }}
            >
              {data.title}
            </div>
            
            <p 
              className="font-normal text-[#232323]/70 leading-relaxed max-w-2xl mx-auto"
              style={{
                fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                fontSize: 'clamp(16px, 2.5vw, 30px)'
              }}
            >
              {data.subtitle}
            </p>
          </div>

          {/* Contact Links */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a
              href={`mailto:${data.email}`}
              className="flex items-center space-x-2 text-[#232323] hover:text-[#38FF62] transition-colors duration-200"
            >
              <Mail size={20} />
              <span className="font-mono text-xs uppercase tracking-wider">Email</span>
            </a>
            
            <a
              href={`tel:${data.phone}`}
              className="flex items-center space-x-2 text-[#232323] hover:text-[#38FF62] transition-colors duration-200"
            >
              <Phone size={20} />
              <span className="font-mono text-xs uppercase tracking-wider">Call</span>
            </a>
            
            <a
              href={`https://github.com/${data.github.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-[#232323] hover:text-[#38FF62] transition-colors duration-200"
            >
              <Github size={20} />
              <span className="font-mono text-xs uppercase tracking-wider">GitHub</span>
            </a>
            
            <a
              href={`https://linkedin.com/in${data.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-[#232323] hover:text-[#38FF62] transition-colors duration-200"
            >
              <Linkedin size={20} />
              <span className="font-mono text-xs uppercase tracking-wider">LinkedIn</span>
            </a>
          </div>

          {/* CTA Button */}
          <div className="pt-8">
            <button
              onClick={scrollToAbout}
              className="btn-primary bg-transparent border border-[#232323] px-6 py-3 font-mono text-xs font-normal text-[#232323] uppercase tracking-wider cursor-pointer transition-all duration-200 min-h-[44px] inline-flex items-center justify-center hover:bg-[#232323]/5"
            >
              EXPLORE MY WORK
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="pt-16">
            <button
              onClick={scrollToAbout}
              className="animate-bounce text-[#232323]/50 hover:text-[#38FF62] transition-colors duration-200"
            >
              <ArrowDown size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;