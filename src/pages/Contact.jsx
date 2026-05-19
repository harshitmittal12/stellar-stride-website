import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [focusedField, setFocusedField] = useState(null);

  const infoCards = [
    { icon: Phone, title: "Give us a call", value: "+1 (555) 123-4567", desc: "Mon-Fri 9am-6pm EST" },
    { icon: Mail, title: "Send an email", value: "hello@stellarstride.com", desc: "We'll respond within 24 hours" },
    { icon: MapPin, title: "Visit our office", value: "100 Innovation Way", desc: "New York, NY 10012" }
  ];

  // Helper function to render inputs to prevent React from unmounting them on state change
  const renderInputField = (label, type, field) => {
    const isFloating = focusedField === field || formState[field].length > 0;
    const isFocused = focusedField === field;
    const defaultLabelPosition = type === 'textarea' ? 'top-5' : 'top-1/2 -translate-y-1/2';
    
    return (
      <div className="relative group w-full" key={field}>
        <div className={`relative overflow-hidden rounded-2xl transition-all duration-300 border-2 ${isFocused ? 'border-transparent bg-white shadow-[0_8px_30px_rgba(17,75,121,0.08)]' : 'border-gray-100 bg-gray-50 hover:bg-gray-100/50'}`}>
          
          {/* Floating Label */}
          <label className={`absolute left-5 transition-all duration-300 pointer-events-none z-20 ${isFloating ? 'top-3 text-[0.65rem] md:text-xs text-primary font-bold uppercase tracking-widest' : `${defaultLabelPosition} text-gray-400 text-base group-hover:text-gray-500`}`}>
            {label}
          </label>
          
          {/* Input/Textarea */}
          {type === 'textarea' ? (
            <textarea 
              rows="5"
              className={`w-full bg-transparent px-5 pt-9 pb-3 focus:outline-none text-gray-900 font-medium z-10 relative resize-none transition-colors`}
              value={formState[field]}
              onChange={(e) => setFormState({...formState, [field]: e.target.value})}
              onFocus={() => setFocusedField(field)}
              onBlur={() => setFocusedField(null)}
            ></textarea>
          ) : (
            <input 
              type={type} 
              className={`w-full bg-transparent px-5 pt-8 pb-3 focus:outline-none text-gray-900 font-medium z-10 relative transition-colors`}
              value={formState[field]}
              onChange={(e) => setFormState({...formState, [field]: e.target.value})}
              onFocus={() => setFocusedField(field)}
              onBlur={() => setFocusedField(null)}
            />
          )}
          
          {/* Animated bottom border expanding from CENTER to LEFT/RIGHT */}
          <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-20 ${isFocused ? 'w-full' : 'w-0'}`}></div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white min-h-screen flex flex-col w-full overflow-hidden font-sans">
      
      {/* 1. Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-[#0a2f4c]">
        {/* Subtle decorative background */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] bg-accent/20 rounded-full blur-[150px] pointer-events-none animate-pulse"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 fade-in opacity-0 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-accent font-semibold uppercase tracking-widest text-xs md:text-sm">Reach Out To Us</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tight fade-in opacity-0 delay-1 drop-shadow-lg">
            Let's Start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-300">Project</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed fade-in opacity-0 delay-2 drop-shadow-md">
            Have a question or a brilliant idea? We'd love to hear from you. Reach out and let's build the future together.
          </p>
        </div>
      </section>

      {/* 2. Main Content Container (Info + Form) */}
      <section className="py-24 bg-gray-50 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Left Column: Contact Details */}
            <div className="w-full lg:w-5/12 flex flex-col justify-center">
              <span className="text-accent font-semibold uppercase tracking-widest text-sm mb-3 block">Get in Touch</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-8 leading-tight">Ready to elevate your digital presence?</h2>
              <p className="text-gray-500 mb-12 text-lg leading-relaxed">
                Our team of experts is ready to help you navigate your next big tech challenge. Fill out the form or reach out directly via phone or email.
              </p>

              <div className="relative mt-8">
                {/* Gradient Line connecting the timeline nodes */}
                <div className="absolute left-[27px] top-8 bottom-8 w-[2px] bg-gradient-to-b from-primary via-accent to-transparent opacity-30"></div>
                
                <div className="space-y-8">
                  {infoCards.map((card, i) => (
                    <div key={i} className="relative flex items-start group cursor-pointer">
                      
                      {/* Timeline Node */}
                      <div className="relative z-10 flex flex-col items-center mr-6 shrink-0 mt-2">
                        <div className="w-14 h-14 bg-white rounded-2xl border border-gray-100 flex items-center justify-center shadow-sm group-hover:border-accent group-hover:bg-primary transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                          <card.icon className="text-primary group-hover:text-white transition-colors duration-500 group-hover:-rotate-12" size={24} />
                        </div>
                      </div>
                      
                      {/* Content Card */}
                      <div className="flex-1 bg-white p-6 md:p-8 rounded-[1.5rem] shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 group-hover:shadow-[0_15px_40px_rgb(0,0,0,0.08)] group-hover:-translate-y-1 group-hover:border-primary/20 transition-all duration-300 relative overflow-hidden">
                        {/* Decorative hover reveal */}
                        <div className="absolute right-0 top-0 w-24 h-24 bg-primary/5 rounded-bl-full transform translate-x-12 -translate-y-12 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500 pointer-events-none"></div>
                        
                        <h4 className="text-gray-900 font-display font-bold text-xl mb-2 group-hover:text-primary transition-colors">{card.title}</h4>
                        <p className="text-gray-700 font-medium mb-1 text-lg">{card.value}</p>
                        <p className="text-gray-400 text-sm">{card.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="w-full lg:w-7/12 relative">
              {/* Massive ambient glow behind the form card */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-gradient-to-br from-primary/10 via-transparent to-accent/10 rounded-full blur-[80px] pointer-events-none"></div>

              <div className="bg-white/80 backdrop-blur-2xl p-10 md:p-14 rounded-[2.5rem] shadow-[0_20px_60px_rgba(17,75,121,0.06)] border border-white relative overflow-hidden">
                {/* Decorative blob inside form */}
                <div className="absolute -top-32 -right-32 w-64 h-64 bg-accent/10 rounded-full blur-[60px] pointer-events-none"></div>
                <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-primary/5 rounded-full blur-[60px] pointer-events-none"></div>
                
                <div className="mb-10 relative z-10">
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3">Send us a Message</h3>
                  <p className="text-gray-500 text-lg">Fill out the form below and we'll get back to you immediately.</p>
                </div>

                <form className="space-y-6 relative z-10" onSubmit={(e) => { e.preventDefault(); alert("Message sent!"); setFormState({name:'', email:'', subject:'', message:''}); }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {renderInputField("Your Name", "text", "name")}
                    {renderInputField("Email Address", "email", "email")}
                  </div>

                  {renderInputField("Subject", "text", "subject")}
                  {renderInputField("How can we help you?", "textarea", "message")}

                  <button 
                    type="submit"
                    className="mt-10 w-full bg-primary hover:bg-secondary text-white py-5 rounded-2xl font-bold text-lg transition-all shadow-lg hover:shadow-[0_10px_30px_rgba(17,75,121,0.3)] hover:-translate-y-1 group"
                  >
                    <span className="flex items-center justify-center gap-3">
                      Submit Inquiry
                      <ArrowRight size={22} className="transform group-hover:translate-x-2 transition-transform duration-300" />
                    </span>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Map Section (Below the form) */}
      <section className="w-full relative bg-gray-50 pb-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="w-full h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-200 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s" 
              className="absolute inset-0 w-full h-full border-0"
              style={{ filter: 'grayscale(0.5) contrast(1.1) opacity(0.9)' }} 
              allowFullScreen="" 
              loading="lazy"
              title="Office Location"
            ></iframe>
            {/* Inner shadow overlay for map framing */}
            <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.1)] pointer-events-none"></div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;
