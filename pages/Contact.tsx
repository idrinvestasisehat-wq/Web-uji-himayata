import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Contact Hero with Split Layout */}
      <section className="relative py-20 bg-emerald-900 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-800/20 transform skew-x-12 translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            
            {/* Text Content */}
            <div className="text-center lg:text-left lg:w-3/5">
              <span className="inline-block py-1 px-3 rounded-full bg-emerald-800 border border-emerald-600 text-emerald-300 font-bold text-xs uppercase tracking-widest mb-6">
                Get in Touch
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                Let's Discuss Your <br />
                <span className="text-emerald-400">Environmental Needs</span>
              </h1>
              <div className="h-1 w-24 bg-emerald-500 mx-auto lg:mx-0 mb-8 rounded-full"></div>
              <p className="text-xl font-light text-emerald-100 leading-relaxed mb-8">
                Our team of certified consultants is ready to assist you with Amdal, UKL-UPL, and sustainability reporting.
              </p>
            </div>

            {/* Hero Image */}
            <div className="lg:w-2/5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-emerald-800/50 transform lg:rotate-2 hover:rotate-0 transition-all duration-500 group">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Corporate Environmental Consultant" 
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-transparent to-transparent opacity-60"></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border-l-4 border-emerald-500 hidden sm:block">
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-100 p-2 rounded-full">
                         <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Response Time</p>
                        <p className="text-emerald-900 font-bold text-sm">Under 24 Hours</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Decorative Dots */}
                <div className="absolute -top-6 -right-6 w-24 h-24 text-emerald-700/30 -z-10">
                   <svg width="100%" height="100%" fill="currentColor" viewBox="0 0 100 100">
                      <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                         <circle cx="2" cy="2" r="2" />
                      </pattern>
                      <rect width="100" height="100" fill="url(#dots)" />
                   </svg>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info & Form */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="bg-emerald-100 p-3 rounded-lg shrink-0">
                  <Phone className="h-6 w-6 text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Phone</h3>
                  <p className="text-gray-600 mt-1">+62 21 555 0123</p>
                  <p className="text-gray-500 text-sm mt-1">Mon-Fri, 9am - 5pm</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                <div className="bg-emerald-100 p-3 rounded-lg shrink-0">
                  <Mail className="h-6 w-6 text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Email</h3>
                  <p className="text-gray-600 mt-1">info@ciptahimayata.co.id</p>
                  <p className="text-gray-600 mt-1">support@ciptahimayata.co.id</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors md:col-span-2">
                <div className="bg-emerald-100 p-3 rounded-lg shrink-0">
                  <MapPin className="h-6 w-6 text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">Head Office</h3>
                  <p className="text-gray-600 mt-1 leading-relaxed">
                    Jl. Sadar III No.B12, Ciganjur, Jakarta Selatan, Indonesia 12630
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              
              {submitted ? (
                <div className="bg-emerald-50 text-emerald-800 p-8 rounded-xl text-center border border-emerald-100">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Thank You!</h3>
                  <p className="mb-6">Your message has been sent successfully. We will get back to you shortly.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-bold text-emerald-700 hover:text-emerald-900 underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-gray-50 focus:bg-white"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-gray-50 focus:bg-white"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-bold text-gray-700 mb-2">Service Interest</label>
                    <select
                      name="subject"
                      id="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-gray-50 focus:bg-white"
                    >
                      <option value="">Select a service...</option>
                      <option value="Amdal">Amdal / DELH</option>
                      <option value="RKL-RPL">RKL-RPL</option>
                      <option value="UKL-UPL">UKL-UPL</option>
                      <option value="Other">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-gray-50 focus:bg-white"
                      placeholder="Tell us about your project needs..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-4 px-6 rounded-lg transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transform hover:-translate-y-0.5"
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        Send Message <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Map */}
          <div className="h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-gray-100 relative">
            {/* Google Maps Embed using query for the new address */}
            <iframe 
              src="https://maps.google.com/maps?q=Jl.%20Sadar%20III%20No.B12%2C%20Ciganjur%2C%20Jakarta%20Selatan&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Office Location"
            ></iframe>
            
            {/* Map Overlay Card */}
            <div className="absolute bottom-6 left-6 bg-white p-4 rounded-lg shadow-lg max-w-xs hidden md:block">
               <p className="font-bold text-gray-900 text-sm">Visit Us</p>
               <p className="text-gray-600 text-xs mt-1">We are located in Ciganjur, Jakarta Selatan.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;