import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Users,
  Calendar,
  User,
  Settings,
  LogOut,
  Home,
  Menu,
  X
} from 'lucide-react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('sidebar-open');
    } else {
      document.body.classList.remove('sidebar-open');
    }

    // Cleanup function
    return () => {
      document.body.classList.remove('sidebar-open');
    };
  }, [isOpen]);

  const menuItems = [
    { path: '/dashboard', icon: Home, label: 'My Matches', badge: 6 },
    { path: '/groups', icon: Users, label: 'My Groups' },
    { path: '/schedule', icon: Calendar, label: 'My Schedule' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const bottomItems = [
    { path: '/settings', icon: Settings, label: 'Settings' },
    { path: '/logout', icon: LogOut, label: 'Logout' },
  ];

  const footerLinks = [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Safety Guidelines', path: '/safety' },
    { label: 'Feedback', path: '/feedback' }
  ];

  const isActive = (path) => location.pathname === path;

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        className="menu-toggle"
        onClick={toggleSidebar}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-header">
          <Link to="/dashboard" className="sidebar-logo" onClick={closeSidebar}>
            <div className="logo-icon">
              <img src="/logo.png" alt="logo" className='logoimg' />
            </div>
            <span className="logo-text">StudyGroup Auto-Matcher</span>
          </Link>
        </div>

        {/* Main Navigation */}
        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const active = isActive(item.path);

              return (
                <li key={item.path} style={{ '--item-index': index }}>
                  <Link
                    to={item.path}
                    className={`sidebar-link ${active ? 'active' : ''}`}
                    onClick={closeSidebar}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="sidebar-badge">{item.badge}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Bottom Section */}
        <div className="sidebar-footer">
          <ul className="sidebar-menu">
            {bottomItems.map((item) => {
              const Icon = item.icon;

              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="sidebar-link"
                    onClick={closeSidebar}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Footer Links */}
          <div className="sidebar-footer-links">
            {footerLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                className="footer-link"
                onClick={closeSidebar}
              >
                {link.label}
              </a>
            ))}
            <p className="copyright">© 2026 SGAM</p>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile - Now it's a separate div that will be positioned absolutely */}
      {isOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}
    </>
  );
};

export default Sidebar;