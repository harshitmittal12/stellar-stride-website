import React, { useEffect, useRef, useState } from 'react';
import { 
  Code, Database, Smartphone, Cloud, PenTool, LayoutTemplate,
  Target, ShieldCheck, Zap, Users, ArrowRight, Compass
} from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const [splitProgress, setSplitProgress] = useState(0);
  const splitRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!splitRef.current) return;
      
      const rect = splitRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate distance from center of screen to center of section
      const sectionCenter = rect.top + rect.height / 2;
      const screenCenter = windowHeight / 2;
      const distanceFromCenter = Math.abs(screenCenter - sectionCenter);
      
      // Asymmetric scroll effect: 
      // When scrolling into the section (section is below center), it separates normally.
      // When scrolling past it (section is above center), it combines much slower (1.8x window height).
      const isPastCenter = sectionCenter < screenCenter;
      const maxDistance = isPastCenter ? windowHeight * 1.8 : windowHeight * 0.8; 
      
      let progress = 1 - (distanceFromCenter / maxDistance);
      
      // Clamp between 0 and 1
      progress = Math.max(0, Math.min(1, progress));
      
      // Add a slight non-linear easing curve for better feel
      const easedProgress = Math.pow(progress, 1.5);
      
      setSplitProgress(easedProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculate
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const technologies = [
    { name: "Frontend", tools: "React, Next.js, Vue, Tailwind", icon: LayoutTemplate, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
    { name: "Backend", tools: "Node.js, Python, Java, Go", icon: Code, color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
    { name: "Database", tools: "PostgreSQL, MongoDB, Redis", icon: Database, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
    { name: "Cloud & DevOps", tools: "AWS, Azure, Docker, CI/CD", icon: Cloud, color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/20" },
    { name: "Mobile", tools: "React Native, Swift, Kotlin", icon: Smartphone, color: "text-pink-400", bg: "bg-pink-400/10", border: "border-pink-400/20" },
    { name: "UI/UX Design", tools: "Figma, Adobe CC, Framer", icon: PenTool, color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" }
  ];

  return (
    <div className="pt-20 bg-gray-50 flex flex-col w-full overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-[#0a2f4c]">
        {/* Background Image with Parallax effect */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-fixed opacity-30 mix-blend-overlay"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80')" }}
        ></div>
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0a2f4c]/90 via-primary/80 to-[#0a2f4c] backdrop-blur-[2px]"></div>
        
        {/* Grid Pattern overlay for tech feel */}
        <div className="absolute inset-0 z-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>

        {/* Floating animated blobs for dynamic feel */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-20 -left-20 w-[40rem] h-[40rem] bg-accent/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute -bottom-20 -right-20 w-[40rem] h-[40rem] bg-secondary/30 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 fade-in opacity-0 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-accent font-semibold uppercase tracking-widest text-xs md:text-sm">Discover Our Journey</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 fade-in opacity-0 delay-1 drop-shadow-lg tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-yellow-300 to-accent">Stellar</span> Stride
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto fade-in opacity-0 delay-2 leading-relaxed font-light drop-shadow-md">
            We are architects of the digital future, engineering robust software solutions that propel businesses into their next era of growth.
          </p>
        </div>
        
        {/* Bottom gradient transition to next section */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent z-10"></div>
      </section>

      {/* The Split Image / Mission Section */}
      <section 
        ref={splitRef} 
        className="py-32 relative bg-white overflow-hidden flex flex-col items-center justify-center min-h-[90vh] w-full"
      >
        <div className="text-center max-w-3xl mx-auto mb-24 relative z-20 px-6">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-6 rounded-2xl bg-white text-primary shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100">
            <Compass size={32} className="animate-[spin_10s_linear_infinite]" />
          </div>
          <span className="text-accent font-semibold uppercase tracking-[0.2em] text-sm mb-4 block">Our Guiding Star</span>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6">
            Vision & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Mission</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent mx-auto rounded-full mb-6"></div>
          <p className="text-lg md:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto font-light">
            Discover the core principles that drive our innovation. Scroll down slowly to see our true purpose unfold before your eyes.
          </p>
        </div>

        <div className="relative w-full max-w-6xl mx-auto h-[400px] md:h-[600px] flex items-center justify-center px-4">
          
          {/* Text Revealed Behind */}
          <div 
            className="absolute z-0 text-center max-w-3xl px-6 md:px-12 transition-transform duration-75 ease-out"
            style={{ 
              opacity: splitProgress, 
              transform: `scale(${0.9 + (splitProgress * 0.1)}) translateY(${(1 - splitProgress) * 40}px)`,
              pointerEvents: splitProgress > 0.5 ? 'auto' : 'none'
            }}
          >
            <div className="bg-white/80 backdrop-blur-sm p-8 md:p-12 rounded-[2rem] shadow-2xl border border-gray-100">
              <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={40} className="text-accent" />
              </div>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">Empowering Digital Transformation</h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                At Stellar Stride, our mission is to decode complexity. We envision a world where seamless technology empowers every organization to reach its ultimate potential. We don't just write code; we build resilient digital ecosystems designed to scale, adapt, and conquer the challenges of tomorrow.
              </p>
            </div>
          </div>

          {/* Left Image Half */}
          <div 
            className="absolute top-0 left-4 right-4 md:left-0 md:right-0 bottom-0 z-10 rounded-3xl overflow-hidden shadow-2xl transition-transform duration-75 ease-out"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)',
              transform: `translateX(-${splitProgress * 35}%) rotate(-${splitProgress * 3}deg)`,
              opacity: 1 - (splitProgress * 0.6),
              filter: `blur(${splitProgress * 4}px)`
            }}
          >
            {/* Dark overlay to make the original combined image look cohesive */}
            <div className="absolute inset-0 bg-primary/10"></div>
          </div>

          {/* Right Image Half */}
          <div 
            className="absolute top-0 left-4 right-4 md:left-0 md:right-0 bottom-0 z-10 rounded-3xl overflow-hidden shadow-2xl transition-transform duration-75 ease-out"
            style={{ 
              backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=80')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              clipPath: 'polygon(50% 0, 100% 0, 100% 100%, 50% 100%)',
              transform: `translateX(${splitProgress * 35}%) rotate(${splitProgress * 3}deg)`,
              opacity: 1 - (splitProgress * 0.6),
              filter: `blur(${splitProgress * 4}px)`
            }}
          >
            <div className="absolute inset-0 bg-primary/10"></div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-24 bg-gray-50 border-t border-gray-100 w-full">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold uppercase tracking-widest text-sm mb-2 block">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Innovation First", desc: "We constantly explore emerging technologies to deliver future-proof solutions." },
              { icon: ShieldCheck, title: "Uncompromising Quality", desc: "Rigorous testing and architectural excellence are non-negotiable in our workflow." },
              { icon: Users, title: "Client-Centric", desc: "We act as an extension of your team, ensuring transparent and collaborative communication." }
            ].map((value, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white group-hover:rotate-6 transition-all duration-300">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools & Tech Stack Section */}
      <section className="py-24 bg-[#0a2f4c] w-full relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
            <div className="w-full md:w-1/2">
              <span className="text-accent font-semibold uppercase tracking-widest text-sm mb-2 block">Our Arsenal</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Tools & Technologies We Master</h2>
              <p className="text-gray-300 text-lg">
                We leverage a modern, versatile technology stack to build high-performance applications. Our expertise spans across the entire software development lifecycle, ensuring we pick the right tool for your specific challenge.
              </p>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {technologies.map((tech, i) => (
                <div 
                  key={i} 
                  className={`p-6 rounded-2xl border ${tech.border} bg-white/5 backdrop-blur-md hover:bg-white/10 transition-all duration-300 group cursor-default hover:-translate-y-1`}
                >
                  <div className={`w-12 h-12 rounded-xl ${tech.bg} ${tech.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <tech.icon size={24} />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-1">{tech.name}</h4>
                  <p className="text-sm text-gray-400">{tech.tools}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden bg-white w-full">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Let's build something amazing together.</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Ready to start your digital transformation journey? Get in touch with our experts today.
          </p>
          <Link to="/contact" className="inline-block bg-accent hover:bg-accent-hover text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-accent/50 hover:-translate-y-2 inline-flex items-center justify-center gap-2">
            Start a Conversation <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;
