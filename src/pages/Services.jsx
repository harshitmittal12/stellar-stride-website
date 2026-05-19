import React from 'react';
import { Monitor, Smartphone, ShieldCheck, Palette, Code, Cloud, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    { title: "Web Development", icon: Monitor, desc: "We build high-performance, scalable, and responsive web platforms. Using modern frameworks like React and Next.js, we ensure your application is fast, secure, and SEO-optimized.", features: ["Single Page Applications", "Progressive Web Apps", "E-Commerce Platforms"] },
    { title: "Mobile App Development", icon: Smartphone, desc: "Engaging native and cross-platform mobile applications for iOS and Android. We focus on intuitive UI/UX and seamless performance to keep your users engaged.", features: ["iOS & Android Apps", "React Native / Flutter", "App Store Optimization"] },
    { title: "Cyber Security", icon: ShieldCheck, desc: "Protect your digital assets with our robust security protocols. We provide comprehensive vulnerability assessments, penetration testing, and compliance monitoring.", features: ["Penetration Testing", "Security Audits", "Data Encryption"] },
    { title: "UI/UX Design", icon: Palette, desc: "Our design team crafts beautiful, user-centric interfaces. From wireframes to interactive prototypes, we guarantee exceptional user experiences that drive conversions.", features: ["Wireframing & Prototyping", "User Research", "Brand Identity"] },
    { title: "Custom Software", icon: Code, desc: "Tailor-made software solutions designed specifically to meet your complex business requirements. We turn your unique operational challenges into streamlined digital workflows.", features: ["Enterprise Solutions", "API Development", "Legacy System Migration"] },
    { title: "Cloud Solutions", icon: Cloud, desc: "Reliable and scalable cloud architectures on AWS, Azure, or GCP. We handle seamless cloud migrations, automated deployments, and continuous monitoring for maximum uptime.", features: ["Cloud Migration", "DevOps & CI/CD", "Serverless Architecture"] }
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col w-full overflow-hidden font-sans">
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-[#0a2f4c]">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-accent/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 fade-in opacity-0 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-accent font-semibold uppercase tracking-widest text-xs md:text-sm">What We Do</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tight fade-in opacity-0 delay-1 drop-shadow-lg">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-300">Services</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed fade-in opacity-0 delay-2 drop-shadow-md">
            Comprehensive digital solutions engineered to accelerate your business growth and transform your technological capabilities.
          </p>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-24 bg-gray-50 relative">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_50px_rgb(17,75,121,0.08)] transition-all duration-300 group hover:-translate-y-2 flex flex-col h-full">
                <div className="w-16 h-16 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300 group-hover:rotate-6 shrink-0">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
                  {service.desc}
                </p>
                <ul className="space-y-3 border-t border-gray-100 pt-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700 font-medium">
                      <CheckCircle2 size={16} className="text-accent mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Banner */}
      <section className="py-20 bg-primary w-full relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-10">Technologies We Master</h2>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-80">
            {['React', 'Node.js', 'Python', 'AWS', 'Docker', 'PostgreSQL', 'Figma'].map((tech, i) => (
              <span key={i} className="text-xl md:text-2xl font-bold text-gray-300 tracking-wider uppercase hover:text-accent transition-colors cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">Need a custom solution?</h2>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Our experts are ready to analyze your requirements and provide a tailored technical strategy.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-3 bg-accent hover:bg-accent-hover text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-xl hover:shadow-accent/50 hover:-translate-y-2">
            Let's Talk <ArrowRight size={20} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Services;
