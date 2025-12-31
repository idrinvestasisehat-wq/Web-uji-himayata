import React from 'react';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Solutions: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section with Background */}
      <div className="relative py-24 bg-emerald-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Forest and nature" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-emerald-800/80"></div>
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 tracking-tight">Our Services</h1>
          <div className="h-1 w-24 bg-emerald-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl md:text-2xl font-light text-emerald-50 max-w-3xl mx-auto">
            Comprehensive environmental consultancy services tailored to meet Indonesian regulatory standards.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Intro Text */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Core Competencies</h2>
          <p className="text-gray-600">
            We guide you through the complex landscape of environmental compliance, ensuring your project meets all legal requirements while maintaining ecological balance.
          </p>
        </div>

        {/* Services Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-2xl border border-gray-100 hover:border-emerald-300 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Decorative background element on hover */}
              <div className="absolute top-0 right-0 -mt-8 -mr-8 w-24 h-24 bg-emerald-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="mb-6 relative z-10">
                <div className="inline-flex items-center justify-center p-4 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                  {service.icon && <service.icon className="h-10 w-10" />}
                </div>
              </div>
              
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                {service.fullDescription}
              </p>
              
              <div className="pt-6 border-t border-gray-100 mt-auto">
                <Link to="/contact" className="inline-flex items-center font-bold text-emerald-600 hover:text-emerald-800 transition-colors gap-2 group-hover:gap-3">
                  Consult Now <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom CTA */}
      <div className="bg-emerald-900 py-16 text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-3xl font-bold mb-6">Unsure which document you need?</h2>
          <p className="mb-8 text-emerald-100 text-lg">
            Regulations depend on land size, building area, and business type. Our consultants can help identify exactly what you need.
          </p>
          <Link to="/contact" className="inline-block bg-white text-emerald-800 font-bold py-4 px-10 rounded-full hover:bg-emerald-50 transition-colors shadow-lg transform hover:scale-105 duration-200">
            Get a Free Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Solutions;