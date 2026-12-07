import { Link } from 'react-router-dom';
import { 
  Target, 
  Compass, 
  Building2, 
  CheckCircle2, 
  ShieldCheck, 
  Phone, 
  ArrowUpRight, 
  ArrowRight, 
  Sparkles, 
  HeartHandshake, 
  Layers, 
  Hammer, 
  Boxes
} from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <div className="about-page page-wrapper animate-fade-in">
      {/* 1. Page Header */}
      <section className="about-header-section">
        <div className="container">
          <div className="about-header-badge">
            <Sparkles size={14} />
            <span>ESTABLISHED IN 2016</span>
          </div>
          <h1 className="about-main-title">About Nirma Traders</h1>
          <p className="about-tagline">
            Building Trust. Supplying Quality. Supporting Every Construction Need.
          </p>
          <div className="about-header-desc-box">
            <p>
              Established in 2016, <strong>Nirma Traders</strong> is a trusted name in the construction materials supply industry, committed to supporting builders, contractors, developers and businesses with a wide range of building materials and construction essentials.
            </p>
            <p>
              With a vision to simplify construction material sourcing, we bring together multiple product categories under one roof. From cement and concrete products to bricks, AAC blocks, scaffolding, and shuttering materials, we strive to provide solutions for diverse construction requirements.
            </p>
            <p className="about-trust-statement">
              Over the years, our focus has remained on building strong customer relationships through trust, dedication and dependable service.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Our Journey Section */}
      <section className="section-padding about-journey-section">
        <div className="container">
          <div className="grid-2 journey-grid">
            <div className="journey-left">
              <span className="section-rw-tag">OUR BACKGROUND</span>
              <h2 className="section-rw-title">Our Journey</h2>
              <div className="journey-text-content">
                <p>
                  Since our establishment in 2016, <strong>Nirma Traders</strong> has continuously worked towards understanding the changing requirements of the construction industry.
                </p>
                <p>
                  What started with a vision to serve construction material needs has grown into a broader product offering covering essential building materials, structural support products and related supplies.
                </p>
                <div className="journey-quote-box">
                  <p>
                    "We believe that every successful construction project begins with the right materials and a reliable supply partner."
                  </p>
                </div>
              </div>

              {/* Journey Highlights Row */}
              <div className="journey-stats-row">
                <div className="j-stat">
                  <strong className="j-stat-num">2016</strong>
                  <span className="j-stat-lbl">Year Founded</span>
                </div>
                <div className="j-stat-sep"></div>
                <div className="j-stat">
                  <strong className="j-stat-num text-red">3+</strong>
                  <span className="j-stat-lbl">Core Categories</span>
                </div>
                <div className="j-stat-sep"></div>
                <div className="j-stat">
                  <strong className="j-stat-num">100%</strong>
                  <span className="j-stat-lbl">Reliable Sourcing</span>
                </div>
              </div>
            </div>

            <div className="journey-right">
              <div className="journey-image-wrapper">
                <img 
                  src="/about_company.jpg" 
                  alt="Nirma Traders Material Depot & Scaffolding Yard" 
                  className="journey-company-img" 
                />
                <div className="journey-image-overlay"></div>
                <div className="journey-floating-badge">
                  <ShieldCheck size={16} />
                  <div>
                    <strong>Trusted Since 2016</strong>
                    <span>Dahej &amp; Across Gujarat</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. What We Do Section */}
      <section className="section-padding section-bg-alt about-what-we-do-section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-rw-tag">COMPREHENSIVE PRODUCT RANGE</span>
            <h2 className="section-rw-title">What We Do</h2>
            <p className="section-desc" style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
              At Nirma Traders, we aim to make construction material sourcing simple, convenient and reliable.
            </p>
          </div>

          <div className="about-categories-grid">
            {/* Category 1 */}
            <div className="about-cat-card">
              <div className="about-cat-icon red-icon">
                <Boxes size={24} />
              </div>
              <h3 className="about-cat-title">Cement &amp; Concrete</h3>
              <p className="about-cat-desc">
                OPC, PPC, Slag Cement and Bulk Cement.
              </p>
              <Link to="/products?category=cement-concrete" className="about-cat-link">
                View Cement Range <ArrowRight size={14} />
              </Link>
            </div>

            {/* Category 2 */}
            <div className="about-cat-card">
              <div className="about-cat-icon red-icon">
                <Layers size={24} />
              </div>
              <h3 className="about-cat-title">Bricks &amp; AAC Blocks</h3>
              <p className="about-cat-desc">
                Fly Ash Bricks, Red Clay Bricks, Solid Concrete Blocks and Lightweight AAC Blocks.
              </p>
              <Link to="/products?category=bricks-blocks" className="about-cat-link">
                View Masonry Range <ArrowRight size={14} />
              </Link>
            </div>

            {/* Category 3 */}
            <div className="about-cat-card">
              <div className="about-cat-icon red-icon">
                <Hammer size={24} />
              </div>
              <h3 className="about-cat-title">Shuttering &amp; Scaffolding</h3>
              <p className="about-cat-desc">
                Cuplock Systems, H-Frames, Plywood, Steel Plates, Props and Jacks.
              </p>
              <Link to="/products?category=shuttering-scaffolding" className="about-cat-link">
                View Scaffolding Range <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="about-applications-note">
            <Building2 size={20} className="app-note-icon" />
            <p>
              Whether it is a <strong>residential building</strong>, <strong>commercial development</strong> or <strong>industrial construction project</strong>, we aim to support different requirements with suitable product options.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Vision & Mission Section */}
      <section className="section-padding about-mv-section">
        <div className="container">
          <div className="grid-2 mv-cards-grid">
            {/* Vision Card */}
            <div className="mv-modern-card">
              <div className="mv-modern-icon-box">
                <Compass size={32} />
              </div>
              <span className="mv-pill-tag">OUR DIRECTION</span>
              <h3 className="mv-modern-title">Our Vision</h3>
              <p className="mv-modern-desc">
                To become a dependable destination for construction materials by continuously expanding our product range, strengthening business relationships and making material sourcing easier for every customer.
              </p>
            </div>

            {/* Mission Card */}
            <div className="mv-modern-card">
              <div className="mv-modern-icon-box">
                <Target size={32} />
              </div>
              <span className="mv-pill-tag">OUR PURPOSE</span>
              <h3 className="mv-modern-title">Our Mission</h3>
              <p className="mv-modern-desc">
                To deliver convenient access to essential construction materials through customer-focused service, reliable product sourcing and long-term business relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Commitment Section */}
      <section className="section-padding section-bg-alt about-commitment-section">
        <div className="container">
          <div className="commitment-card">
            <div className="commitment-header">
              <div className="commitment-badge">
                <HeartHandshake size={16} />
                <span>CUSTOMER-FIRST PROMISE</span>
              </div>
              <h2 className="commitment-title">Our Commitment</h2>
            </div>

            <div className="commitment-body">
              <p className="commitment-lead">
                At Nirma Traders, we understand that construction projects depend on the right materials, timely planning and dependable suppliers.
              </p>
              <p className="commitment-para">
                Our commitment is to continuously explore every possible way to fulfil our customers' construction material requirements while maintaining a service-oriented approach.
              </p>
              <div className="commitment-highlight-box">
                <CheckCircle2 size={22} className="commit-check-icon" />
                <strong>We don't just aim to supply materials; we aim to become a reliable part of your construction journey.</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Let's Build Together (CTA) */}
      <section className="section-padding about-cta-section">
        <div className="container">
          <div className="about-cta-card">
            <div className="about-cta-content">
              <span className="cta-badge">PARTNER WITH US</span>
              <h2 className="about-cta-title">Let's Build Together</h2>
              <p className="about-cta-desc">
                Whether you are a builder, contractor, developer, business owner or an individual planning a construction project, Nirma Traders is here to understand your requirements.
              </p>
              <div className="about-cta-partner-pill">
                <ShieldCheck size={16} />
                <span>Nirma Traders – Your Construction Material Partner Since 2016.</span>
              </div>
              <p className="about-cta-subdesc">
                Get in touch with us today and let us help you find the right materials for your next project.
              </p>

              <div className="about-cta-actions">
                <Link to="/contact" className="about-btn-primary">
                  Contact Sales Desk <ArrowUpRight size={18} />
                </Link>
                <Link to="/inquiry" className="about-btn-glass">
                  Request Material Quote <ArrowRight size={18} />
                </Link>
                <a href="tel:+917041957994" className="about-call-link">
                  <Phone size={16} />
                  <span>+91 70419 57994</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
