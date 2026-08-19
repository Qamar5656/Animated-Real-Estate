import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Properties = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Beverly Hills', 'Aspen', 'Lake Como', 'New York'];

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

      // Grid Animation
      if (gridRef.current) {
        gsap.utils.toArray('.reveal-image').forEach((elem: any) => {
          gsap.fromTo(elem, 
            { opacity: 0, y: 50 },
            {
              scrollTrigger: {
                trigger: elem,
                start: 'top 85%',
              },
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power3.out',
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, [activeTab]); // re-run animation when tab changes

  return (
    <main className="pt-32 pb-section-gap-desktop">
      {/* Header Section */}
      <section ref={headerRef} className="px-grid-margin mb-16 md:mb-24">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6 max-w-4xl">
          Curated Estates
        </h1>
        <p className="font-body-lg text-body-lg text-text-secondary max-w-2xl">
          Discover our meticulously selected portfolio of the world's most exceptional residential properties.
        </p>
      </section>

      {/* Filter Bar */}
      <section className="px-grid-margin mb-16 sticky top-20 z-40 bg-surface/90 backdrop-blur-md py-4 border-b border-surface-muted">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-2 md:gap-4">
            {tabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-label-sm text-label-sm rounded-full tracking-widest uppercase transition-colors ${
                  activeTab === tab 
                    ? 'bg-primary text-on-primary' 
                    : 'bg-surface-muted text-primary hover:bg-surface-variant'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary">search</span>
              <input 
                className="w-full pl-10 pr-4 py-2 bg-transparent border border-surface-muted focus:border-primary focus:ring-0 font-body-md text-body-md text-primary transition-colors outline-none" 
                placeholder="Search..." 
                type="text"
              />
            </div>
            <button className="flex items-center gap-2 text-primary hover:text-text-secondary transition-colors">
              <span className="font-label-sm text-label-sm uppercase tracking-widest">Filters</span>
              <span className="material-symbols-outlined">tune</span>
            </button>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section ref={gridRef} className="px-grid-margin grid grid-cols-1 md:grid-cols-12 gap-grid-gutter">
        {/* Featured Large Property */}
        {(activeTab === 'All' || activeTab === 'Beverly Hills') && (
        <article className="md:col-span-8 luxury-card group cursor-pointer mb-12 md:mb-0 reveal-image">
          <div className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden mb-6 bg-surface-container-high">
            <img 
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-in-out" 
              alt="The Glass Pavilion" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDF7NPxRcgdQTPn5bxU-UjoLmryFQ6cKssgkctE4TosIt54POJd7GZsGbV0ZlfE1wciYH7MCZx85XOOc3O7bAYE86iNvTxC3pirD6M9zxHhjq8q2Ke2gF7GwWRbWdHWNYxv4Y5K5dXYFKYp6KFVJyxeNpUWQc18Eh6JBAq9QAaVftRIMC33hOsRJ0SRGDrwT0I179pgp26kbb8h9nUjzP_S66Mv_OGMZfVmaQ6bjhbRhHvGufxwIl5NyQ=s2048"
            />
            <div className="absolute top-4 left-4 bg-surface/90 px-3 py-1 font-label-sm text-label-sm uppercase tracking-widest text-primary">Featured</div>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <h2 className="font-headline-lg text-headline-md md:text-headline-lg text-primary mb-2">The Glass Pavilion</h2>
              <p className="font-body-md text-body-md text-text-secondary flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                Beverly Hills, California
              </p>
            </div>
            <div className="text-right">
              <div className="font-headline-md text-headline-md text-primary">$32,500,000</div>
              <div className="font-label-sm text-label-sm text-text-secondary uppercase tracking-widest mt-1">6 Bed • 8 Bath • 12,000 sqft</div>
            </div>
          </div>
        </article>
        )}

        {/* Standard Property */}
        {(activeTab === 'All' || activeTab === 'Aspen') && (
        <article className="md:col-span-4 luxury-card group cursor-pointer md:mt-24 reveal-image">
          <div className="relative w-full aspect-[3/4] overflow-hidden mb-6 bg-surface-container-high">
            <img 
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-in-out" 
              alt="Alpine Retreat" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb-Km7mIN6kt559GUFjKNZp2LB-AelrmuJfFAA2S6UMx_EhlQs9SD2YJCs1kvOcCEX7gdrzUnnNnWCWkvBXH_n01QYxQfozksOermaG1hD4kxhnFQbgbaZzQeIoyG-Wv43qtxU6fobXwzDWE9R9qVfreE9QVCfhiV8OTRd6nzIxgam3nJysqMRNcRYxtrEuG4JOBC0itAgc8OCqhiKu0sUwB7TCsBhFF6mOBdXxoLEy4bIGnQEXAh7ag=s2048"
            />
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-headline-md text-headline-md text-primary">Alpine Retreat</h2>
            <p className="font-body-md text-body-md text-text-secondary flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">location_on</span>
              Aspen, Colorado
            </p>
            <div className="font-body-lg text-body-lg text-primary mt-2">$18,900,000</div>
          </div>
        </article>
        )}

        {/* Standard Property */}
        {(activeTab === 'All' || activeTab === 'Lake Como') && (
        <article className="md:col-span-6 luxury-card group cursor-pointer mt-12 md:mt-24 reveal-image">
          <div className="relative w-full aspect-[4/3] overflow-hidden mb-6 bg-surface-container-high">
            <img 
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-in-out" 
              alt="Villa Sereno" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRbJMOrQTnbHuA9-toN9kTkDgJr5EWlpeRiwa0YWcXajyAc_-KfMqT_w5j1zHmELwr14CB9NfMcr0BGtbY1GVqiggT4Bp9nPDSg4OmC8FSGZhDd7NSHERKg1bQqCGgiWmVC8-LCog7KPPTDxTi2HTNNogfFMoZRcEK6CLQ_kQzdWh9Cqrvv9f6v9f7vLOV8Zb_jkJcd-Jfp_t5uCq4eX6RH13v0uYbZdSOj85UGCN0C9amWGyifJ_YIw=s2048"
            />
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-headline-md text-headline-md text-primary">Villa Sereno</h2>
            <p className="font-body-md text-body-md text-text-secondary flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">location_on</span>
              Lake Como, Italy
            </p>
            <div className="font-body-lg text-body-lg text-primary mt-2">$24,000,000</div>
          </div>
        </article>
        )}

        {/* Standard Property */}
        {(activeTab === 'All' || activeTab === 'New York') && (
        <article className="md:col-span-5 md:col-start-8 luxury-card group cursor-pointer mt-12 md:mt-0 reveal-image">
          <div className="relative w-full aspect-square overflow-hidden mb-6 bg-surface-container-high">
            <img 
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-in-out" 
              alt="Skyline Penthouse" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuojmvOqnAVfqkAYJDEUVFp-lb9ejVaUXiF7YtID3-afX0R4GOn2fgu4Ez_g5D9L5GbMoFbXiv_pvPOs7O4vS-TLBK3kS0mtW99tZPDLNOI5QJWJA_pZMYIJASH04-6hvO14vt97A2eZ7vblLDPzqKxRHP-8OCNln2F0WOG5rGTqLNZ2REavwpQlxmb7vNn5WavEEa-iwF9hRKPr7NW-GBEZhhSdqAFK5EUMhvUdFv8CYxBmBivBA8Iw=s2048"
            />
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="font-headline-md text-headline-md text-primary">Skyline Penthouse</h2>
            <p className="font-body-md text-body-md text-text-secondary flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">location_on</span>
              Manhattan, New York
            </p>
            <div className="font-body-lg text-body-lg text-primary mt-2">$14,500,000</div>
          </div>
        </article>
        )}
      </section>

      {/* Load More */}
      <div className="flex justify-center mt-24">
        <button className="px-8 py-4 bg-transparent border border-primary text-primary hover:bg-primary hover:text-on-primary transition-colors duration-300 font-label-sm text-label-sm uppercase tracking-widest">
          View More Properties
        </button>
      </div>
    </main>
  );
};

export default Properties;
