import React from 'react';
import { Link } from 'react-router-dom';
import Icon from './AppIcon';

const Footer = () => {
  const currentYear = new Date()?.getFullYear();

  const footerSections = [
    {
      title: 'Services',
      links: [
        { label: 'Digital Transformation', path: '/services' },
        { label: 'Cloud Solutions', path: '/services' },
        { label: 'Cybersecurity', path: '/services' },
        { label: 'Data Analytics', path: '/services' },
      ],
    },
    {
      title: 'Industries',
      links: [
        { label: 'Financial Services', path: '/industries' },
        { label: 'Healthcare', path: '/industries' },
        { label: 'Manufacturing', path: '/industries' },
        { label: 'Retail', path: '/industries' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', path: '/about' },
        { label: 'Case Studies', path: '/case-studies' },
        { label: 'Resources', path: '/resources' },
        { label: 'Careers', path: '/about' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'Contact Us', path: '/about' },
        { label: 'Schedule Consultation', path: '/homepage' },
        { label: 'Support', path: '/resources' },
        { label: 'Partners', path: '/about' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Linkedin', icon: 'Linkedin', url: '#' },
    { name: 'Twitter', icon: 'Twitter', url: '#' },
    { name: 'Github', icon: 'Github', url: '#' },
    { name: 'Mail', icon: 'Mail', url: '#' },
  ];

  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-grid">
          <div className="footer-section">
            <Link to="/homepage" className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-10 h-10 rounded-md bg-primary/10">
                <Icon name="Zap" size={24} color="var(--color-primary)" />
              </div>
              <span className="font-semibold text-xl text-foreground">Vigno</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Transforming enterprise technology through innovative solutions and strategic partnerships.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks?.map((social) => (
                <a
                  key={social?.name}
                  href={social?.url}
                  className="p-2 rounded-md hover:bg-muted transition-colors"
                  aria-label={social?.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name={social?.icon} size={20} color="var(--color-muted-foreground)" />
                </a>
              ))}
            </div>
          </div>

          {footerSections?.map((section) => (
            <div key={section?.title} className="footer-section">
              <h3 className="footer-title">{section?.title}</h3>
              <div className="footer-links">
                {section?.links?.map((link) => (
                  <Link
                    key={link?.label}
                    to={link?.path}
                    className="footer-link"
                  >
                    {link?.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>© {currentYear} Vigno. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/resources" className="footer-link">
              Privacy Policy
            </Link>
            <Link to="/resources" className="footer-link">
              Terms of Service
            </Link>
            <Link to="/resources" className="footer-link">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;