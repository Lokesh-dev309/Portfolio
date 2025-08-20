import React, { useState, useEffect } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import GridBackground from './GridBackground';
import portfolioData from '../mock';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#232323] relative">
      <GridBackground />
      <Header activeSection={activeSection} />
      
      <main>
        <section id="home">
          <HeroSection data={portfolioData.personal} />
        </section>
        
        <section id="about">
          <AboutSection 
            personal={portfolioData.personal}
            skills={portfolioData.skills}
            education={portfolioData.education}
            experience={portfolioData.experience}
            certifications={portfolioData.certifications}
            achievements={portfolioData.achievements}
            interests={portfolioData.interests}
          />
        </section>
        
        <section id="projects">
          <ProjectsSection projects={portfolioData.projects} />
        </section>
        
        <section id="contact">
          <ContactSection personal={portfolioData.personal} />
        </section>
      </main>
      
      <Footer personal={portfolioData.personal} />
    </div>
  );
};

export default Portfolio;