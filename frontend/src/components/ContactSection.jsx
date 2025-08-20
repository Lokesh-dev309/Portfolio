import React, { useState } from 'react';
import { Mail, Phone, Github, Linkedin, Send, MapPin } from 'lucide-react';

const ContactSection = ({ personal }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, we'll just log the form data (mock functionality)
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section className="py-20 px-6">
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
            CONTACT
          </h2>
          <div 
            className="font-mono text-[#232323] uppercase tracking-wider"
            style={{ fontSize: 'clamp(10px, 1.5vw, 18px)' }}
          >
            GET IN TOUCH
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white border border-[#232323]/10 p-8">
              <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-6">
                CONTACT INFORMATION
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Mail className="text-[#38FF62] mt-1" size={20} />
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#232323] mb-2">
                      EMAIL
                    </h4>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-[#232323]/70 hover:text-[#38FF62] transition-colors"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <Phone className="text-[#38FF62] mt-1" size={20} />
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#232323] mb-2">
                      PHONE
                    </h4>
                    <a
                      href={`tel:${personal.phone}`}
                      className="text-[#232323]/70 hover:text-[#38FF62] transition-colors"
                    >
                      {personal.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <MapPin className="text-[#38FF62] mt-1" size={20} />
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#232323] mb-2">
                      LOCATION
                    </h4>
                    <p className="text-[#232323]/70">
                      Faridabad, Haryana, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white border border-[#232323]/10 p-8">
              <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-6">
                SOCIAL MEDIA
              </h3>
              
              <div className="space-y-4">
                <a
                  href={`https://github.com/${personal.github.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 text-[#232323]/70 hover:text-[#38FF62] transition-colors group"
                >
                  <Github size={20} />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    GitHub {personal.github}
                  </span>
                </a>

                <a
                  href={`https://linkedin.com/in${personal.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 text-[#232323]/70 hover:text-[#38FF62] transition-colors group"
                >
                  <Linkedin size={20} />
                  <span className="font-mono text-xs uppercase tracking-wider">
                    LinkedIn
                  </span>
                </a>
              </div>
            </div>

            {/* Availability */}
            <div className="bg-[#38FF62] p-8">
              <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-4">
                AVAILABILITY
              </h3>
              <p 
                className="text-[#232323] leading-relaxed"
                style={{
                  fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                  fontSize: 'clamp(14px, 1.8vw, 18px)',
                  lineHeight: '1.33'
                }}
              >
                Currently seeking internship and full-time opportunities in software development. Available for freelance projects and collaborations.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white border border-[#232323]/10 p-8">
            <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-6">
              SEND A MESSAGE
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-[#232323] block mb-2">
                  NAME *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#F2F2F2] border border-[#232323]/20 p-3 text-[#232323] focus:outline-none focus:border-[#38FF62] transition-colors"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-[#232323] block mb-2">
                  EMAIL *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#F2F2F2] border border-[#232323]/20 p-3 text-[#232323] focus:outline-none focus:border-[#38FF62] transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-[#232323] block mb-2">
                  SUBJECT *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#F2F2F2] border border-[#232323]/20 p-3 text-[#232323] focus:outline-none focus:border-[#38FF62] transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-[#232323] block mb-2">
                  MESSAGE *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full bg-[#F2F2F2] border border-[#232323]/20 p-3 text-[#232323] focus:outline-none focus:border-[#38FF62] transition-colors resize-none"
                  placeholder="Tell me about your project or inquiry..."
                />
              </div>

              <button
                type="submit"
                className="btn-accent bg-[#38FF62] border-none px-6 py-3 font-mono text-xs font-normal text-[#232323] uppercase tracking-wider cursor-pointer transition-all duration-200 min-h-[44px] inline-flex items-center justify-center hover:bg-[#2AE052] hover:transform hover:scale-[1.02] space-x-2"
              >
                <Send size={16} />
                <span>SEND MESSAGE</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;