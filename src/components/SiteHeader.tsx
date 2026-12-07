import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight } from 'lucide-react';
import './SiteHeader.css';

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <Link to="/" className="logo-area" onClick={() => setIsOpen(false)}>
          <img 
            src="/logo/logo-full.svg" 
            alt="Nirma Traders - Trusted Since 2016" 
            className="brand-logo-img"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-links">
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Products
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/inquiry" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Inquiry
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Contact info & Action button */}
        <div className="header-actions">
          <a href="tel:+917041957994" className="phone-link" title="Call Nirma Traders: +91 70419 57994">
            <div className="phone-icon-box">
              <Phone size={16} className="phone-icon" />
            </div>
            <div className="phone-text">
              <span>Call Us</span>
              <strong>+91 70419 57994</strong>
            </div>
          </a>
          <Link to="/inquiry" className="btn btn-primary quote-btn">
            Request Quote <ArrowUpRight size={16} className="arrow-icon" />
          </Link>
        </div>

        {/* Hamburger Menu Toggle */}
        <button 
          className="mobile-toggle" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Sidebar Navigation */}
      <div className={`mobile-nav-overlay ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)}>
        <div className="mobile-nav-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="mobile-drawer-header">
            <div className="logo-area">
              <img 
                src="/logo/logo-full.svg" 
                alt="Nirma Traders" 
                className="brand-logo-img mobile-header-logo"
              />
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)} aria-label="Close menu">
              <X size={26} />
            </button>
          </div>

          <ul className="mobile-nav-links">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/products" 
                className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                onClick={() => setIsOpen(false)}
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/about" 
                className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                onClick={() => setIsOpen(false)}
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/inquiry" 
                className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                onClick={() => setIsOpen(false)}
              >
                Inquiry
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => isActive ? 'mobile-nav-link active' : 'mobile-nav-link'}
                onClick={() => setIsOpen(false)}
              >
                Contact
              </NavLink>
            </li>
          </ul>

          <div className="mobile-drawer-footer">
            <a href="tel:+917041957994" className="mobile-phone-link">
              <div className="phone-icon-box">
                <Phone size={18} className="phone-icon" />
              </div>
              <div>
                <p>Call Us For Requirement</p>
                <strong>+91 70419 57994</strong>
              </div>
            </a>
            <Link 
              to="/inquiry" 
              className="btn btn-primary w-full text-center"
              onClick={() => setIsOpen(false)}
            >
              Request Quote <ArrowUpRight size={16} className="arrow-icon" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
