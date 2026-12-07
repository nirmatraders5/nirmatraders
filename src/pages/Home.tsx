import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Factory,
  Truck,
  CheckCircle2,
  ChevronRight,
  Package,
  ArrowRight,
  Boxes,
  Award,
  HeartHandshake,
  Home as HomeIcon,
  Building,
  HardHat,
  Briefcase,
  MapPin,
  MessageSquare,
  Layers,
  Hammer,
  Store,
  Sparkles,
  Phone
} from 'lucide-react';
import { getProducts, type Product } from '../utils/productService';
import { supabase } from '../supabaseClient';
import './Home.css';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      try {
        const list = await getProducts();
        if (isMounted) {
          setProducts(list.filter(p => p.isActive));
          setIsLoadingProducts(false);
        }
      } catch (err) {
        console.error('Failed to load products on Home:', err);
        if (isMounted) setIsLoadingProducts(false);
      }
    }
    load();

    const handleStorage = () => load();
    window.addEventListener('storage', handleStorage);

    const realtimeChannel = supabase
      .channel('nirma_products_live_sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        getProducts().then(list => {
          if (isMounted) setProducts(list.filter(p => p.isActive));
        });
      })
      .subscribe();

    return () => {
      isMounted = false;
      window.removeEventListener('storage', handleStorage);
      supabase.removeChannel(realtimeChannel);
    };
  }, []);

  return (
    <div className="home-modern-page animate-fade-in">
      {/* 1. HERO SECTION (2-Column Architectural Red & White Layout from Screenshot) */}
      <section className="hero-rw-section">
        <div className="container hero-rw-grid">
          {/* Left Column: Bold High-Contrast Architectural Typography */}
          <div className="hero-rw-left">
            <div className="hero-rw-brand-pill">
              <span className="hero-rw-dot"></span>
              NIRMA TRADERS • DAHEJ
            </div>

            <h1 className="hero-rw-heading">
              SUPPLYING.<br />
              <span className="text-red">BUILDING.</span><br />
              DELIVERING.
            </h1>

            <p className="hero-rw-lead">
              Wholesale construction &amp; building material supplier in Dahej. Certified Cement, Bricks, AAC Blocks, Scaffolding, and Timber.
            </p>

            {/* High-Contrast Stats Metrics Row */}
            <div className="hero-rw-stats-row">
              <div className="hero-rw-stat-item">
                <span className="hero-rw-stat-num">2016</span>
                <span className="hero-rw-stat-lbl">Trusted Since</span>
              </div>
              <div className="hero-rw-stat-sep"></div>
              <div className="hero-rw-stat-item">
                <span className="hero-rw-stat-num text-red">500+</span>
                <span className="hero-rw-stat-lbl">Projects Supplied</span>
              </div>
              <div className="hero-rw-stat-sep"></div>
              <div className="hero-rw-stat-item">
                <span className="hero-rw-stat-num">100%</span>
                <span className="hero-rw-stat-lbl">Fleet Delivery</span>
              </div>
            </div>

            {/* Chamfered Location Card (Matching Reference Bottom-Left Card) */}
            <div className="hero-rw-depot-card">
              <div className="hero-rw-depot-icon">
                <MapPin size={22} />
              </div>
              <div className="hero-rw-depot-info">
                <span className="hero-rw-depot-badge">Central Depot &amp; Yard</span>
                <strong className="hero-rw-depot-address">At Jolva Chowkdi, Near Sanskar Avenue, Dahej</strong>
              </div>
              <Link to="/contact" className="hero-rw-depot-link" title="Open Map">
                <ArrowUpRight size={18} />
              </Link>
            </div>

            {/* Action Buttons */}
            <div className="hero-rw-actions">
              <Link to="/inquiry" className="btn btn-primary hero-btn-red">
                Request Material Quote <ArrowUpRight size={18} />
              </Link>
              <Link to="/products" className="btn btn-secondary hero-btn-white">
                Explore Catalog
              </Link>
            </div>
          </div>

          {/* Right Column: Natural Architectural Photo (Without Harsh Border Box, Soft Subtle Elegance) */}
          <div className="hero-rw-right">
            <div className="hero-rw-photo-showcase">
              {/* Floating Top-Left Location Badge */}
              <div className="showcase-floating-card top-left-card">
                <div className="floating-card-icon red-pulse">
                  <MapPin size={16} />
                </div>
                <div className="floating-card-text">
                  <span className="floating-card-tag">CENTRAL DEPOT</span>
                  <strong className="floating-card-name">Jolva Chowkdi, Dahej</strong>
                </div>
                <Link to="/contact" className="floating-card-arrow" title="View Depot">
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {/* Floating Top-Right Phone Pill */}
              <a href="tel:+917041957994" className="showcase-floating-pill top-right-pill">
                <Phone size={14} />
                <span>+91 70419 57994</span>
              </a>

              {/* Floating Vertical Contact/Social Pill on Left Edge */}
              <div className="showcase-vertical-pill">
                <a href="https://wa.me/917041957994?text=Hello%20Nirma%20Traders" target="_blank" rel="noreferrer" title="WhatsApp" className="vert-icon">
                  <MessageSquare size={16} />
                </a>
                <a href="tel:+917041957994" title="Call Sales" className="vert-icon">
                  <Phone size={16} />
                </a>
                <Link to="/contact" title="Location Map" className="vert-icon">
                  <MapPin size={16} />
                </Link>
              </div>

              {/* Seamless Architectural Photo - Organic Chamfered Shape, No Heavy Border Box */}
              <div className="hero-photo-container">
                <img 
                  src="/hero_nirma_traders.jpg" 
                  alt="Nirma Traders Commercial Depot & Office" 
                  className="hero-office-photo"
                />
                <div className="hero-photo-soft-blend"></div>
              </div>

              {/* Floating Bottom-Right Fleet Dispatch Card */}
              <div className="showcase-floating-card bottom-right-card">
                <div className="floating-card-icon">
                  <Truck size={16} />
                </div>
                <div className="floating-card-text">
                  <span className="floating-card-tag">FLEET DISPATCH</span>
                  <strong className="floating-card-name">Daily Direct Delivery</strong>
                </div>
                <Link to="/contact" className="floating-card-arrow" title="View Fleet">
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {/* Bottom Subtle Pill Button */}
              <Link to="/products" className="btn btn-primary hero-photo-cta-pill">
                Explore Catalog <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED MATERIALS CATALOG MARQUEE (Continuous Infinite Product Stream) */}
      <section className="home-products-section">
        <div className="container">
          <div className="home-products-header">
            <div>
              <div className="section-rw-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Package size={15} /> VERIFIED CONSTRUCTION CATALOG
              </div>
              <h2 className="section-rw-title" style={{ margin: 0 }}>
                Featured Supply <span className="text-red">Materials</span>
              </h2>
            </div>
            <Link to="/products" className="btn btn-secondary home-products-view-all">
              Explore All Materials <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Continuous Products Marquee Track */}
        <div className="products-marquee-container" style={{ marginTop: '1.5rem' }}>
          <div className="products-marquee-fade-left"></div>
          <div className="products-marquee-track">
            {isLoadingProducts ? (
              [1, 2, 3, 4, 5].map((sk) => (
                <div key={`sk-${sk}`} className="home-product-card skeleton-card">
                  <div className="home-product-img-box skeleton-box"></div>
                </div>
              ))
            ) : (
              <>
                {[...products, ...products].map((prod, idx) => (
                  <div key={`prod-marquee-${prod.id || idx}-${idx}`} className="home-product-card">
                    <div className="home-product-img-box">
                      <img
                        src={prod.image || '/products/prod_cement.jpg'}
                        alt={prod.name}
                        className="home-product-img"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/products/prod_cement.jpg';
                        }}
                      />
                      <div className="home-product-cat-badge">
                        {prod.category.replace('-', ' ').toUpperCase()}
                      </div>
                      {prod.measurement && (
                        <div className="home-product-unit-badge">
                          Per {prod.measurement.toUpperCase()}
                        </div>
                      )}
                    </div>

                    <div className="home-product-body">
                      <div className="home-product-subcat">{prod.subcategory}</div>
                      <h3 className="home-product-title" title={prod.name}>
                        {prod.name}
                      </h3>
                      <p className="home-product-desc">
                        {prod.description}
                      </p>

                      <div className="home-product-meta">
                        {prod.moq > 0 && (
                          <span className="home-product-pill">
                            MOQ: <strong>{prod.moq} {prod.measurement?.toUpperCase() || ''}</strong>
                          </span>
                        )}
                        {prod.hsn && (
                          <span className="home-product-pill">
                            HSN: <strong>{prod.hsn}</strong>
                          </span>
                        )}
                      </div>

                      <div className="home-product-footer">
                        <Link
                          to={`/inquiry?product=${encodeURIComponent(prod.name)}`}
                          className="btn btn-primary btn-sm home-product-inq-btn"
                        >
                          Inquire Rate <ArrowUpRight size={14} />
                        </Link>
                        <Link
                          to={`/products?category=${encodeURIComponent(prod.category)}`}
                          className="home-product-details-link"
                        >
                          Details <ChevronRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
          <div className="products-marquee-fade-right"></div>
        </div>
      </section>

      {/* 3. SECTION: WHOLESALE DEPOT & STOCKYARD (Moved Niche - Full 4-Column Table View) */}
      <section className="wholesale-depot-rw-section">
        <div className="container">
          <div className="wholesale-depot-card">
            {/* Red Architectural Header */}
            <div className="wholesale-depot-header">
              <div className="wholesale-header-left">
                <span className="wholesale-tag">WHOLESALE SUPPLY HUB</span>
                <h2 className="wholesale-title">Wholesale Depot &amp; Stockyard</h2>
                <p className="wholesale-subtitle">Direct site dispatch for certified construction and building materials across Dahej.</p>
              </div>
              <div className="wholesale-header-badge">
                <span className="live-ping-dot"></span>
                <span>CENTRAL STOCKYARD</span>
              </div>
            </div>

            {/* 4 Materials Table/Blocks */}
            <div className="wholesale-blocks-grid">
              <div className="wholesale-block-item">
                <div className="block-icon-wrap red-icon">
                  <Boxes size={22} />
                </div>
                <div className="block-text-wrap">
                  <strong className="block-name">Cement &amp; Aggregates</strong>
                  <span className="block-sub">OPC, PPC, Slag &amp; Bulk Rake Supplies</span>
                </div>
              </div>

              <div className="wholesale-block-item">
                <div className="block-icon-wrap red-icon">
                  <Layers size={22} />
                </div>
                <div className="block-text-wrap">
                  <strong className="block-name">Bricks &amp; AAC Blocks</strong>
                  <span className="block-sub">Fly Ash, Red Clay &amp; Light AAC</span>
                </div>
              </div>

              <div className="wholesale-block-item">
                <div className="block-icon-wrap red-icon">
                  <Hammer size={22} />
                </div>
                <div className="block-text-wrap">
                  <strong className="block-name">Scaffolding Systems</strong>
                  <span className="block-sub">Cuplock, H-Frames &amp; Shuttering Plates</span>
                </div>
              </div>

              <div className="wholesale-block-item">
                <div className="block-icon-wrap red-icon">
                  <Store size={22} />
                </div>
                <div className="block-text-wrap">
                  <strong className="block-name">Timber &amp; 2nd-Hand</strong>
                  <span className="block-sub">Wood Materials, Reusable Plywood &amp; Farmas</span>
                </div>
              </div>
            </div>

            {/* Status & Quick Action Strip */}
            <div className="wholesale-depot-footer">
              <div className="status-indicator">
                <span className="status-ping"></span>
                <span>Daily Dispatch Ready • Certified Materials • Bulk Wholesale Rates</span>
              </div>
              <div className="wholesale-footer-actions">
                <a 
                  href="https://wa.me/917041957994?text=Hello%20Nirma%20Traders,%20I%20have%20an%20inquiry." 
                  target="_blank" 
                  rel="noreferrer" 
                  className="wholesale-wa-btn"
                >
                  <MessageSquare size={16} />
                  <span>WhatsApp: +91 70419 57994</span>
                </a>
                <Link to="/products" className="btn btn-primary btn-sm wholesale-catalog-btn">
                  Explore Full Catalog <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SECTION: LET'S BUILD A STRONGER FUTURE TOGETHER (High-Contrast Red & White Cluster) */}
      <section className="cluster-rw-section">
        <div className="container">
          <div className="cluster-rw-header text-center">
            <div className="cluster-rw-badge">
              <span className="badge-red-dot"></span>
              NIRMA TRADERS
            </div>
            <h2 className="cluster-rw-title">
              LET'S BUILD A STRONGER FUTURE <span className="text-red">TOGETHER</span>
            </h2>
            <p className="cluster-rw-sub">
              Supplying certified construction materials for landmarks, residential complexes, infrastructure, and heavy industrial plants.
            </p>
          </div>

          <div className="cluster-rw-cards-grid">
            {/* Card 1: Residential */}
            <div className="cluster-rw-card">
              <div className="cluster-card-head">
                <span className="cluster-tag">Sector 01</span>
                <span className="cluster-arrow"><ArrowUpRight size={16} /></span>
              </div>
              <div className="cluster-icon-box">
                <HomeIcon size={26} />
              </div>
              <h4 className="cluster-card-title">Residential Construction</h4>
              <p className="cluster-card-text">Houses, villas, private residences, and modern residential townships.</p>
              <Link to="/products?category=cement-concrete" className="cluster-card-link">
                View Materials <ChevronRight size={14} />
              </Link>
            </div>

            {/* Card 2: Commercial */}
            <div className="cluster-rw-card">
              <div className="cluster-card-head">
                <span className="cluster-tag">Sector 02</span>
                <span className="cluster-arrow"><ArrowUpRight size={16} /></span>
              </div>
              <div className="cluster-icon-box">
                <Building size={26} />
              </div>
              <h4 className="cluster-card-title">Commercial Complexes</h4>
              <p className="cluster-card-text">Retail complexes, corporate offices, institutional structures, and shopping malls.</p>
              <Link to="/products?category=bricks-blocks" className="cluster-card-link">
                View Materials <ChevronRight size={14} />
              </Link>
            </div>

            {/* Card 3: Industrial */}
            <div className="cluster-rw-card">
              <div className="cluster-card-head">
                <span className="cluster-tag">Sector 03</span>
                <span className="cluster-arrow"><ArrowUpRight size={16} /></span>
              </div>
              <div className="cluster-icon-box">
                <Factory size={26} />
              </div>
              <h4 className="cluster-card-title">Industrial Facilities</h4>
              <p className="cluster-card-text">Manufacturing plants, logistics warehouses, and heavy industrial sheds.</p>
              <Link to="/products?category=shuttering-scaffolding" className="cluster-card-link">
                View Materials <ChevronRight size={14} />
              </Link>
            </div>

            {/* Card 4: Infrastructure */}
            <div className="cluster-rw-card">
              <div className="cluster-card-head">
                <span className="cluster-tag">Sector 04</span>
                <span className="cluster-arrow"><ArrowUpRight size={16} /></span>
              </div>
              <div className="cluster-icon-box">
                <Briefcase size={26} />
              </div>
              <h4 className="cluster-card-title">Infrastructure Works</h4>
              <p className="cluster-card-text">Highways, roads, drainage works, structural civil foundations, and bridges.</p>
              <Link to="/products?category=cement-concrete" className="cluster-card-link">
                View Materials <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION: WHAT WE SUPPLY (5 CATEGORIES with High-Contrast Red & White Cards from Screenshot) */}
      <section id="what-we-supply" className="services-rw-section">
        <div className="container">
          <div className="services-rw-header text-center">
            <span className="section-rw-tag">OUR SUPPLY SPECTRUM</span>
            <h2 className="section-rw-title">
              WHAT WE <span className="text-red">SUPPLY</span>
            </h2>
            <p className="section-rw-desc mx-auto">
              5 comprehensive categories of certified construction and building materials under one roof.
            </p>
          </div>

          <div className="services-rw-masonry">
            {/* 1. Cement & Concrete (Clean Pure White Card) */}
            <div className="service-rw-card card-white">
              <div className="service-rw-header">
                <div className="service-rw-number">01</div>
                <span className="service-rw-badge">HEAVY CONSTRUCTION</span>
              </div>
              <h3 className="service-rw-title">Cement &amp; Concrete</h3>
              <p className="service-rw-p">
                Premium structural grade cement solutions for durable foundation &amp; commercial structures.
              </p>
              <ul className="service-rw-list">
                <li><CheckCircle2 size={16} className="rw-check-red" /> OPC, PPC &amp; Slag Cement</li>
                <li><CheckCircle2 size={16} className="rw-check-red" /> Bulk Cement Supply</li>
                <li><CheckCircle2 size={16} className="rw-check-red" /> Cement for Heavy Structures</li>
              </ul>
              <div className="service-rw-footer">
                <Link to="/products?category=cement-concrete" className="btn btn-primary rw-btn">
                  Inquire Cement Rate <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* 2. Bricks & AAC Blocks (SOLID RED CARD - Exactly as in Reference Screenshot) */}
            <div className="service-rw-card card-solid-red">
              <div className="service-rw-header">
                <div className="service-rw-number text-white-glow">02</div>
                <span className="service-rw-badge badge-white">WALLING SOLUTIONS</span>
              </div>
              <h3 className="service-rw-title text-white">Bricks &amp; AAC Blocks</h3>
              <p className="service-rw-p text-white-opacity">
                High-strength masonry bricks and lightweight thermal-insulated AAC blocks for rapid building.
              </p>
              <ul className="service-rw-list list-white">
                <li><CheckCircle2 size={16} color="#ffffff" /> Fly Ash Bricks</li>
                <li><CheckCircle2 size={16} color="#ffffff" /> Red Clay Bricks</li>
                <li><CheckCircle2 size={16} color="#ffffff" /> Solid Concrete Blocks</li>
                <li><CheckCircle2 size={16} color="#ffffff" /> Lightweight AAC Blocks</li>
              </ul>
              <div className="service-rw-footer">
                <Link to="/products?category=bricks-blocks" className="btn btn-white rw-btn">
                  View Bricks &amp; Blocks <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* 3. Shuttering & Scaffolding (SOLID RED CARD - Exactly as in Reference Screenshot) */}
            <div className="service-rw-card card-solid-red">
              <div className="service-rw-header">
                <div className="service-rw-number text-white-glow">03</div>
                <span className="service-rw-badge badge-white">FORMWORK &amp; RENTAL</span>
              </div>
              <h3 className="service-rw-title text-white">Shuttering &amp; Scaffolding</h3>
              <p className="service-rw-p text-white-opacity">
                Certified heavy-load steel scaffolding systems, cuplock sets, and shuttering plates on rental.
              </p>
              <ul className="service-rw-list list-white">
                <li><CheckCircle2 size={16} color="#ffffff" /> Cuplock Scaffolding</li>
                <li><CheckCircle2 size={16} color="#ffffff" /> H-Frames &amp; Steel Plates</li>
                <li><CheckCircle2 size={16} color="#ffffff" /> Shuttering Plywood</li>
                <li><CheckCircle2 size={16} color="#ffffff" /> Props &amp; Jacks on Rental</li>
              </ul>
              <div className="service-rw-footer">
                <Link to="/products?category=shuttering-scaffolding" className="btn btn-white rw-btn">
                  View Scaffolding Range <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* 4. Furniture & Timber (Clean Pure White Card) */}
            <div className="service-rw-card card-white">
              <div className="service-rw-header">
                <div className="service-rw-number">04</div>
                <span className="service-rw-badge">STRUCTURAL WOOD</span>
              </div>
              <h3 className="service-rw-title">Furniture &amp; Timber</h3>
              <p className="service-rw-p">
                Quality construction timber, hardwood lumber, and furniture wood materials for contractors.
              </p>
              <ul className="service-rw-list">
                <li><CheckCircle2 size={16} className="rw-check-red" /> Furniture Products</li>
                <li><CheckCircle2 size={16} className="rw-check-red" /> Timber Wood</li>
                <li><CheckCircle2 size={16} className="rw-check-red" /> Construction Wood Materials</li>
              </ul>
              <div className="service-rw-footer">
                <Link to="/products?category=furniture-timber" className="btn btn-primary rw-btn">
                  Inquire Timber Rate <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* 5. Cement Articles & Second-Hand Materials (SOLID RED CARD) */}
            <div className="service-rw-card card-solid-red card-span-2">
              <div className="service-rw-header">
                <div className="service-rw-number text-white-glow">05</div>
                <span className="service-rw-badge badge-white">PRECAST &amp; REUSABLE</span>
              </div>
              <h3 className="service-rw-title text-white">5. Cement Articles &amp; Second-Hand Materials</h3>
              <p className="service-rw-p text-white-opacity">
                Cost-effective precast cement articles, quality second-hand shuttering plywood, and robust plywood farma modules for smart site execution.
              </p>
              <ul className="service-rw-list list-white list-3-col">
                <li><CheckCircle2 size={16} color="#ffffff" /> Cement Articles</li>
                <li><CheckCircle2 size={16} color="#ffffff" /> Second-Hand Plywood</li>
                <li><CheckCircle2 size={16} color="#ffffff" /> Plywood Farma (Shuttering Materials)</li>
              </ul>
              <div className="service-rw-footer">
                <Link to="/products?category=cement-articles" className="btn btn-white rw-btn">
                  View Cement Articles &amp; Materials <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECTION: WHY CHOOSE NIRMA TRADERS? (The 5 Core Points in High-Contrast Cards) */}
      <section className="why-rw-section">
        <div className="container">
          <div className="why-rw-header text-center">
            <span className="section-rw-tag">2. CORE STRENGTHS</span>
            <h2 className="section-rw-title">
              WHY CHOOSE <span className="text-red">NIRMA TRADERS?</span>
            </h2>
            <p className="section-rw-desc mx-auto">
              We align our business around consistency, honest customer communication, and long-term project partnerships.
            </p>
          </div>

          <div className="why-rw-grid">
            {/* Point 1 */}
            <div className="why-rw-card">
              <div className="why-rw-top">
                <span className="why-rw-num">01</span>
                <Award size={22} className="why-rw-icon" />
              </div>
              <h3 className="why-rw-card-title">Trusted Since 2016</h3>
              <p className="why-rw-card-p">
                Building long-term relationships through trust and reliability. Over 8+ years of dedicated service to builders, engineers, and contractors.
              </p>
            </div>

            {/* Point 2 */}
            <div className="why-rw-card">
              <div className="why-rw-top">
                <span className="why-rw-num">02</span>
                <Boxes size={22} className="why-rw-icon" />
              </div>
              <h3 className="why-rw-card-title">Wide Product Range</h3>
              <p className="why-rw-card-p">
                Multiple construction materials available under one roof. Save time and procurement hassles with unified supply from foundation to roof.
              </p>
            </div>

            {/* Point 3 */}
            <div className="why-rw-card">
              <div className="why-rw-top">
                <span className="why-rw-num">03</span>
                <Truck size={22} className="why-rw-icon" />
              </div>
              <h3 className="why-rw-card-title">Reliable Supply</h3>
              <p className="why-rw-card-p">
                Committed to fulfilling diverse construction material requirements with steady stock availability and prompt logistics directly to your site.
              </p>
            </div>

            {/* Point 4 */}
            <div className="why-rw-card">
              <div className="why-rw-top">
                <span className="why-rw-num">04</span>
                <HeartHandshake size={22} className="why-rw-icon" />
              </div>
              <h3 className="why-rw-card-title">Customer-Focused Service</h3>
              <p className="why-rw-card-p">
                Understanding customer needs and providing suitable solutions. Flexible order sizes, custom cut materials, and transparent wholesale pricing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECTION: INDUSTRIES WE SERVE (5 Sectors in High-Contrast Cards) */}
      <section className="industries-rw-section">
        <div className="container">
          <div className="industries-rw-header text-center">
            <span className="section-rw-tag">3. SECTORS SUPPORTED</span>
            <h2 className="section-rw-title">
              INDUSTRIES WE <span className="text-red">SERVE</span>
            </h2>
            <p className="section-rw-desc mx-auto">
              We cater to diverse construction segments with tailored grade recommendations and dedicated dispatch coordination.
            </p>
          </div>

          <div className="industries-rw-grid">
            {/* 1. Residential */}
            <div className="industry-rw-card">
              <div className="industry-rw-icon-box">
                <HomeIcon size={24} />
              </div>
              <h4 className="industry-rw-name">Residential Construction</h4>
              <p className="industry-rw-desc">Houses, villas, apartments and modern residential townships.</p>
            </div>

            {/* 2. Commercial */}
            <div className="industry-rw-card">
              <div className="industry-rw-icon-box">
                <Building size={24} />
              </div>
              <h4 className="industry-rw-name">Commercial Construction</h4>
              <p className="industry-rw-desc">Offices, retail shops, shopping malls and commercial complexes.</p>
            </div>

            {/* 3. Industrial */}
            <div className="industry-rw-card">
              <div className="industry-rw-icon-box">
                <Factory size={24} />
              </div>
              <h4 className="industry-rw-name">Industrial Construction</h4>
              <p className="industry-rw-desc">Factories, industrial warehouses, heavy plants &amp; sheds.</p>
            </div>

            {/* 4. Infrastructure */}
            <div className="industry-rw-card">
              <div className="industry-rw-icon-box">
                <Briefcase size={24} />
              </div>
              <h4 className="industry-rw-name">Infrastructure Projects</h4>
              <p className="industry-rw-desc">Highways, roads, culverts, structural works &amp; civil projects.</p>
            </div>

            {/* 5. Contractors & Builders */}
            <div className="industry-rw-card">
              <div className="industry-rw-icon-box">
                <HardHat size={24} />
              </div>
              <h4 className="industry-rw-name">Contractors &amp; Builders</h4>
              <p className="industry-rw-desc">Civil engineering contractors, developers &amp; site managers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GRAND BOTTOM SPLIT CARD (Solid Red & Clean White - 100% Readable) */}
      <section className="grand-rw-bottom-section">
        <div className="container">
          <div className="grand-rw-split-card">
            {/* Left Content Area (Pure White Canvas with Dark Crisp Text) */}
            <div className="grand-rw-left">
              <span className="grand-rw-tag">DIRECT YARD PROCUREMENT</span>
              <h2 className="grand-rw-title">
                OPEN THE DOOR TO YOUR NEXT <span className="text-red">PROJECT</span>
              </h2>
              <p className="grand-rw-desc">
                From foundation cement and walling blocks to scaffolding and timber materials, Nirma Traders guarantees prompt delivery, competitive wholesale rates, and verified grade certifications.
              </p>
              <div className="grand-rw-buttons">
                <Link to="/contact" className="btn btn-primary grand-btn-red">
                  Contact Sales Desk <ArrowUpRight size={18} />
                </Link>
                <Link to="/products" className="btn btn-secondary grand-btn-white">
                  Explore Full Catalog
                </Link>
              </div>
            </div>

            {/* Right Architectural Panel in Solid Red with Pure White Text */}
            <div className="grand-rw-right">
              <div className="grand-red-feature-panel">
                <div className="grand-red-badge">
                  <Sparkles size={16} />
                  <span>NIRMA GUARANTEE</span>
                </div>
                <h3 className="grand-red-heading">Wholesale Pricing &amp; Reliable Dispatch</h3>
                <ul className="grand-red-list">
                  <li><CheckCircle2 size={18} color="#ffffff" /> Certified ISI &amp; BIS Compliant Supplies</li>
                  <li><CheckCircle2 size={18} color="#ffffff" /> Complete Scaffolding &amp; Shuttering Rentals</li>
                  <li><CheckCircle2 size={18} color="#ffffff" /> On-Time Fleet Dispatch to Your Site</li>
                </ul>
                <div className="grand-red-hotline">
                  <span className="hotline-lbl">SALES &amp; QUOTE HOTLINE</span>
                  <a href="tel:+917041957994" className="hotline-num">+91 70419 57994</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
