import React, { useState } from 'react';
import { AboutTab, TeamMember } from '../types';
import { TEAM_MEMBERS, CERTIFICATES } from '../constants';
import { Award, Target, Eye, Users } from 'lucide-react';

const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AboutTab>(AboutTab.COMPANY);

  const tabs = Object.values(AboutTab);

  return (
    <div className="min-h-screen bg-white">
      {/* About Hero with Background Image */}
      <div className="relative py-24 bg-emerald-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Team collaboration" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/80 to-emerald-900/90"></div>
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 tracking-tight">About Us</h1>
          <div className="h-1 w-24 bg-emerald-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-emerald-50 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            A dedicated partner in ensuring environmental sustainability and regulatory compliance for businesses across Indonesia.
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-50 sticky top-20 z-40 shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto space-x-2 py-4 no-scrollbar justify-start md:justify-center">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-emerald-700 text-white shadow-lg transform -translate-y-0.5'
                    : 'bg-white text-gray-600 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Company Tab */}
        {activeTab === AboutTab.COMPANY && (
          <div className="space-y-12 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">Who We Are</h2>
                <p className="text-gray-600 leading-relaxed mb-4 text-lg">
                  PT Cipta Himayata is a premier environmental consulting firm established in 2013. We specialize in providing comprehensive environmental documents and licensing services to various industrial sectors including mining, infrastructure, and property development.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Our commitment goes beyond simple compliance; we aim to foster a symbiotic relationship between industrial growth and environmental preservation.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Modern sustainable office" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <div className="bg-emerald-50 p-8 rounded-xl border border-emerald-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <Eye className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  To be the most trusted and integrated environmental consultant in Indonesia, setting the standard for sustainable industrial practices.
                </p>
              </div>
              <div className="bg-emerald-50 p-8 rounded-xl border border-emerald-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                   <div className="bg-emerald-100 p-3 rounded-lg">
                    <Target className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Our Mission</h3>
                </div>
                <ul className="list-disc list-inside text-gray-700 space-y-3 leading-relaxed">
                  <li>Provide accurate, scientific, and accountable environmental analysis.</li>
                  <li>Assist clients in achieving full regulatory compliance.</li>
                  <li>Promote sustainable development goals through practical solutions.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Leadership Tab */}
        {activeTab === AboutTab.LEADERSHIP && (
          <div className="animate-fadeIn">
             <div className="text-center mb-12">
              <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Meet Our Experts</h2>
              <p className="text-gray-600 text-lg">Driven by passion, guided by science.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {TEAM_MEMBERS.map((member, index) => (
                <div key={index} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="h-72 overflow-hidden relative">
                    <div className="absolute inset-0 bg-emerald-900/0 group-hover:bg-emerald-900/10 transition-colors z-10"></div>
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-emerald-600 font-bold text-sm uppercase tracking-wider mb-4">{member.role}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates Tab */}
        {activeTab === AboutTab.CERTIFICATES && (
          <div className="animate-fadeIn">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-8">Accreditations & Licenses</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CERTIFICATES.map((cert, index) => (
                <div key={index} className="flex items-start p-8 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all duration-300">
                  <div className="bg-emerald-50 p-4 rounded-full mr-6 shrink-0">
                    <Award className="h-8 w-8 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{cert.title}</h3>
                    <p className="text-gray-500 font-medium mt-1">{cert.issuer}</p>
                    <span className="inline-block mt-4 px-4 py-1.5 bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider rounded-full">
                      Issued: {cert.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sustainability Tab */}
        {activeTab === AboutTab.SUSTAINABILITY && (
          <div className="animate-fadeIn">
            <div className="bg-emerald-900 rounded-3xl p-8 md:p-16 text-white relative overflow-hidden shadow-2xl">
              {/* Decorative circle */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-800 rounded-full opacity-50 blur-3xl"></div>
              
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Annual Sustainability Report</h2>
                  <div className="h-1 w-20 bg-emerald-400 mb-8 rounded-full"></div>
                  <p className="text-emerald-50 mb-8 text-lg leading-relaxed">
                    We practice what we preach. Every year, PT Cipta Himayata publishes a comprehensive report detailing our own carbon footprint, community engagement initiatives, and internal green policies.
                  </p>
                  <button className="bg-white text-emerald-900 px-8 py-4 rounded-lg font-bold hover:bg-emerald-50 transition-colors shadow-lg flex items-center gap-2">
                    <FileTextIcon /> Download 2023 Report (PDF)
                  </button>
                </div>
                <div className="flex justify-center">
                   <div className="bg-white/10 p-12 rounded-full border border-white/20 backdrop-blur-sm">
                      <Users className="h-32 w-32 text-emerald-300" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// Simple helper for the button icon inside the component
const FileTextIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <line x1="10" y1="9" x2="8" y2="9"/>
  </svg>
);

export default About;