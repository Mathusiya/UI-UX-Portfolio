import React from 'react';
import { Mail, Phone, Linkedin, Dribbble, MapPin, Calendar } from 'lucide-react';

export function Resume() {
  return (
    <div id="resume-content" className="bg-white w-[210mm] min-h-[297mm] mx-auto" style={{ fontFamily: 'Inter, sans-serif', boxShadow: 'none' }}>
      {/* Header */}
      <div style={{ 
        background: 'linear-gradient(to right, #6C21DC, #8B4FE6)', 
        color: '#ffffff',
        padding: '48px'
      }}>
        <h1 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '8px' }}>Mathusiya Yoharajah</h1>
        <p style={{ fontSize: '20px', marginBottom: '24px', opacity: 0.9 }}>Senior Graphic Designer</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Mail size={14} />
            <span>hello.mathusiya.design@gmail.com</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Phone size={14} />
            <span>+94 77 123 4567</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Linkedin size={14} />
            <span>linkedin.com/in/mathusiya-yoharajah</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Dribbble size={14} />
            <span>dribbble.com/mathusiya</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '48px' }}>
        {/* Professional Summary */}
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 700, 
            color: '#6C21DC', 
            marginBottom: '16px', 
            paddingBottom: '8px', 
            borderBottom: '2px solid #6C21DC' 
          }}>Professional Summary</h2>
          <p style={{ color: '#374151', lineHeight: '1.6' }}>
            Creative and detail-oriented UI/UX & Visual Designer with 1¾ years of experience in designing comprehensive 
            digital ecosystems. Specializing in web and mobile interfaces, brand identity, and marketing collateral. 
            Proven track record of delivering 300+ blog covers, 100+ webinar graphics, and complete design systems for 
            enterprise applications. Currently pursuing BSc in Software Engineering at Cardiff Metropolitan University, UK, 
            combining design expertise with technical knowledge.
          </p>
        </section>

        {/* Education */}
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 700, 
            color: '#6C21DC', 
            marginBottom: '16px', 
            paddingBottom: '8px', 
            borderBottom: '2px solid #6C21DC' 
          }}>Education</h2>
          
          <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 600 }}>BSc (Hons) Software Engineering</h3>
                <p style={{ color: '#6B7280' }}>Cardiff Metropolitan University, United Kingdom</p>
              </div>
              <div style={{ textAlign: 'right', color: '#6B7280' }}>
                <p style={{ fontWeight: 500 }}>Present</p>
              </div>
            </div>
            <p style={{ color: '#374151', fontSize: '14px' }}>
              Bridging design and development with comprehensive software engineering education
            </p>
          </div>
        </section>

        {/* Professional Experience */}
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 700, 
            color: '#6C21DC', 
            marginBottom: '16px', 
            paddingBottom: '8px', 
            borderBottom: '2px solid #6C21DC' 
          }}>Professional Experience</h2>
          
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 600 }}>Senior Graphic Designer</h3>
                <p style={{ color: '#6B7280' }}>MindMap AI</p>
              </div>
              <div style={{ textAlign: 'right', color: '#6B7280' }}>
                <p style={{ fontWeight: 500 }}>1¾ years</p>
              </div>
            </div>
            <ul style={{ listStyleType: 'disc', marginLeft: '24px', color: '#374151', lineHeight: '1.8' }}>
              <li>Designed and maintained comprehensive design system spanning web, mobile, Chrome extension, and marketing assets</li>
              <li>Created 300+ blog covers, 100+ webinar covers, and 50+ YouTube thumbnails with consistent brand identity</li>
              <li>Developed app UI/UX for mobile applications and Chrome extension with user-centric design approach</li>
              <li>Produced email templates, marketing collateral, and feature graphics for multi-channel campaigns</li>
              <li>Designed 20+ app icons and collaborated with development team for seamless implementation</li>
              <li>Created motion graphics and animations for product demonstrations and marketing materials</li>
            </ul>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 600 }}>UI/UX Designer</h3>
                <p style={{ color: '#6B7280' }}>3AxisLabs</p>
              </div>
            </div>
            <ul style={{ listStyleType: 'disc', marginLeft: '24px', color: '#374151', lineHeight: '1.8' }}>
              <li>Led complete website redesign with modern layout and improved information hierarchy</li>
              <li>Refreshed brand identity and created cohesive visual language across all touchpoints</li>
              <li>Collaborated with stakeholders to align design solutions with business objectives</li>
            </ul>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '8px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 600 }}>Visual Designer</h3>
                <p style={{ color: '#6B7280' }}>Multiple Projects</p>
              </div>
            </div>
            <ul style={{ listStyleType: 'disc', marginLeft: '24px', color: '#374151', lineHeight: '1.8' }}>
              <li>Designed app and web UI for InternHub, BusSeat, and BusSwift applications</li>
              <li>Created comprehensive marketing visuals and brand materials for various clients</li>
              <li>Developed business portfolios and stall UI designs for Yathu Finland and Latchmy Stall</li>
            </ul>
          </div>
        </section>

        {/* Skills */}
        <section style={{ marginBottom: '40px' }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 700, 
            color: '#6C21DC', 
            marginBottom: '16px', 
            paddingBottom: '8px', 
            borderBottom: '2px solid #6C21DC' 
          }}>Skills & Expertise</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div>
              <h3 style={{ fontWeight: 600, color: '#1F2937', marginBottom: '12px' }}>Design Tools</h3>
              <ul style={{ color: '#374151', lineHeight: '1.6' }}>
                <li>• Figma (Advanced)</li>
                <li>• Adobe Creative Suite</li>
                <li>• Sketch</li>
                <li>• Prototyping & Motion Design</li>
              </ul>
            </div>
            
            <div>
              <h3 style={{ fontWeight: 600, color: '#1F2937', marginBottom: '12px' }}>Design Specialties</h3>
              <ul style={{ color: '#374151', lineHeight: '1.6' }}>
                <li>• UI/UX Design</li>
                <li>• Web & Mobile Design</li>
                <li>• Design Systems</li>
                <li>• Brand Identity</li>
              </ul>
            </div>
            
            <div>
              <h3 style={{ fontWeight: 600, color: '#1F2937', marginBottom: '12px' }}>Marketing Design</h3>
              <ul style={{ color: '#374151', lineHeight: '1.6' }}>
                <li>• Email Templates</li>
                <li>• Marketing Collateral</li>
                <li>• Social Media Graphics</li>
                <li>• Feature Graphics & Icons</li>
              </ul>
            </div>
            
            <div>
              <h3 style={{ fontWeight: 600, color: '#1F2937', marginBottom: '12px' }}>Additional Skills</h3>
              <ul style={{ color: '#374151', lineHeight: '1.6' }}>
                <li>• Motion Graphics</li>
                <li>• User Research</li>
                <li>• Responsive Design</li>
                <li>• Cross-platform Design</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Key Achievements */}
        <section style={{ marginBottom: '24px' }}>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 700, 
            color: '#6C21DC', 
            marginBottom: '16px', 
            paddingBottom: '8px', 
            borderBottom: '2px solid #6C21DC' 
          }}>Key Achievements</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ backgroundColor: '#F9FAFB', padding: '16px', borderRadius: '8px' }}>
              <p style={{ fontSize: '30px', fontWeight: 700, color: '#6C21DC' }}>300+</p>
              <p style={{ color: '#374151' }}>Blog Covers Designed</p>
            </div>
            <div style={{ backgroundColor: '#F9FAFB', padding: '16px', borderRadius: '8px' }}>
              <p style={{ fontSize: '30px', fontWeight: 700, color: '#6C21DC' }}>100+</p>
              <p style={{ color: '#374151' }}>Webinar Graphics</p>
            </div>
            <div style={{ backgroundColor: '#F9FAFB', padding: '16px', borderRadius: '8px' }}>
              <p style={{ fontSize: '30px', fontWeight: 700, color: '#6C21DC' }}>50+</p>
              <p style={{ color: '#374151' }}>YouTube Thumbnails</p>
            </div>
            <div style={{ backgroundColor: '#F9FAFB', padding: '16px', borderRadius: '8px' }}>
              <p style={{ fontSize: '30px', fontWeight: 700, color: '#6C21DC' }}>20+</p>
              <p style={{ color: '#374151' }}>App Icons Created</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}