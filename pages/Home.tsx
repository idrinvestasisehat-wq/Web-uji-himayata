import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Quote, Building2, CheckCircle2, Factory, ShieldCheck } from 'lucide-react';
import { SERVICES, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-play for testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000); // Increased duration slightly for better readability with new layout
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-emerald-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=2074&q=80" 
            alt="Sustainable Landscape" 
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback if hero image fails
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-emerald-900 opacity-80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-transparent to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center md:text-left">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 font-bold text-xs uppercase tracking-widest mb-6 backdrop-blur-sm">
            Trusted Environmental Consultancy
          </span>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold mb-6 leading-tight tracking-tight">
            Compliance. <br className="hidden md:block"/>
            Sustainability. <br className="hidden md:block"/>
            <span className="text-emerald-400">Excellence.</span>
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-200 mb-10 max-w-2xl leading-relaxed">
            PT Cipta Himayata bridges the gap between industrial growth and environmental stewardship. We deliver precise regulatory documents and strategic sustainability solutions.
          </p>
          <div className="flex flex-col md:flex-row gap-4">
            <Link 
              to="/contact" 
              className="bg-white text-emerald-900 px-10 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-all transform hover:-translate-y-1 shadow-xl text-center"
            >
              Consult With Us
            </Link>
            <Link 
              to="/solutions" 
              className="bg-transparent border border-white/30 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm text-center"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-bold text-emerald-850 mb-6">Our Services</h2>
            <div className="h-1 w-20 bg-emerald-600 mx-auto rounded-full mb-6"></div>
            <p className="text-gray-600 text-lg leading-relaxed">
              We specialize in navigating Indonesia's complex environmental regulations, ensuring your projects proceed smoothly and responsibly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div 
                key={service.id} 
                className="group bg-white p-10 rounded-xl shadow-sm hover:shadow-2xl border border-gray-100 transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02]"
              >
                <div className="mb-8">
                  <div className="inline-flex items-center justify-center p-4 rounded-lg bg-emerald-50 text-emerald-850 group-hover:bg-emerald-850 group-hover:text-white transition-colors duration-500">
                    {service.icon && <service.icon className="h-8 w-8" />}
                  </div>
                </div>

                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4 group-hover:text-emerald-800 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {service.shortDescription}
                </p>
                <Link to="/solutions" className="inline-flex items-center text-emerald-700 font-bold tracking-wide hover:text-emerald-900 transition-colors border-b-2 border-transparent hover:border-emerald-700 pb-1">
                  Learn more <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Insights & Impact Section */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-4">Customer Insights & Impact</h2>
            <div className="h-1 w-16 bg-emerald-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Metric 1 */}
            <div className="p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group text-center">
              <div className="inline-flex items-center justify-center p-4 bg-emerald-50 rounded-full mb-6 group-hover:bg-emerald-100 transition-colors">
                <Building2 className="h-8 w-8 text-emerald-600" />
              </div>
              <div className="text-4xl font-heading font-extrabold text-gray-900 mb-2">100+</div>
              <div className="text-sm font-bold uppercase tracking-wider text-emerald-700 mb-3">Projects Completed</div>
              <p className="text-slate-500 text-sm leading-relaxed">
                High-scale environmental permits for national infrastructure.
              </p>
            </div>

            {/* Metric 2 */}
            <div className="p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group text-center">
              <div className="inline-flex items-center justify-center p-4 bg-emerald-50 rounded-full mb-6 group-hover:bg-emerald-100 transition-colors">
                <CheckCircle2 className="h-8 w-8 text-emerald-600" />
              </div>
              <div className="text-4xl font-heading font-extrabold text-gray-900 mb-2">100%</div>
              <div className="text-sm font-bold uppercase tracking-wider text-emerald-700 mb-3">Approval Rate</div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Seamless compliance with KLHK (Ministry of Environment) standards.
              </p>
            </div>

            {/* Metric 3 */}
            <div className="p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group text-center">
              <div className="inline-flex items-center justify-center p-4 bg-emerald-50 rounded-full mb-6 group-hover:bg-emerald-100 transition-colors">
                <Factory className="h-8 w-8 text-emerald-600" />
              </div>
              <div className="text-4xl font-heading font-extrabold text-gray-900 mb-2">6+</div>
              <div className="text-sm font-bold uppercase tracking-wider text-emerald-700 mb-3">Major Industries</div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Trusted by Mining, Construction, Energy, and Manufacturing sectors.
              </p>
            </div>

            {/* Metric 4 */}
            <div className="p-8 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group text-center">
              <div className="inline-flex items-center justify-center p-4 bg-emerald-50 rounded-full mb-6 group-hover:bg-emerald-100 transition-colors">
                <ShieldCheck className="h-8 w-8 text-emerald-600" />
              </div>
              <div className="text-4xl font-heading font-extrabold text-gray-900 mb-2">Zero</div>
              <div className="text-sm font-bold uppercase tracking-wider text-emerald-700 mb-3">Compliance Violations</div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Ensuring long-term sustainability for our partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Slider */}
      <section className="py-24 bg-emerald-900 relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
             <img 
               src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1932&q=80" 
               alt="Business background" 
               className="w-full h-full object-cover opacity-10" 
             />
             <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 via-emerald-900/95 to-emerald-800/90 mix-blend-multiply"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Side: Feature Image */}
            <div className="relative hidden lg:block h-[500px] rounded-2xl overflow-hidden shadow-2xl group border border-emerald-800/30">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
                  alt="Partnership and collaboration"
                  className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                   <p className="font-heading font-bold text-2xl mb-2">Building Trust</p>
                   <p className="text-emerald-100 text-sm font-light leading-relaxed">
                     Collaborating closely with our partners to build a sustainable future for generations to come.
                   </p>
                </div>
            </div>

            {/* Right Side: Testimonial Content */}
            <div className="flex flex-col justify-center">
              <div className="mb-8">
                <h2 className="text-4xl font-heading font-bold text-white mb-6">What Our Partners Say</h2>
                <div className="h-1 w-20 bg-emerald-400 rounded-full mb-6"></div>
                <p className="text-emerald-100 text-lg leading-relaxed max-w-lg">
                  Our reputation is built on trust, technical precision, and the continued success of our clients' projects.
                </p>
              </div>
              
              <div className="relative bg-white/10 backdrop-blur-md border border-emerald-400/20 p-8 md:p-10 rounded-2xl shadow-xl">
                 <Quote className="h-10 w-10 text-emerald-400 mb-6 opacity-80" />
                 
                 <div className="min-h-[200px] flex flex-col justify-between animate-fadeIn">
                    <p className="text-xl text-emerald-50 italic leading-relaxed mb-8">
                      "{TESTIMONIALS[currentTestimonial].text}"
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-lg border-2 border-emerald-400/50 shadow-lg">
                          {TESTIMONIALS[currentTestimonial].author.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-white font-bold text-lg leading-none mb-1">{TESTIMONIALS[currentTestimonial].author}</h4>
                          <p className="text-emerald-300 text-sm font-medium leading-none mb-1">{TESTIMONIALS[currentTestimonial].role}</p>
                          <p className="text-emerald-400/70 text-xs uppercase tracking-wider font-bold">{TESTIMONIALS[currentTestimonial].company}</p>
                        </div>
                      </div>
                    </div>
                 </div>

                 {/* Controls */}
                 <div className="flex gap-3 absolute top-8 right-8">
                    <button 
                      onClick={prevTestimonial}
                      className="p-2 rounded-full border border-emerald-400/30 hover:bg-emerald-500/30 text-emerald-100 hover:text-white transition-all backdrop-blur-sm"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button 
                      onClick={nextTestimonial}
                      className="p-2 rounded-full border border-emerald-400/30 hover:bg-emerald-500/30 text-emerald-100 hover:text-white transition-all backdrop-blur-sm"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
              </div>

              {/* Mobile Only: Dots for navigation */}
              <div className="flex gap-2 justify-center mt-6 lg:hidden">
                 {TESTIMONIALS.map((_, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setCurrentTestimonial(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentTestimonial ? 'w-6 bg-emerald-400' : 'w-2 bg-emerald-700/50'
                      }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    />
                  ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-emerald-850 mb-6">Ready to Ensure Compliance?</h2>
          <p className="text-gray-600 mb-10 text-lg">
            Let our experts handle the regulatory complexities so you can focus on your project's success.
          </p>
          <Link to="/contact" className="inline-block bg-emerald-850 text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-emerald-900 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;