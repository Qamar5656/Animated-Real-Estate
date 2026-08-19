import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Contact = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.from(headerRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.2,
      });

      // Form & Image Animation
      gsap.from(formRef.current, {
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.from(imageRef.current, {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.5,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="pt-32">
      {/* Hero Section */}
      <section ref={headerRef} className="px-grid-margin py-section-gap-desktop w-full max-w-7xl mx-auto flex flex-col md:flex-row gap-grid-gutter items-end">
        <div className="w-full md:w-7/12">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
            Let's Discuss Your Vision.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
            Whether you are acquiring a new legacy property or managing an existing portfolio, our team of dedicated advisors is available to assist you globally.
          </p>
        </div>
        <div className="w-full md:w-5/12 flex justify-start md:justify-end">
          <button 
            onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary text-on-primary px-8 py-4 font-label-sm text-label-sm uppercase tracking-widest hover:scale-[1.02] transition-transform duration-300 flex items-center gap-2"
          >
            Schedule a Private Viewing
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
      </section>

      {/* Contact Form & Image Section */}
      <section className="px-grid-margin py-section-gap-desktop bg-surface-muted w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-grid-gutter">
          {/* Contact Form */}
          <div ref={formRef} className="col-span-1 md:col-span-5 flex flex-col justify-center bg-surface p-12 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.04)] z-10 relative">
            <h2 className="font-headline-md text-headline-md text-primary mb-8">Inquire</h2>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input 
                  className="ghost-input w-full bg-transparent border-t-0 border-l-0 border-r-0 pb-2 font-body-md text-body-md text-primary placeholder:text-outline focus:ring-0" 
                  placeholder="Full Name" 
                  type="text" 
                />
              </div>
              <div>
                <input 
                  className="ghost-input w-full bg-transparent border-t-0 border-l-0 border-r-0 pb-2 font-body-md text-body-md text-primary placeholder:text-outline focus:ring-0" 
                  placeholder="Email Address" 
                  type="email" 
                />
              </div>
              <div>
                <select className="ghost-input w-full bg-transparent border-t-0 border-l-0 border-r-0 pb-2 font-body-md text-body-md text-primary focus:ring-0 appearance-none">
                  <option className="text-outline" disabled selected value="">Nature of Inquiry</option>
                  <option value="acquisition">Acquisition</option>
                  <option value="sales">Sales & Marketing</option>
                  <option value="portfolio">Portfolio Management</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <textarea 
                  className="ghost-input w-full bg-transparent border-t-0 border-l-0 border-r-0 pb-2 font-body-md text-body-md text-primary placeholder:text-outline focus:ring-0 resize-none" 
                  placeholder="How can we assist you?" 
                  rows={4}
                ></textarea>
              </div>
              <button 
                className="bg-primary text-on-primary px-8 py-4 font-label-sm text-label-sm uppercase tracking-widest hover:scale-[1.02] transition-transform duration-300 w-full mt-4" 
                type="submit"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Editorial Image */}
          <div ref={imageRef} className="col-span-1 md:col-span-7 h-[600px] md:h-auto md:-ml-12">
            <img 
              className="w-full h-full object-cover grayscale-[20%]" 
              alt="Luxury modern living room interior" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvH9yIOIhO2HFoVKlUQkJF4YqsVsJ-hWpz6o8isskdOo6EuTgn5OxJ-4KqxOLH9SmT70aBXPdJ3y5BwqOOVfbBIl76k7Kb5Gs7FJBnr1RI2DNrSUPAW4LPzihrjQbAP8C9c5IqkKui2RxUoqlPC-fcHciN2WNcf3VjzE_3M2E2Q3ElJC5IkxRJZ43U-tclGhu_Foo1QgnOk6ae0GRBH9hG6Cg6eR69GRoHNc6N5q68_utGJzOBlH7cuw=s2048"
            />
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="px-grid-margin py-section-gap-desktop w-full max-w-7xl mx-auto">
        <h2 className="font-headline-md text-headline-md text-primary mb-16 border-b border-surface-variant pb-4">
          Global Presence
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-grid-gutter">
          <div className="flex flex-col">
            <h3 className="font-headline-lg text-headline-lg text-primary mb-4">London</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              1 Berkeley Square<br/>Mayfair, London<br/>W1J 6EA, United Kingdom
            </p>
            <a className="font-label-sm text-label-sm uppercase tracking-widest text-primary underline underline-offset-4 mb-2 hover:text-text-secondary transition-colors" href="mailto:london@luxeestate.com">london@luxeestate.com</a>
            <p className="font-body-md text-body-md text-on-surface-variant">+44 (0) 20 7499 9000</p>
          </div>
          <div className="flex flex-col">
            <h3 className="font-headline-lg text-headline-lg text-primary mb-4">New York</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              432 Park Avenue<br/>Midtown Manhattan<br/>NY 10022, United States
            </p>
            <a className="font-label-sm text-label-sm uppercase tracking-widest text-primary underline underline-offset-4 mb-2 hover:text-text-secondary transition-colors" href="mailto:newyork@luxeestate.com">newyork@luxeestate.com</a>
            <p className="font-body-md text-body-md text-on-surface-variant">+1 212 555 0198</p>
          </div>
          <div className="flex flex-col">
            <h3 className="font-headline-lg text-headline-lg text-primary mb-4">Hong Kong</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              International Commerce Centre<br/>1 Austin Road West<br/>Kowloon, Hong Kong
            </p>
            <a className="font-label-sm text-label-sm uppercase tracking-widest text-primary underline underline-offset-4 mb-2 hover:text-text-secondary transition-colors" href="mailto:hongkong@luxeestate.com">hongkong@luxeestate.com</a>
            <p className="font-body-md text-body-md text-on-surface-variant">+852 2888 1000</p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-[500px] bg-surface-muted relative overflow-hidden">
        <img 
          className="w-full h-full object-cover opacity-80" 
          alt="Minimalist map of New York City" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIcCjb1gaBsWW3skSMrfq60X5vVwDDyB5g7QRTQqtRf3nRjp2T8wDbmuVuW4FyKWo6cuZzmKhWkuFhH3IJBzGBYoV-_PSj2pPsTISaMk_nMkr8V4WTBx24K84g2j3Ps3aU0lAHuE_u0Au1xLqDkstxaIPfEtPG2d5LuVfqGmGOQpDm3cwzyHgoCBw92a_EGL43xWHH3HtturX3kivmtzYGQvuMXxUMuc-OK5jHakJqGpG2NVUsOtJsxA=s2048"
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_rgba(0,0,0,0.2)] mb-2"></div>
          <div className="bg-surface/90 backdrop-blur-sm px-4 py-2 font-label-sm text-label-sm uppercase tracking-widest text-primary shadow-sm">
            Global Headquarters
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
