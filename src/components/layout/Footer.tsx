import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-outline-variant w-full mx-auto px-grid-margin py-section-gap-desktop">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-grid-gutter">
        <div className="md:col-span-6 mb-12 md:mb-0 flex flex-col h-full justify-between">
          <div>
            <h2 className="text-headline-lg font-headline-lg font-black text-primary mb-6">LUXE ESTATE</h2>
            <p className="text-body-md font-body-md text-on-surface-variant max-w-sm mb-8">
              Designed for the exceptional. We represent the finest properties across the globe.
            </p>
          </div>
          <p className="text-body-md font-body-md text-on-surface-variant">
            © {new Date().getFullYear()} Luxe Estate. All Rights Reserved.
          </p>
        </div>
        
        <div className="md:col-span-3">
          <h4 className="text-label-sm font-label-sm uppercase tracking-widest text-primary mb-6">Explore</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="block py-2 text-label-sm font-label-sm uppercase text-on-surface-variant hover:text-primary transition-all">Portfolio</Link></li>
            <li><Link to="/properties" className="block py-2 text-label-sm font-label-sm uppercase text-on-surface-variant hover:text-primary transition-all">Properties</Link></li>
            <li><Link to="/about" className="block py-2 text-label-sm font-label-sm uppercase text-on-surface-variant hover:text-primary transition-all">About</Link></li>
            <li><Link to="/contact" className="block py-2 text-label-sm font-label-sm uppercase text-on-surface-variant hover:text-primary transition-all">Contact</Link></li>
          </ul>
        </div>
        
        <div className="md:col-span-3">
          <h4 className="text-label-sm font-label-sm uppercase tracking-widest text-primary mb-6">Legal & Social</h4>
          <ul className="space-y-2">
            <li><a href="#" className="block py-2 text-label-sm font-label-sm uppercase text-on-surface-variant hover:text-primary transition-all">Privacy Policy</a></li>
            <li><a href="#" className="block py-2 text-label-sm font-label-sm uppercase text-on-surface-variant hover:text-primary transition-all">Terms of Service</a></li>
            <li><a href="#" className="block py-2 text-label-sm font-label-sm uppercase text-on-surface-variant hover:text-primary transition-all">LinkedIn</a></li>
            <li><a href="#" className="block py-2 text-label-sm font-label-sm uppercase text-on-surface-variant hover:text-primary transition-all">Instagram</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
