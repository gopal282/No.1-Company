import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Globe className={`w-8 h-8 ${isScrolled ? 'text-blue-600' : 'text-white'}`} />
          <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            No.1 Company
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className={`font-medium hover:text-blue-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>Services</a>
          <a href="#process" className={`font-medium hover:text-blue-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>Process</a>
          <a href="#pricing" className={`font-medium hover:text-blue-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>Pricing</a>
          <a href="#faq" className={`font-medium hover:text-blue-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-200'}`}>FAQ</a>
          <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-colors">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={`w-6 h-6 ${isScrolled ? 'text-slate-900' : 'text-white'}`} />
          ) : (
            <Menu className={`w-6 h-6 ${isScrolled ? 'text-slate-900' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 px-4 flex flex-col gap-4">
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 font-medium py-2 border-b border-slate-100">Services</a>
          <a href="#process" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 font-medium py-2 border-b border-slate-100">Process</a>
          <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 font-medium py-2 border-b border-slate-100">Pricing</a>
          <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 font-medium py-2 border-b border-slate-100">FAQ</a>
          <button className="w-full px-6 py-3 bg-blue-600 text-white rounded-full font-semibold mt-2">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}
