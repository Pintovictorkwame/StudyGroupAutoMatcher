import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Calendar, Users, Zap, Target, MessageCircle, ChevronRight, Star } from 'lucide-react';

const Landing = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const features = [
    {
      icon: <Users size={28} className="text-primary" />,
      title: "Smart Matching",
      description: "Our Algorithm analyzes your courses, learning style, and academic goals to suggest the most compatible study partners.",
    },
    {
      icon: <Calendar size={28} className="text-primary" />,
      title: "Schedule Sync",
      description: "Easily import your timetable and find study times that work perfectly for everyone in your group.",
    },
    {
      icon: <Target size={28} className="text-primary" />,
      title: "Goal Setting",
      description: "Set academic goals together and track your progress as a group to stay motivated and accountable.",
    },
    {
      icon: <Zap size={28} className="text-primary" />,
      title: "Instant Matching",
      description: "Get matched with compatible students in real-time based on your availability and course preferences.",
    },
    {
      icon: <MessageCircle size={28} className="text-primary" />,
      title: "Group Chat",
      description: "Communicate seamlessly with built-in messaging, file sharing, and discussion forums for each study group.",
    },
    {
      icon: <BookOpen size={28} className="text-primary" />,
      title: "Resource Library",
      description: "Share notes, flashcards, and study materials with your group. Build a collaborative knowledge base.",
    }
  ];

  const stats = [
    { number: "10K+", label: "Active Students" },
    { number: "500+", label: "Study Groups" },
    { number: "95%", label: "Success Rate" },
    { number: "24/7", label: "Support" }
  ];

  const steps = [
    {
      number: 1,
      title: "Create Your Profile",
      description: "Fill out basic information about yourself. Choose your study preferences and the courses you're taking."
    },
    {
      number: 2,
      title: "Browse Our Matches",
      description: "Browse through profiles of other students. Select someone who matches your interests and study style."
    },
    {
      number: 3,
      title: "Start Collaborating",
      description: "Send messages, share files, and discuss topics. Schedule study sessions and achieve your academic goals together."
    }
  ];

  return (
    <div className="landing-container">
      <nav className="nav-bar">
        <div className="nav-content">
          <Link to="/" className="logo-section">
            <div className="logo-icon">
              <img src="/logo.png" alt="main logo" className='logoimg' />
            </div>
            <span className="logo-text">StudyGroup Auto-Matcher</span>
          </Link>

          <div className="nav-links">
            <a href="#features" className="nav-link">Features</a>
            <a href="#how-it-works" className="nav-link">How it Works</a>
            <a href="#testimonials" className="nav-link">Testimonials</a>
          </div>

          <div className="nav-buttons">
            {user ? (
              <>
                <Link to="/dashboard">
                  <button className="btn-outline nav-btn">Dashboard</button>
                </Link>
                <button onClick={handleLogout} className="btn-outline nav-btn">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/signin">
                  <button className="btn-outline nav-btn">Sign In</button>
                </Link>
                <Link to="/signup">
                  <button className="btn-primary nav-btn">Get Started</button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="hero-title">
              Find Your Perfect <span className="gradient-text">Study Partner</span>
            </h1>
            <p className="hero-subtitle">
              Connect with compatible students, sync your schedules, and master your courses together with AI-driven study matching.
            </p>

            <div className="hero-cta">
              <Link to="/signup">
                <button className="btn-primary btn-large">
                  Get Started Now
                  <ChevronRight size={20} />
                </button>
              </Link>
              <a href="#how-it-works">
                <button className="btn-outline btn-large">
                  Learn More
                </button>
              </a>
            </div>

            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image">
              <img
                src=" /students-studying-together-stockcake.jpg"
                alt="Students studying together"
                className="hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="trusted-section">
        <div className="trusted-content">
          <p className="trusted-title">Trusted by students from</p>
          <div className="university-logos">
            <span className="logo-placeholder">
              <img src=" /ug.jpg" alt="University of Ghana" className='logoimg' />
            </span>
            <span className="logo-placeholder">
              <img src=" /GCTU.jpg" alt="Ghana Telecom" className='logoimg' />
            </span>
            <span className="logo-placeholder">
              <img src=" /UCC.jpg" alt="University of Cape Coast" className='logoimg' />
            </span>
            <span className="logo-placeholder">
              <img src=" /GIMPA.jpg" alt="Ghana Institute of Management and Public Administration" className='logoimg' />
            </span>
            <span className="logo-placeholder">
              <img src=" /UPSA.jpg" alt="University of Professional Studies" className='logoimg' />
            </span>
          </div>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="features-header">
          <h2 className="section-title">Everything you need to succeed</h2>
          <p className="section-subtitle">
            We've created a platform to help you find the perfect partner for your studies.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>


      <section id="how-it-works" className="how-it-works-section">
        <div className="how-it-works-content">
          <div className="how-it-works-left">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Get started in three simple steps
            </p>

            <div className="steps-container">
              {steps.map((step) => (
                <div key={step.number} className="step-item">
                  <div className="step-number">{step.number}</div>
                  <div className="step-content">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-description">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/signup">
              <button className="btn-primary">
                Start Your Journey
              </button>
            </Link>
          </div>

          <div className="how-it-works-right">
            <div className="demo-image">
              <img
                src=" /how.jpg"
                alt="dashboard demo"
                className="demo-img"
              />
            </div>
          </div>
        </div>
      </section>


      <section id="testimonials" className="testimonials-section">
        <h2 className="section-title">What Students Say</h2>
        <p className="section-subtitle">
          Join thousands of students who study smarter
        </p>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="testimonial-rating">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="star-filled" />
              ))}
            </div>
            <p className="testimonial-text">
              "This platform helped me find the perfect study partner for my organic chemistry class. My grades have improved significantly!"
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">VP</div>
              <div className="author-info">
                <p className="author-name">Victor Pinto</p>
                <p className="author-school">University Of Ghana</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-rating">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="star-filled" />
              ))}
            </div>
            <p className="testimonial-text">
              "The AI matching algorithm connected me with students who have the same learning style. Study sessions are now more productive."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">NO</div>
              <div className="author-info">
                <p className="author-name">Newton Odekyi</p>
                <p className="author-school">GIMPA</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="testimonial-rating">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="star-filled" />
              ))}
            </div>
            <p className="testimonial-text">
              "I was struggling with calculus until I found my study group here. We tackle problems together and explain concepts to each other."
            </p>
            <div className="testimonial-author">
              <div className="author-avatar">DT</div>
              <div className="author-info">
                <p className="author-name">Derrick Tetteh</p>
                <p className="author-school">UCC</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to find your perfect study partner?</h2>
          <p className="cta-subtitle">
            Sign up today and get access to our smart matching engine and collaborative tools for free.
          </p>
          <Link to="/signup">
            <button className="btn-primary btn-large">
              Get Started Now
            </button>
          </Link>
        </div>
      </section>


      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">
                <img src="/logo.png" alt="logo" className='logoimg' />
              </div>
              <span>StudyGroup Auto-Matcher</span>
            </div>
            <p className="footer-description">
              Connecting students for better learning outcomes.
            </p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#how-it-works">How it Works</a>
              <a href="#testimonials">Testimonials</a>
            </div>

            <div className="footer-column">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Blog</a>
            </div>

            <div className="footer-column">
              <h4>Legal</h4>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Security</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 SGAM. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;