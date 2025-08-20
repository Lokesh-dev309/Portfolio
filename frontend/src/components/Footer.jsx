import React from 'react';
import { Github, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';

const Footer = ({ personal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#232323] text-white py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo & Description */}
          <div className="space-y-6">
            <h3 className="header-logo font-mono text-xl font-normal uppercase tracking-wider">
              LOKESH.DEV
            </h3>
            <p 
              className="text-white/70 leading-relaxed"
              style={{
                fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                fontSize: 'clamp(14px, 1.8vw, 18px)',
                lineHeight: '1.33'
              }}
            >
              Full Stack Developer passionate about creating innovative web solutions and exploring cutting-edge technologies.
            </p>
            <div className="flex space-x-4">
              <a
                href={`https://github.com/${personal.github.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#38FF62] transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href={`https://linkedin.com/in${personal.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/70 hover:text-[#38FF62] transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="text-white/70 hover:text-[#38FF62] transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-sm uppercase tracking-wider text-white mb-6">
              QUICK LINKS
            </h4>
            <nav className="space-y-3">
              {[
                { label: 'About', id: 'about' },
                { label: 'Projects', id: 'projects' },
                { label: 'Contact', id: 'contact' }
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    const element = document.getElementById(link.id);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="block text-white/70 hover:text-[#38FF62] transition-colors font-mono text-xs uppercase tracking-wider"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-mono text-sm uppercase tracking-wider text-white mb-6">
              CONTACT
            </h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-[#38FF62]" />
                <a
                  href={`mailto:${personal.email}`}
                  className="text-white/70 hover:text-[#38FF62] transition-colors text-sm"
                >
                  {personal.email}
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-[#38FF62]" />
                <a
                  href={`tel:${personal.phone}`}
                  className="text-white/70 hover:text-[#38FF62] transition-colors text-sm"
                >
                  {personal.phone}
                </a>
              </div>
              <p className="text-white/70 text-sm">
                Faridabad, Haryana, India
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-8 text-white/50 text-sm">
              <p>© {currentYear} Lokesh Kumar. All rights reserved.</p>
              <p className="font-mono text-xs uppercase tracking-wider">
                Built with React & Love
              </p>
            </div>
            
            <button
              onClick={scrollToTop}
              className="btn-ghost bg-transparent border-none p-2 text-white/70 hover:text-[#38FF62] transition-colors"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;