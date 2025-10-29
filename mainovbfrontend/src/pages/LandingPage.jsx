import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    // Professional vehicle images from Unsplash
    const heroImageUrl = 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
    
    // Hero section styles with professional gradient
    const heroStyle = {
        background: `linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-light) 100%)`,
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden'
    };

    // Header styles for landing page
    const headerStyle = {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '3px solid var(--primary-light)',
        boxShadow: '0 2px 20px rgba(117, 70, 65, 0.1)'
    };

    // Features section styles
    const featuresStyle = {
        backgroundColor: 'var(--cream)',
        padding: '80px 0'
    };

    // Vehicle showcase styles
    const vehicleShowcaseStyle = {
        backgroundColor: 'var(--white)',
        padding: '80px 0'
    };

    const scrollContainerStyle = {
        display: 'flex',
        flexWrap: 'nowrap',
        overflowX: 'auto',
        padding: '20px 0',
        gap: '32px',
        scrollbarWidth: 'thin',
        scrollbarColor: 'var(--primary-light) var(--cream)'
    };

    const cardWrapperStyle = {
        flex: '0 0 320px'
    };

    // Updated professional card styling
    const cardStyle = {
        backgroundColor: 'var(--white)',
        border: '1px solid var(--border-light)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px var(--shadow)',
        transition: 'all 0.4s ease',
        height: '100%'
    };

    const vehicles = [
        { 
            name: 'Luxury Sedan', 
            image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=870&-format&fit=cro',
            description: 'Premium comfort for business travel'
        },
        { 
            name: 'Compact SUV', 
            image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=870&auto-format&fit=crop',
            description: 'Perfect for family adventures'
        },
        { 
            name: 'Economy Car', 
            image: 'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=774&auto=format&fit=crop',
            description: 'Affordable and fuel-efficient'
        },
        { 
            name: 'Sports Coupe', 
            image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1474&auto=format&fit=crop',
            description: 'Thrilling performance experience'
        },
        { 
            name: 'Passenger Van', 
            image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=870&auto-format&fit=crop',
            description: 'Spacious group transportation'
        },
        { 
            name: 'Motorcycle', 
            image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=869&auto=format&fit=crop',
            description: 'Urban mobility solution'
        }
    ];

    const features = [
        {
            icon: '🚗',
            title: 'Wide Range of Vehicles',
            description: 'Choose from our extensive fleet of well-maintained vehicles'
        },
        {
            icon: '⚡',
            title: 'Instant Booking',
            description: 'Book your vehicle in minutes with our streamlined process'
        },
        {
            icon: '👥',
            title: 'Trusted by Thousands',
            description: 'Your journey, our trusted service.'
        },
        {
            icon: '💰',
            title: 'Best Prices',
            description: 'Competitive rates with no hidden fees'
        }
    ];

    return (
        <div className="d-flex flex-column">
            {/* Hero Section */}
            <div style={heroStyle}>
                {/* Navigation Header */}
                <header style={headerStyle} className="fixed-top">
                    <div className="container">
                        <nav className="navbar navbar-expand-lg navbar-light py-3">
                            <Link to="/" className="navbar-brand d-flex align-items-center">
                                <div className="me-2" style={{fontSize: '1.8rem'}}>🚗</div>
                                <span style={{fontSize: '1.8rem', fontWeight: '700', color: 'var(--primary-dark)'}}>ONLINE VEHICLE BOOKING SYSTEM</span>
                            </Link>
                            
                            <div className="navbar-nav ms-auto">
                                <div className="d-flex gap-3">
                                    <Link 
  to="/login" 
  className="btn btn-outline-primary px-4 py-2 rounded-pill fw-semibold"
  style={{
    transition: 'all 0.3s ease',
    '--bs-btn-active-bg': '#af5c43'
  }}
>
  Login
</Link>

                                   <Link 
  to="/register" 
  className="btn btn-primary px-4 py-2 rounded-pill fw-semibold"
  style={{
    transition: 'all 0.3s ease',
    '--bs-btn-active-bg': '#af5c43'
  }}
>
  Get Started
</Link>

                                </div>
                            </div>
                        </nav>
                    </div>
                </header>
                
                {/* Hero Content */}
                <div className="container" style={{marginTop: '120px'}}>
                    <div className="row align-items-center min-vh-100 py-5">
                        <div className="col-lg-6 text-white">
                            <div className="hero-content">
                                <h1 className="display-3 fw-bold mb-4" style={{color: 'var(--cream)', lineHeight: '1.2'}}>
                                    Your Perfect
                                    <br />
                                    <span style={{color: 'var(--white)'}}>Vehicle Awaits</span>
                                </h1>
                                <p className="lead mb-5" style={{color: 'var(--cream)', fontSize: '1.3rem', opacity: 0.9}}>
                                    Discover our premium fleet of vehicles and book your ideal ride in just a few clicks. 
                                    Experience convenience, quality, and reliability like never before.
                                </p>
                                <div className="d-flex gap-3">
                                    <Link 
                                        to="/register" 
                                        className="btn btn-lg px-5 py-3 rounded-pill fw-semibold"
                                        style={{
                                            backgroundColor: 'var(--cream)',
                                            borderColor: 'var(--cream)',
                                            color: 'var(--primary-dark)',
                                            fontSize: '1.1rem',
                                            transition: 'all 0.3s ease'
                                        }}
                                    >
                                        Start Booking
                                    </Link>
                                   
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="hero-image position-relative">
                                <img 
                                    src={heroImageUrl} 
                                    alt="Premium Vehicle Fleet" 
                                    className="img-fluid rounded-4 shadow-elegant"
                                    style={{
                                        borderRadius: '20px',
                                        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
                                    }}
                                />
                                {/* Floating stats cards */}
                                <div 
                                    className="position-absolute bg-white p-3 rounded-3 shadow-elegant"
                                    style={{top: '20px', right: '20px', minWidth: '160px'}}
                                >
                                    <h4 className="mb-1" style={{color: 'var(--primary-dark)'}}>500+</h4>
                                    <p className="mb-0 small" style={{color: 'var(--text-light)'}}>Vehicles Available</p>
                                </div>
                                <div 
                                    className="position-absolute bg-white p-3 rounded-3 shadow-elegant"
                                    style={{bottom: '20px', left: '20px', minWidth: '160px'}}
                                >
                                    <h4 className="mb-1" style={{color: 'var(--primary-dark)'}}>24/7</h4>
                                    <p className="mb-0 small" style={{color: 'var(--text-light)'}}>Customer Support</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <section style={featuresStyle}>
                <div className="container">
                    <div className="text-center mb-5">
                        <h2 className="display-5 fw-bold mb-3" style={{color: 'var(--primary-dark)'}}>Why Choose OVB?</h2>
                        <p className="lead" style={{color: 'var(--text-light)', maxWidth: '600px', margin: '0 auto'}}>
                            We're committed to providing the best vehicle booking experience with premium service and unmatched reliability.
                        </p>
                    </div>
                    <div className="row g-4">
                        {features.map((feature, index) => (
                            <div key={index} className="col-lg-3 col-md-6">
                                <div className="text-center p-4 h-100">
                                    <div 
                                        className="feature-icon mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle"
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            backgroundColor: 'var(--white)',
                                            fontSize: '2rem',
                                            boxShadow: '0 8px 24px var(--shadow)'
                                        }}
                                    >
                                        {feature.icon}
                                    </div>
                                    <h4 className="mb-3" style={{color: 'var(--primary-dark)'}}>{feature.title}</h4>
                                    <p style={{color: 'var(--text-light)'}}>{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Vehicle Showcase Section */}
            <section id="vehicles" style={vehicleShowcaseStyle}>
                <div className="container-fluid">
                    <div className="text-center mb-5">
                        <h2 className="display-5 fw-bold mb-3" style={{color: 'var(--primary-dark)'}}>Our Premium Fleet</h2>
                        <p className="lead" style={{color: 'var(--text-light)'}}>
                            Explore our diverse collection of well-maintained vehicles for every occasion
                        </p>
                    </div>
                    
                    <div className="px-4">
                        <div style={scrollContainerStyle}>
                            {vehicles.map((vehicle, index) => (
                                <div key={index} style={cardWrapperStyle}>
                                    <Link to="/login" className="text-decoration-none">
                                        <div 
                                            className="vehicle-card" 
                                            style={cardStyle}
                                            onMouseEnter={e => {
                                                e.currentTarget.style.transform = 'translateY(-10px)';
                                                e.currentTarget.style.boxShadow = '0 20px 40px var(--shadow-hover)';
                                            }}
                                            onMouseLeave={e => {
                                                e.currentTarget.style.transform = 'translateY(0)';
                                                e.currentTarget.style.boxShadow = '0 4px 20px var(--shadow)';
                                            }}
                                        >
                                            <div className="position-relative">
                                                <img 
                                                    src={vehicle.image} 
                                                    className="w-100" 
                                                    alt={vehicle.name} 
                                                    style={{ height: '220px', objectFit: 'cover' }} 
                                                />
                                                <div 
                                                    className="position-absolute top-0 end-0 m-3 px-3 py-1 rounded-pill"
                                                    style={{
                                                        backgroundColor: 'var(--primary-dark)',
                                                        color: 'var(--white)',
                                                        fontSize: '0.8rem',
                                                        fontWeight: '600'
                                                    }}
                                                >
                                                    Available
                                                </div>
                                            </div>
                                            <div className="p-4">
                                                <h5 className="mb-2 fw-semibold" style={{color: 'var(--primary-dark)'}}>
                                                    {vehicle.name}
                                                </h5>
                                                <p className="mb-3" style={{color: 'var(--text-light)', fontSize: '0.95rem'}}>
                                                    {vehicle.description}
                                                </p>
                                                <button 
                                                    className="btn btn-primary w-100 rounded-pill fw-semibold"
                                                    style={{transition: 'all 0.3s ease'}}
                                                >
                                                    Book Now
                                                </button>
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                            
                            {/* View More Card */}
                            <div style={cardWrapperStyle}>
                                <Link to="/login" className="text-decoration-none h-100 d-block">
                                    <div 
                                        style={{
                                            ...cardStyle,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            textAlign: 'center',
                                            backgroundColor: 'var(--cream)',
                                            border: '2px dashed var(--primary-light)'
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.transform = 'translateY(-10px)';
                                            e.currentTarget.style.backgroundColor = 'var(--primary-light)';
                                            e.currentTarget.querySelector('h5').style.color = 'var(--white)';
                                            e.currentTarget.querySelector('p').style.color = 'var(--cream)';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.backgroundColor = 'var(--cream)';
                                            e.currentTarget.querySelector('h5').style.color = 'var(--primary-dark)';
                                            e.currentTarget.querySelector('p').style.color = 'var(--text-light)';
                                        }}
                                    >
                                        <div>
                                            <div className="mb-3" style={{fontSize: '3rem'}}>➕</div>
                                            <h5 className="fw-semibold mb-2" style={{color: 'var(--primary-dark)', transition: 'color 0.3s ease'}}>
                                                View More
                                            </h5>
                                            <p style={{color: 'var(--text-light)', transition: 'color 0.3s ease'}}>
                                                Discover our complete fleet
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section style={{backgroundColor: 'var(--primary-dark)', padding: '80px 0'}}>
                <div className="container text-center">
                    <h2 className="display-5 fw-bold mb-4" style={{color: 'var(--cream)'}}>
                        Ready to Get Started?
                    </h2>
                    <p className="lead mb-5" style={{color: 'var(--cream)', opacity: 0.9, maxWidth: '600px', margin: '0 auto 3rem'}}>
                        Join thousands of satisfied customers who trust OVB for their vehicle booking needs. 
                        Start your journey today!
                    </p>
                    <div className="d-flex justify-content-center gap-3">
                        <Link 
                            to="/register" 
                            className="btn btn-lg px-5 py-3 rounded-pill fw-semibold"
                            style={{
                                backgroundColor: 'var(--cream)',
                                borderColor: 'var(--cream)',
                                color: 'var(--primary-dark)',
                                fontSize: '1.1rem'
                            }}
                        >
                            Create Account
                        </Link>
                        <Link 
                            to="/login" 
                            className="btn btn-outline-light btn-lg px-5 py-3 rounded-pill fw-semibold"
                            style={{
                                borderColor: 'var(--cream)',
                                color: 'var(--cream)',
                                fontSize: '1.1rem'
                            }}
                        >
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
