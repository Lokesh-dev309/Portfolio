import React from 'react';
import { User, GraduationCap, Award, Target, BookOpen } from 'lucide-react';

const AboutSection = ({ personal, skills, education, experience, certifications, achievements, interests }) => {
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
            ABOUT ME
          </h2>
          <div 
            className="font-mono text-[#232323] uppercase tracking-wider"
            style={{ fontSize: 'clamp(10px, 1.5vw, 18px)' }}
          >
            WHO I AM
          </div>
        </div>

        {/* Bio */}
        <div className="mb-16">
          <div className="bg-white border border-[#232323]/10 p-8 md:p-12">
            <div className="flex items-start space-x-4 mb-6">
              <User className="text-[#38FF62] mt-1" size={24} />
              <div>
                <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-4">
                  INTRODUCTION
                </h3>
                <p 
                  className="text-[#232323] leading-relaxed"
                  style={{
                    fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                    fontSize: 'clamp(14px, 1.8vw, 18px)',
                    lineHeight: '1.33'
                  }}
                >
                  {personal.bio}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-16">
          <div className="bg-white border border-[#232323]/10 p-8 md:p-12">
            <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-8 flex items-center">
              <Target className="text-[#38FF62] mr-3" size={20} />
              TECHNICAL SKILLS
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#232323] mb-4">
                  FRONTEND
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.frontend.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-[#F2F2F2] border border-[#232323]/20 px-3 py-1 font-mono text-xs text-[#232323] uppercase tracking-wider"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#232323] mb-4">
                  BACKEND
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.backend.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-[#F2F2F2] border border-[#232323]/20 px-3 py-1 font-mono text-xs text-[#232323] uppercase tracking-wider"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#232323] mb-4">
                  DATABASE & TOOLS
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[...skills.database, ...skills.tools].map((skill, index) => (
                    <span
                      key={index}
                      className="bg-[#F2F2F2] border border-[#232323]/20 px-3 py-1 font-mono text-xs text-[#232323] uppercase tracking-wider"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mb-16">
          <div className="bg-white border border-[#232323]/10 p-8 md:p-12">
            <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-8 flex items-center">
              <GraduationCap className="text-[#38FF62] mr-3" size={20} />
              EDUCATION
            </h3>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-[#38FF62] pl-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h4 
                      className="font-normal text-[#232323]"
                      style={{
                        fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                        fontSize: 'clamp(16px, 2.5vw, 30px)'
                      }}
                    >
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs uppercase tracking-wider text-[#232323]/70">
                      {edu.year} {edu.status && `(${edu.status})`}
                    </span>
                  </div>
                  <p className="text-[#232323]/70 mb-1">{edu.institution}</p>
                  {edu.university && <p className="text-[#232323]/70 mb-2">{edu.university}</p>}
                  <p className="font-mono text-xs uppercase tracking-wider text-[#38FF62]">
                    {edu.cgpa ? `CGPA: ${edu.cgpa}` : `${edu.percentage}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience & Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Experience */}
          <div className="bg-white border border-[#232323]/10 p-8">
            <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-6 flex items-center">
              <Award className="text-[#38FF62] mr-3" size={20} />
              EXPERIENCE
            </h3>
            
            {experience.map((exp, index) => (
              <div key={index} className="border-l-2 border-[#38FF62] pl-6">
                <h4 
                  className="font-normal text-[#232323] mb-2"
                  style={{
                    fontFamily: 'ui-sans-serif, system-ui, sans-serif',
                    fontSize: 'clamp(16px, 2.5vw, 24px)'
                  }}
                >
                  {exp.role}
                </h4>
                <p className="text-[#232323]/70 mb-2">{exp.company}</p>
                <p className="font-mono text-xs uppercase tracking-wider text-[#38FF62] mb-3">
                  {exp.type} | {exp.year}
                </p>
                <p className="text-sm text-[#232323]/70">{exp.description}</p>
              </div>
            ))}
          </div>

          {/* Interests */}
          <div className="bg-white border border-[#232323]/10 p-8">
            <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-6 flex items-center">
              <BookOpen className="text-[#38FF62] mr-3" size={20} />
              INTERESTS
            </h3>
            
            <div className="flex flex-wrap gap-3">
              {interests.map((interest, index) => (
                <span
                  key={index}
                  className="bg-[#F2F2F2] border border-[#232323]/20 px-4 py-2 font-mono text-xs text-[#232323] uppercase tracking-wider"
                >
                  {interest}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#232323] mb-4">
                ACHIEVEMENTS
              </h4>
              <ul className="space-y-2">
                {achievements.map((achievement, index) => (
                  <li key={index} className="text-sm text-[#232323]/70 flex items-start">
                    <span className="text-[#38FF62] mr-2">•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;