import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Icons (Using Heroicons) - keep the same as before
const Facebook = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
  </svg>
);

const Twitter = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
  </svg>
);

const Instagram = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const Youtube = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
  </svg>
);

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();

  // Function to handle link clicks with smooth scroll to top
  const handleLinkClick = (path) => {
    // If the link is an external link (starts with http), don't do anything special
    if (path.startsWith('http')) return;
    
    // If it's an internal link, scroll to top after navigation
    const handleNavigation = () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    };
    
    // If we're already on the target page, just scroll to top
    if (window.location.pathname === path) {
      handleNavigation();
    } else {
      // Navigate first, then scroll to top after a small delay
      navigate(path);
      // Use setTimeout to ensure navigation happens first
      setTimeout(handleNavigation, 100);
    }
  };

  const handleFaqClick = () => {
    if (window.location.pathname === "/") {
      const faqSection = document.getElementById("faq-section");
      if (faqSection) {
        faqSection.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate('/');
      setTimeout(() => {
        const faqSection = document.getElementById("faq-section");
        if (faqSection) {
          faqSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  const handleLogoClick = () => {
    if (window.location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    }
  };

  // Helper function for external links (they don't need scroll behavior)
  const handleExternalLink = (href) => {
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer
      className="text-gray-300 dark:bg-gray-900 dark:text-white pt-16 pb-8 px-4 md:px-8 lg:px-20"
      style={{
        backgroundImage: "url('/images/footerbg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "overlay",
      }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {/* Logo + Description */}
        <div className="space-y-5">
          <img
            src="/images/logo2.png"
            alt="Company Logo"
            onClick={handleLogoClick}
            className="h-28 w-auto cursor-pointer hover:opacity-80 transition-opacity"
            loading="lazy"
          />
          <p className="leading-relaxed text-gray-400 dark:text-white">
            We provide a reputable and professional service that aims to give you the confidence to pass your test and drive safely on the roads.
          </p>
          <div className="flex space-x-4 pt-2">
            {[
              {
                icon: <Facebook />,
                label: "Facebook",
                href: "https://www.facebook.com/profile.php?id=61575164623852",
              },
            ].map((social) => (
              <a
                key={social.label}
                onClick={() => handleExternalLink(social.href)}
                href={social.href}
                aria-label={social.label}
                className="text-gray-400 hover:text-blue-500 dark:text-white dark:hover:text-blue-400 transition-colors duration-300 cursor-pointer"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Customer Service Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider">
            Customer Service
          </h3>
          <ul className="space-y-3">
            {[
              { text: "FAQ", path: "/", onClick: handleFaqClick },
              { text: "Terms & Conditions", path: "/terms" },
              { text: "Privacy Policy", path: "/policy" },
              { text: "Contact Us", path: "/contact" },
              { text: "About Us", path: "/about" },
              { text: "Blog", path: "/blog" },
            ].map((link) => (
              <li key={link.text}>
                {link.onClick ? (
                  <button
                    onClick={link.onClick}
                    className="text-gray-400 hover:text-white dark:text-white dark:hover:text-gray-300 transition-colors duration-300 text-left cursor-pointer"
                  >
                    {link.text}
                  </button>
                ) : (
                  <button
                    onClick={() => handleLinkClick(link.path)}
                    className="text-gray-400 hover:text-white dark:text-white dark:hover:text-gray-300 transition-colors duration-300 text-left cursor-pointer"
                  >
                    {link.text}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider">
            Useful Links
          </h3>
          <ul className="space-y-3">
            {[
              { text: "Learners Permit", href: "https://www.transport.wa.gov.au/licensing/step-1-get-a-learner-s-permit.asp" },
              { text: "Hazard perception test (HPT)", href: "https://www.drivingtestwa.com/hazard-perception-test-hpt-wa-practice-tests/" },
              { text: "Digital Learner Log Book", href: "https://www.transport.wa.gov.au/licensing/digital-learner-log-book.asp" },
              { text: "PDA test Booking", href: "https://www.wa.gov.au/service/transport/road-transport/book-and-pay-driving-test" },
            ].map((link) => (
              <li key={link.text}>
                <button
                  onClick={() => handleExternalLink(link.href)}
                  className="text-gray-400 hover:text-white dark:text-white dark:hover:text-gray-300 text-left cursor-pointer"
                >
                  {link.text}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-6 uppercase tracking-wider">
            Contact Us
          </h3>
          <address className="not-italic space-y-3 text-gray-400 dark:text-white">
            <div className="flex items-start">
              <svg className="h-5 w-5 mr-3 mt-0.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Mandurah, WA, Australia</span>
            </div>
            <div className="flex items-center">
              <svg className="h-5 w-5 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <a
              target='_blank'
                href="tel:0481488216"
                className="hover:text-white dark:hover:text-gray-300 transition-colors duration-300"
              >
                0481 488 216
              </a>
            </div>
    
            <div className="flex items-center">
              <svg className="h-5 w-5 mr-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a
              target='_blank'
                href="mailto:Wheelmaster@outlook.com.au"
                className="hover:text-white dark:hover:text-gray-300 transition-colors duration-300"
              >
                Wheelmaster@outlook.com.au
              </a>
            </div>
          </address>
        </div>
      </div>

      {/* Copyright Section */}
<div className="border-t border-white dark:border-gray-600 mt-12 pt-8 text-center">
  <div className="flex flex-col items-center justify-center space-y-2 text-gray-400 dark:text-white text-sm">
    <p>
      &copy; {currentYear} Wheel Master Driving Academy. All rights reserved.
    </p>
    
    <div className="flex items-center justify-center">
      <div className="h-5 w-5 mr-3 flex items-center justify-center">
        
      </div>
      <span className="text-gray-400 dark:text-white">ABN-73686725486</span>
    </div>
    
    <p className="">
      Crafted by{' '}
      <button
        onClick={() => handleExternalLink("https://sait.com.np/")}
        className="hover:text-blue-600 dark:hover:text-blue-400 ms-1 cursor-pointer"
      >
        S.A I.T Solution Trade and Concern
      </button>
    </p>
  </div>
</div>
    </footer>
  );
};

export default Footer;