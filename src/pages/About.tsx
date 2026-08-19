import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const heroTextRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLElement>(null);
  const teamRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Text Animation
      gsap.from(heroTextRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.3,
      });

      // Vision Section Scroll Animation
      if (visionRef.current) {
        gsap.from(visionRef.current.querySelector('.vision-content'), {
          scrollTrigger: {
            trigger: visionRef.current,
            start: 'top 75%',
          },
          x: -50,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
        });
        
        gsap.from(visionRef.current.querySelector('.vision-image'), {
          scrollTrigger: {
            trigger: visionRef.current,
            start: 'top 75%',
          },
          x: 50,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
        });
      }

      // Team Section Scroll Animation
      if (teamRef.current) {
        gsap.from(teamRef.current.querySelectorAll('.team-member'), {
          scrollTrigger: {
            trigger: teamRef.current,
            start: 'top 80%',
          },
          y: 60,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-[90vh] flex flex-col justify-end pb-section-gap-mobile md:pb-section-gap-desktop relative overflow-hidden bg-black">
        <div className="absolute inset-0 w-full h-full -z-10 bg-black">
          <img 
            className="w-full h-full object-cover origin-center animate-subtleZoom opacity-50" 
            alt="Cinematic wide shot of modern architecture" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnkDcc4DtxWhlerBbtF_LjWdUU2O5LX22t1NUIkP2xdS2ViFZOLUUp3N7CUhgkxTiZ6hPrAmVG9SiQH05ieZAyPihbEhjHGYqCF7ghpc5rWFJGCB6RTT6qBPwqT8X6DPFgtlAVBHcre3lm4oWAYQtCiq5txy0aJurgOwTy9Z3EVxED4Z-OkDyVuDtTjenCicDxFicpURHUWp9tVRQpR9MHYRfTYyGaQNCMBML8SNeG0bF5NTQLJZQwFA=s2048"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
        </div>
        
        <div className="px-6 md:px-grid-margin w-full grid grid-cols-1 md:grid-cols-12 gap-grid-gutter pt-32 relative z-10">
          <div ref={heroTextRef} className="md:col-span-8 md:col-start-2 flex flex-col gap-8">
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-white max-w-4xl drop-shadow-xl">
              Connecting discerning individuals with spaces that inspire.
            </h1>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section ref={visionRef} className="py-section-gap-mobile md:py-section-gap-desktop px-6 md:px-grid-margin bg-surface-muted overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-grid-gutter items-center">
          <div className="md:col-span-4 md:col-start-2 order-2 md:order-1 vision-content">
            <div className="flex flex-col gap-6">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-text-secondary bg-surface-container px-3 py-1 inline-block w-max">
                Our Vision
              </span>
              <h2 className="font-headline-lg text-headline-lg text-primary">A philosophy of curated living.</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                We believe that a home is more than a structure; it is the ultimate expression of self. Our approach transcends traditional real estate, focusing on the careful curation of environments that elevate daily life. We seek out properties with exceptional architectural pedigree, uncompromising quality, and an innate sense of harmony with their surroundings.
              </p>
            </div>
          </div>
          
          <div className="md:col-span-6 md:col-start-7 order-1 md:order-2 h-[60vh] md:h-[80vh] relative group overflow-hidden vision-image">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" 
              alt="Meticulously designed minimalist interior" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCtlzxTp2mS4BAUISHq-z5rhNDhpH2PXCgsqd3-6A_UDLnopJvklByIwu1hFIz0fVs5R_457BYAjcYzvfRMEp1SWQSWcea8S9GsRrczH297mUgFkBNVQg_0gdZq5JJ-r125Y8koMfb1WGG6GRQu0TpFAhMqvXtMWiLyaGJleV-od0RtERUQEgGq9flhrJIXUM2pTDuEQXrejtQCsse_fZGct4YuPL0CRiCP9poAnse1GLgOtyPNZHOT9g=s2048"
            />
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section ref={teamRef} className="py-section-gap-mobile md:py-section-gap-desktop px-6 md:px-grid-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-grid-gutter mb-20">
          <div className="md:col-span-8 md:col-start-2">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-text-secondary mb-4 block">Leadership</span>
            <h2 className="font-headline-xl text-headline-xl text-primary">The minds behind the curation.</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-grid-gutter md:px-grid-margin">
          {/* Team Member 1 */}
          <div className="flex flex-col gap-6 group team-member">
            <div className="aspect-[3/4] overflow-hidden bg-surface-container relative luxury-card">
              <img 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out" 
                alt="Eleanor Vance" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC69-yyiaAvHcrsmDkIqGP_QpunHXB7sYpTOPIaEcIffOgTojIGl0uBKS3Kbfri8dyAvFhMWdJ5aBhOAgz7xwU40uZ2cavfgJR4S_PeVck2YT3RcFmBbytH1JdyASjdp2TaaEbV3EcMnkHAkInWjg-ULjXy_F2vKcsBnd6cQgqgcJv3lPr-1aGz2EFHDf3m3OsEfUD8PiFF06h_aMJp1wzh3rV2If9l1D5Pw1oqqQz0Qam4XAPhz-j70w=s2048"
              />
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-1">Eleanor Vance</h3>
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-text-secondary">Founder & Principal</p>
            </div>
          </div>

          {/* Team Member 2 */}
          <div className="flex flex-col gap-6 group md:mt-24 team-member">
            <div className="aspect-[3/4] overflow-hidden bg-surface-container relative luxury-card">
              <img 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out" 
                alt="Julian Thorne" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1ErEEfhiaIgCvYcb4W93F-rSQdxL-cZ_QonvSzXTVpeIEhnezBdl_lcmXxeknJYAD_2aOFup2rFBz0LrIf-hMzXSnoDekPbQClTM1_4VhR9Il9VxTGKFXzbVUd4e6zepUbvSsWmdV034IUMRlFNGsQwIgEcEJWtxIxSPT2MB73tm1F7RB88nKLBrarGICKXMSgwWIwFF9HXhwJJVHc0Z8I_jVG29atIXxfrQHMXQvv-mLIJAp8xa4SQ=s2048"
              />
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-1">Julian Thorne</h3>
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-text-secondary">Director of Architecture</p>
            </div>
          </div>

          {/* Team Member 3 */}
          <div className="flex flex-col gap-6 group team-member">
            <div className="aspect-[3/4] overflow-hidden bg-surface-container relative luxury-card">
              <img 
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out" 
                alt="Clara Lin" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4D9oAmHKNpgZXOMAv0Hr8ysrvtJrDZdVunagADXsplwe4D6eKBNCIKXq2eAnn361ipYCswrr5SV5by_r6bCLkCqW0qr9Kxv4JiYShDvERSZkPJLF7e6nBgszXw8QmzwzA09wLgdrOxKKOqTArFMUc_OL0hx0P2mTJZSfGNVMwPiRnCP-lgSyXtlNwhdgQKPrAej0qtcFDcUSjsmoIjVfWOSJNAme0YY4q761LfuL4GTiEFbdPyDTaMQ=s2048"
              />
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-1">Clara Lin</h3>
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-text-secondary">Head of Curation</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
