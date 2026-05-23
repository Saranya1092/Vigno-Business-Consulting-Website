import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './AppIcon';
import Button from './ui/Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { path: '/homepage', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/industries', label: 'Industries' },
    { path: '/case-studies', label: 'Case Studies' },
    { path: '/about', label: 'About' },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="header-container">
        <div className="header-content">
          <Link to="/homepage" className="header-logo">
            <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
              <Icon name="Zap" size={24} color="var(--color-primary)" />
            </div>
            <span>Vigno</span>
          </Link>

          <nav className="header-nav">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`header-nav-link ${isActivePath(item?.path) ? 'active' : ''}`}
              >
                {item?.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/resources" className="hidden lg:inline-flex">
              <Button variant="ghost" size="sm">
                Resources
              </Button>
            </Link>
            <Button 
              variant="default" 
              size="sm"
              iconName="Calendar"
              iconPosition="left"
            >
              Schedule Consultation
            </Button>
          </div>

          <button
            className="mobile-menu-button"
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
          </button>
        </div>
      </header>
      {isMobileMenuOpen && (
        <>
          <div 
            className="mobile-menu-overlay animate-fade-in"
            onClick={closeMobileMenu}
          />
          <div className="mobile-menu animate-slide-in-right">
            <div className="mobile-menu-content">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
                    <Icon name="Zap" size={24} color="var(--color-primary)" />
                  </div>
                  <span className="font-semibold text-xl">Vigno</span>
                </div>
                <button
                  onClick={closeMobileMenu}
                  className="p-2 rounded-md hover:bg-muted transition-colors"
                  aria-label="Close menu"
                >
                  <Icon name="X" size={24} />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {navigationItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    className={`mobile-menu-link ${isActivePath(item?.path) ? 'active' : ''}`}
                    onClick={closeMobileMenu}
                  >
                    {item?.label}
                  </Link>
                ))}
                <Link
                  to="/resources"
                  className={`mobile-menu-link ${isActivePath('/resources') ? 'active' : ''}`}
                  onClick={closeMobileMenu}
                >
                  Resources
                </Link>
              </nav>

              <div className="mt-6 pt-6 border-t border-border">
                <Button 
                  variant="default" 
                  fullWidth
                  iconName="Calendar"
                  iconPosition="left"
                  onClick={closeMobileMenu}
                >
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;