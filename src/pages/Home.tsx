import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const portfolioRef = useRef<HTMLElement>(null);
  const philosophyRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Hero Entrance Animation
    const ctx = gsap.context(() => {
      gsap.from(heroTextRef.current?.children || [], {
        y: 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.2,
      });

      // Scroll Animations
      if (portfolioRef.current) {
        gsap.from(portfolioRef.current.querySelectorAll('.property-card'), {
          scrollTrigger: {
            trigger: portfolioRef.current,
            start: 'top 80%',
          },
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
        });
      }

      if (philosophyRef.current) {
        gsap.from(philosophyRef.current.children, {
          scrollTrigger: {
            trigger: philosophyRef.current,
            start: 'top 75%',
          },
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power2.out',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main>
      {/* 1. Hero Section */}
      <section ref={heroRef} className="relative w-full h-screen min-h-[800px] flex items-center justify-center pt-24 overflow-hidden bg-black">
        <div className="absolute inset-0 w-full h-full bg-black">
          <img 
            className="w-full h-full object-cover object-center opacity-50" 
            alt="Cinematic architectural view"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlghuLwLqWK0XA2qYmdJ5S4z-ZxNxnbNti8EHk9kuyDTd9F_K1F7aVrS1ND-JpSq2j8gh9FifM3d-7Rke5vikvQlt_fhXA2J9FPWphMHCxxzChTK5sEtaQlQxFI4VEZR5q0mNp3G0KhJ0LamM2xdTgsc0AEZSm06VEztpGxgALLaUNpaHvb8lVlDewxnpNj1_ClqqvOp69nlnJYchlZm9FkXF9F4CyAdE0jM3l_5nG0DEEQbzXDLiedA=s2048"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
        </div>
        
        <div ref={heroTextRef} className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-display-lg-mobile md:text-display-lg font-display-lg-mobile md:font-display-lg text-white mb-6">
            Redefining the Art of Living
          </h1>
          <p className="text-body-lg font-body-lg text-white/90 mb-12 max-w-2xl mx-auto">
            Explore thoughtfully designed homes in premium locations, crafted to match modern lifestyles with comfort, elegance, and long-term value.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/properties" className="px-8 py-4 bg-white text-primary text-label-sm font-label-sm uppercase tracking-widest hover:scale-[1.02] transition-transform duration-300">
              View Portfolio
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-primary text-on-primary text-label-sm font-label-sm uppercase tracking-widest hover:scale-[1.02] transition-transform duration-300 border border-white/20">
              Contact an Agent
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Featured Properties */}
      <section ref={portfolioRef} className="py-section-gap-mobile md:py-section-gap-desktop px-grid-margin max-w-[1600px] mx-auto" id="portfolio">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
          <div>
            <h2 className="text-headline-xl font-headline-xl text-primary mb-4">Curated Estates</h2>
            <p className="text-body-lg font-body-lg text-text-secondary max-w-xl">
              A selection of our most extraordinary residential properties, designed for those who appreciate architectural excellence.
            </p>
          </div>
          <Link to="/properties" className="text-label-sm font-label-sm uppercase tracking-widest text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity">
            Explore All Properties
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-grid-gutter">
          {/* Property Card 1 */}
          <Link to="/properties" className="group cursor-pointer property-card block">
            <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-surface-muted luxury-card">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="The Glass Pavilion" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWS_nEolriRVKw4b8iZpktBDNuZcEexSCfK6bgwMGjAcIMcpYfZG4c4O28pK4dxuWgNj0d_V3LqWv8htW-2DNx0lf0HgUEbsDJLWzANjJqkNrHb6FZphmrK9hdQY9jwkOcXRn-er025d5_GERYdO_vjA6mv1OFOC8UWQQIRDfwMbLK-GhPTehrPL5tTf4s8OXU1Pw_nxI3enObY9Rjn6MMrX9VqCO0Y5KUghDDEpREau8qfVDbBX2Gow=s2048"
              />
              <div className="absolute top-4 left-4 bg-surface-muted px-3 py-1 text-label-sm font-label-sm uppercase tracking-widest text-primary">
                New Listing
              </div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-headline-md font-headline-md text-primary mb-2">The Glass Pavilion</h3>
                <p className="text-body-md font-body-md text-text-secondary">Beverly Hills, California</p>
              </div>
              <p className="text-body-lg font-body-lg text-primary">$12,500,000</p>
            </div>
          </Link>

          {/* Property Card 2 */}
          <Link to="/properties" className="group cursor-pointer md:mt-12 property-card block">
            <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-surface-muted luxury-card">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Lakeside Retreat" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn8WDldDrNQ1qsOMnONaj8zRqp4MX39Z8URVo7uqwNPVkZaRMoYOlM2wKD9g1qsK3qCrQM8a6_tI073d2qsrg21EbhW6vG5-7ODnSRQ44YTHTYZoE6DUCFb4SZPfCklmCz1zAC1BT3IuQ49bimgmbKfKw_CsBD50n9GDyEqMwtjtrzIpxNI0cnjOs7cL-pl3JswWozU062ajWwmsN9wViPjc5FDLy0sf8mWaFT2Wpp101ZBjrz14XA3A=s2048"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-headline-md font-headline-md text-primary mb-2">Lakeside Retreat</h3>
                <p className="text-body-md font-body-md text-text-secondary">Lake Como, Italy</p>
              </div>
              <p className="text-body-lg font-body-lg text-primary">$8,900,000</p>
            </div>
          </Link>

          {/* Property Card 3 */}
          <Link to="/properties" className="group cursor-pointer property-card block">
            <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-surface-muted luxury-card">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt="Forest Haven" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_Ch54he9DmK7NBguORgn6npuGSgxVOHA7vCpDqA71BQ3PqAXifUnmrPZUXsY8SZoINYM0ZISKz3u1BosT3KUoQuoD8EMvlvLwjtfMNlUjkHLM5WGabfVhIA9E70UFYN4fm_VB0O7ZHidMRLpcg1H1BYSEvwPRFgipMiXaydhlOLftuzTLjyQzi9JSW9YFp2YRR0QmrIAKc6Fb_suYu92yCJ8Z6CIJveIkJFueuwWHD-E3WmsPNR2ZRw=s2048"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-headline-md font-headline-md text-primary mb-2">Forest Haven</h3>
                <p className="text-body-md font-body-md text-text-secondary">Aspen, Colorado</p>
              </div>
              <p className="text-body-lg font-body-lg text-primary">$15,200,000</p>
            </div>
          </Link>
        </div>
      </section>

      {/* 3. The Philosophy */}
      <section ref={philosophyRef} className="py-section-gap-mobile md:py-section-gap-desktop bg-surface-container-low px-grid-margin">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-grid-gutter items-center">
          <div className="md:col-span-5 md:col-start-2 mb-12 md:mb-0">
            <h2 className="text-headline-xl font-headline-xl text-primary mb-8">More Than a Residence</h2>
            <p className="text-body-lg font-body-lg text-text-secondary mb-8">
              We believe that a home is not merely a structure, but a sanctuary. Our philosophy centers on connecting discerning individuals with spaces that inspire, comfort, and elevate the human experience. Every property we represent is selected for its architectural integrity and exceptional design.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 text-label-sm font-label-sm uppercase tracking-widest text-primary border-b border-primary pb-1 hover:opacity-70 transition-opacity">
              Read Our Story
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
          <div className="md:col-span-4 md:col-start-8">
            <div className="relative aspect-[2/3] overflow-hidden luxury-card">
              <img 
                className="w-full h-full object-cover" 
                alt="Minimalist abstract architecture" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbl7QQGQzo5F_2IvySiMNksgxUoQRzNgunuIHZKFHiTyegeRawZyjxRDRLLe5WAQ4dXGSx6Bdxoi1peQNVaMNNzbdPJLasN_WjmCid06wQHIn09chfmx2dpMT47YeW7zzPOR4rLJyJ0uKjIRjmCqTaI49DGiPtjpU6zqnBQhCfOlRNtEz6on8f4QVPx0_qzlI-gGheb72vJQAdoaEZrgbhWsUH2c-G_yzH6PC1KcSQsI3Fd0s_3QLPXg=s2048"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services/Expertise */}
      <section className="py-section-gap-mobile md:py-section-gap-desktop px-grid-margin max-w-[1600px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-headline-xl font-headline-xl text-primary">Our Expertise</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-grid-gutter gap-y-16">
          <div className="flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[48px] text-primary mb-6">architecture</span>
            <h3 className="text-headline-md font-headline-md text-primary mb-4">Architectural Sales</h3>
            <p className="text-body-md font-body-md text-text-secondary">Specializing in the representation of architecturally significant homes.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[48px] text-primary mb-6">key</span>
            <h3 className="text-headline-md font-headline-md text-primary mb-4">Acquisition</h3>
            <p className="text-body-md font-body-md text-text-secondary">Discreet and strategic procurement of luxury real estate assets.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[48px] text-primary mb-6">public</span>
            <h3 className="text-headline-md font-headline-md text-primary mb-4">Global Reach</h3>
            <p className="text-body-md font-body-md text-text-secondary">Connecting local masterpieces with an international clientele.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-[48px] text-primary mb-6">handshake</span>
            <h3 className="text-headline-md font-headline-md text-primary mb-4">Advisory</h3>
            <p className="text-body-md font-body-md text-text-secondary">Expert guidance on property valuation and market positioning.</p>
          </div>
        </div>
      </section>

      {/* 5. Call to Action */}
      <section className="py-section-gap-desktop bg-primary text-on-primary px-grid-margin text-center" id="contact">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <h2 className="text-display-lg-mobile md:text-display-lg font-display-lg-mobile md:font-display-lg mb-12">
            Begin Your Search for the Extraordinary.
          </h2>
          <Link to="/contact" className="px-10 py-5 bg-white text-primary text-label-sm font-label-sm uppercase tracking-widest hover:scale-[1.02] transition-transform duration-300">
            Connect With Us
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
