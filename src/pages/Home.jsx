import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Code, Cloud, ShieldCheck, Smartphone, Monitor, Palette,
  Activity, ShoppingCart, PieChart, BookOpen, Truck, Building,
  Users, CheckCircle2, Cpu, LineChart
} from 'lucide-react';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: <>Empowering Your Business With <span className="text-accent">Stellar</span> Technology</>,
      text: "We deliver cutting-edge software solutions and IT services that drive growth, efficiency, and innovation for modern enterprises. Build the future with our scalable architectures.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80"
    },
    {
      title: <>Transforming Ideas into <span className="text-accent">Digital</span> Reality</>,
      text: "From robust web platforms to intuitive mobile applications, we build solutions tailored to your unique needs. We prioritize performance, security, and user experience.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=80"
    },
    {
      title: <>Secure & Scalable <span className="text-accent">Cloud</span> Infrastructure</>,
      text: "Modernize your architecture with our secure cloud solutions and comprehensive cybersecurity services. Ensure zero downtime and absolute data protection.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
    }
  ];

  const projects = [
    { id: 1, title: "FinTech Dashboard", category: "Web Application", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" },
    { id: 2, title: "HealthCare App", category: "Mobile Development", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80" },
    { id: 3, title: "E-Commerce Platform", category: "UI/UX & Web", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80" },
    { id: 4, title: "Logistics Tracker", category: "Cloud Solution", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80" },
    { id: 5, title: "Smart Home IoT", category: "App Development", image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80" }
  ];

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [slides.length]);

  return (
    <div className="pt-20 bg-gray-50 flex flex-col w-full">
      
      {/* Hero Slider Section */}
      <section className="relative h-[calc(100vh-80px)] min-h-[600px] overflow-hidden bg-primary w-full">
        {slides.map((slide, index) => (
          <div key={index} className={`absolute top-0 left-0 w-full h-full flex items-center transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
            <div className={`absolute top-0 left-0 w-full h-full bg-cover bg-center transition-transform duration-[6000ms] ease-out z-[-2] ${index === currentSlide ? 'scale-100' : 'scale-105'}`} style={{ backgroundImage: `url(${slide.image})` }}></div>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0a2f4c]/95 via-primary/80 to-transparent z-[-1]"></div>
            
            <div className="container mx-auto px-6 md:px-12 w-full">
              <div className={`max-w-2xl text-white transform transition-all duration-1000 ease-out delay-300 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                
                {/* Live Pulse Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">Enterprise-Grade Solutions</span>
                </div>

                <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight mb-6">{slide.title}</h1>
                <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed">{slide.text}</p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/services" className="bg-primary hover:bg-secondary text-white px-8 py-3.5 rounded-full font-semibold flex items-center gap-2 transition-all shadow-lg hover:-translate-y-1">
                    Explore Services <ArrowRight size={18} />
                  </Link>
                  <Link to="/contact" className="bg-accent hover:bg-accent-hover text-white px-8 py-3.5 rounded-full font-semibold transition-all shadow-lg hover:-translate-y-1">
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <div 
              key={index} 
              className={`h-2.5 rounded-full cursor-pointer transition-all duration-300 ${index === currentSlide ? 'bg-accent w-10' : 'bg-white/50 w-2.5 hover:bg-white'}`}
              onClick={() => setCurrentSlide(index)}
            ></div>
          ))}
        </div>
      </section>

      {/* Overlapping Stats Section */}
      <section className="relative z-20 -mt-16 container mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Users, stat: "50+", text: "Expert Developers", desc: "Top-tier engineering talent." },
            { icon: CheckCircle2, stat: "200+", text: "Projects Delivered", desc: "Successfully launched worldwide." },
            { icon: LineChart, stat: "98%", text: "Client Satisfaction", desc: "Consistent high-quality results." }
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] p-8 flex flex-col items-center text-center transform transition-transform hover:-translate-y-2 border border-gray-100">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                <item.icon size={28} />
              </div>
              <h3 className="text-3xl font-display font-bold text-gray-900 mb-1">{item.stat}</h3>
              <h4 className="text-lg font-semibold text-primary mb-2">{item.text}</h4>
              <p className="text-sm text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="relative py-24 w-full bg-gray-50">
        <div className="container mx-auto px-6 md:px-12 w-full">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold uppercase tracking-widest text-sm mb-2 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Services We Offer</h2>
            <p className="mt-4 text-gray-600">We provide end-to-end software development services tailored to accelerate your business growth and digital transformation.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Web Development", icon: Monitor, desc: "We build high-performance, scalable, and responsive web platforms. Using modern frameworks like React and Next.js, we ensure your application is fast, secure, and SEO-optimized." },
              { title: "Mobile Development", icon: Smartphone, desc: "Engaging native and cross-platform mobile applications for iOS and Android. We focus on intuitive UI/UX and seamless performance to keep your users engaged." },
              { title: "Cyber Security", icon: ShieldCheck, desc: "Protect your digital assets with our robust security protocols. We provide comprehensive vulnerability assessments, penetration testing, and compliance monitoring." },
              { title: "UI/UX Design", icon: Palette, desc: "Our design team crafts beautiful, user-centric interfaces. From wireframes to interactive prototypes, we guarantee exceptional user experiences that drive conversions." },
              { title: "Custom App Development", icon: Code, desc: "Tailor-made software solutions designed specifically to meet your complex business requirements. We turn your unique operational challenges into streamlined digital workflows." },
              { title: "Cloud Solutions", icon: Cloud, desc: "Reliable and scalable cloud architectures on AWS, Azure, or GCP. We handle seamless cloud migrations, automated deployments, and continuous monitoring for maximum uptime." }
            ].map((item, i) => (
              <div key={i} className="group bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
                <div className="w-14 h-14 bg-primary/5 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <item.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed flex-grow">{item.desc}</p>
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center text-primary font-medium text-sm group-hover:text-accent transition-colors cursor-pointer">
                  Learn more <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Approach Section */}
      <section className="py-24 bg-white border-y border-gray-100 w-full overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left Image */}
            <div className="w-full lg:w-1/2 relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl transform -rotate-3 scale-105 group-hover:rotate-0 transition-transform duration-700"></div>
              <img src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80" alt="Our Agile Approach" className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover" />
              
              {/* Glass Badge */}
              <div className="absolute top-8 left-8 bg-white/80 backdrop-blur-md p-5 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="bg-primary text-white p-3 rounded-full"><Cpu size={24} /></div>
                <div>
                  <p className="text-lg font-bold text-gray-900">Agile Workflow</p>
                  <p className="text-sm text-gray-600">Iterative & Transparent</p>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="w-full lg:w-1/2">
              <span className="text-accent font-semibold uppercase tracking-widest text-sm mb-2 block">Our Methodology</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-10">How We Approach</h2>
              
              <div className="space-y-8">
                {[
                  { num: "01", title: "Discovery & Strategy", desc: "We begin by deeply understanding your business goals, target audience, and technical requirements to formulate a comprehensive roadmap." },
                  { num: "02", title: "Design & Prototyping", desc: "Our UX/UI experts create interactive wireframes and stunning visual designs, ensuring the product is intuitive and aligned with your brand." },
                  { num: "03", title: "Agile Development", desc: "Using modern frameworks, our engineers write clean, scalable code in rapid sprints, providing you with continuous updates and working demos." },
                  { num: "04", title: "Testing & Deployment", desc: "Rigorous quality assurance, performance testing, and security audits guarantee a flawless launch to your production environment." }
                ].map((step, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center font-bold text-gray-400 group-hover:border-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        {step.num}
                      </div>
                      {i !== 3 && <div className="w-0.5 h-full bg-gray-200 my-2 group-hover:bg-primary/30 transition-colors"></div>}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="relative py-24 bg-primary bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center bg-fixed w-full">
        <div className="absolute inset-0 bg-[#0a2f4c]/95 backdrop-blur-sm"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-10 w-full">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-semibold uppercase tracking-widest text-sm mb-2 block">Who We Work With</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">Industries We Serve</h2>
            <p className="mt-4 text-gray-300">We leverage domain-specific knowledge to deliver tailored digital solutions across diverse sectors globally.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Healthcare & Life Sciences", icon: Activity, desc: "HIPAA-compliant telemedicine platforms, EMR integrations, and health-tracking mobile applications." },
              { title: "E-Commerce & Retail", icon: ShoppingCart, desc: "High-conversion online storefronts, inventory management systems, and secure payment gateways." },
              { title: "FinTech & Banking", icon: PieChart, desc: "Secure digital banking portals, investment dashboards, and blockchain-integrated financial solutions." },
              { title: "EdTech & E-Learning", icon: BookOpen, desc: "Interactive learning management systems (LMS), virtual classrooms, and educational mobile apps." },
              { title: "Logistics & Supply Chain", icon: Truck, desc: "Real-time fleet tracking, automated warehouse management, and route optimization software." },
              { title: "Real Estate & PropTech", icon: Building, desc: "Property listing platforms, virtual tour integrations, and tenant management portals." }
            ].map((industry, i) => (
              <div key={i} className="bg-white/5 border border-white/10 backdrop-blur-lg p-8 rounded-2xl hover:bg-white/10 group transition-all duration-300 hover:-translate-y-2 h-full flex flex-col text-center">
                <div className="w-16 h-16 mx-auto bg-accent/20 text-accent rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <industry.icon size={32} />
                </div>
                <h4 className="text-xl font-semibold text-white mb-3">{industry.title}</h4>
                <p className="text-sm text-gray-400 leading-relaxed flex-grow">{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Marquee Strip */}
      <section className="py-24 bg-gray-50 overflow-hidden w-full">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold uppercase tracking-widest text-sm mb-2 block">Our Work</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary">Featured Projects</h2>
        </div>

        <div className="w-full flex overflow-hidden relative group py-4">
          <div className="flex gap-6 animate-marquee group-hover:[animation-play-state:paused] w-max">
            {[...projects, ...projects].map((project, index) => (
              <a href="#" key={index} className="relative w-80 md:w-96 h-72 rounded-2xl overflow-hidden shrink-0 shadow-lg group/card block">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a2f4c]/90 via-[#0a2f4c]/30 to-transparent flex flex-col justify-end p-8 transform translate-y-4 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-300">
                  <h4 className="text-2xl font-display font-bold text-white mb-1">{project.title}</h4>
                  <span className="text-accent font-medium tracking-wide">{project.category}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 relative overflow-hidden bg-[#0a2f4c] w-full">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent rounded-full blur-[120px] opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary rounded-full blur-[120px] opacity-40"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl w-full">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">Ready to transform your business with scalable technology?</h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Let's collaborate to build something extraordinary. Our team of engineering experts is ready to turn your vision into a digital reality.
          </p>
          <Link to="/contact" className="inline-block bg-accent hover:bg-accent-hover text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-2xl hover:shadow-accent/50 hover:-translate-y-2">
            Schedule a Free Consultation
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;
