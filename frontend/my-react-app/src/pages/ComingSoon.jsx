import { Link, useLocation } from 'react-router-dom';
import { Home, ArrowLeft, Clock, Mail, Sparkles, Github, Twitter, Linkedin } from 'lucide-react';

const ComingSoon = () => {
  const location = useLocation();
  
  // Get the feature name from the path or use a default
  const getFeatureName = () => {
    const path = location.pathname.substring(1); // Remove leading slash
    if (path === 'coming-soon') return 'This Feature';
    
    // Format the path to a readable name
    return path
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const featureName = getFeatureName();

  return (
    <div className="coming-soon-container">
      {/* Decorative Background */}
      <div className="coming-soon-bg">
        <div className="bg-circle circle-1"></div>
        <div className="bg-circle circle-2"></div>
        <div className="bg-circle circle-3"></div>
      </div>

      {/* Main Content */}
      <div className="coming-soon-content">
        {/* Icon */}
        <div className="coming-soon-icon">
          <Sparkles size={48} />
        </div>

        {/* Title */}
        <h1 className="coming-soon-title">
          {featureName} is Coming Soon!
        </h1>

        {/* Description */}
        <p className="coming-soon-description">
          We're working hard to bring you an amazing experience. 
          This feature is currently under development and will be available shortly.
        </p>

        {/* Progress Indicator */}
        <div className="progress-container">
          <div className="progress-bar-animated"></div>
          <p className="progress-text">We're making great progress!</p>
        </div>

        {/* Features List */}
        <div className="features-list">
          <h3>What to expect:</h3>
          <ul>
            <li>
              <Sparkles size={18} />
              <span>Seamless integration with your study groups</span>
            </li>
            <li>
              <Sparkles size={18} />
              <span>Enhanced matching algorithms</span>
            </li>
            <li>
              <Sparkles size={18} />
              <span>Real-time collaboration tools</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          <Link to="/dashboard" className="btn-primary">
            <Home size={18} />
            Go to Dashboard
          </Link>
          <button onClick={() => window.history.back()} className="btn-outline">
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>

        
        <div className="stay-updated">
          <h3>Want to be notified when we launch?</h3>
          <div className="subscribe-form">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="subscribe-input"
            />
            <button className="subscribe-btn">
              <Mail size={18} />
              Notify Me
            </button>
          </div>
          <p className="subscribe-note">
            We'll only email you when this feature launches. No spam, promise!
          </p>
        </div>

        
        <div className="social-links">
          <a href="#" className="social-link">
            <Github size={20} />
          </a>
          <a href="#" className="social-link">
            <Twitter size={20} />
          </a>
          <a href="#" className="social-link">
            <Linkedin size={20} />
          </a>
        </div>
      </div>

      
      <div className="coming-soon-footer">
        <p>© 2024 StudyGroup.AI. All rights reserved.</p>
      </div>
    </div>
  );
};

export default ComingSoon;