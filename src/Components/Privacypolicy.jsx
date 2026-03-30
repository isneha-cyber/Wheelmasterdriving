import React from 'react';
import Footer from './Footer';

const Privacypolicy = () => {
  const policySections = [
    {
      id: 1,
      title: "General Information",
      content: "Wheel Master Driving Academy values your privacy and is committed to handling your personal information responsibly. Based in Western Australia, Wheel Master Driving Academy operates www.wheelmaster.com.au. This Privacy Policy explains how we collect, store, and use information gathered through our website, and when such information may be shared. We may collect personal information you choose to provide while using our website. Any information collected is used only for legitimate business purposes and in accordance with applicable privacy laws."
    },
    {
      id: 2,
      title: "Information We Collect",
      content: "We collect personal information needed to provide safe and effective driving lessons, including:\n• Your name\n• Date of birth\n• Contact details\n• Address\n• Learner's permit information\n• Any driving conditions\n• Payment confirmations and transaction references (no credit card details are stored)\n\nWhen you use our website, we may collect:\n• IP address\n• Device/browser information\n• Cookies\n• Analytics data\n• Booking form details"
    },
    {
      id: 3,
      title: "How We Collect Personal Information",
      content: "We collect personal information when you:\n• Book a lesson through phone, website, SMS, or social media\n• Communicate with us via message, call, or email\n• Complete an online form\n• Interact with our website or social media pages\n• Provide information during driving lessons\n• Make a payment or request an invoice"
    },
    {
      id: 4,
      title: "Why We Collect Your Information",
      content: "We use personal information to:\n• Manage lessons and scheduling\n• Communicate updates and information\n• Provide safe and effective instruction\n• Process payments\n• Track student progress\n• Assist with PDA preparation\n• Meet legal and regulatory requirements\n• Improve our services"
    },
    {
      id: 5,
      title: "How We Use and Disclose Your Information",
      content: "We use your information internally by instructors or authorised staff for:\n• Lesson scheduling\n• Student safety\n• Administrative purposes\n\nExternally, we may share information with:\n• The Department of Transport to assist with PDA bookings (with your permission)\n• When required by law, court order, or government authority\n\nWe do not sell, rent, or trade your personal information."
    },
    {
      id: 6,
      title: "Data Security and Retention",
      content: "We take reasonable steps to protect personal information from loss, misuse, unauthorised access, modification, or disclosure. These measures include:\n• Secure, encrypted digital storage\n• Password-protected devices\n• Restricted access for authorised personnel\n• Secure payment gateways\n\nWe store personal information only as long as needed to provide lessons and meet business, legal, and accounting requirements, after which it is securely deleted or destroyed."
    },
    {
      id: 7,
      title: "Cookies and Website Tracking",
      content: "If our website uses cookies:\n• Cookies improve site functionality and user experience\n• You may disable cookies in your browser settings\n• Some website features may not work correctly if cookies are disabled"
    },
    {
      id: 8,
      title: "Privacy Complaints",
      content: "If you believe your privacy has been breached, you may lodge a complaint with us. We will:\n• Acknowledge your complaint\n• Investigate the issue\n• Respond within 30 days\n\nIf you are not satisfied with our response, you may contact:\n• Office of the Australian Information Commissioner (OAIC)\n• Website: www.oaic.gov.au\n• Phone: 1300 363 992"
    },
    {
      id: 9,
      title: "Contact Us",
      content: "For privacy enquiries, corrections, or complaints:\n• Phone: 0481 488 216\n• Email: wheelmaster@outlook.com.au\n• Address: Mandurah, Western Australia\n• Business: Wheel Master Driving Academy"
    }
  ];

  const renderTextWithLinks = (text) => {
    const urlRegex = /(www\.\S+|\S+\.com\.au|\S+\.gov\.au)/g;
    const phoneRegex = /(\d{4} \d{3} \d{3}|\d{10})/g;
    const emailRegex = /(\S+@\S+\.\S+)/g;

    const parts = [];
    let lastIndex = 0;

    const matches = [];

    // URLs
    let match;
    while ((match = urlRegex.exec(text)) !== null) {
      matches.push({
        type: 'url',
        index: match.index,
        text: match[0],
        url: match[0].startsWith('www.') ? `https://${match[0]}` : `https://${match[0]}`
      });
    }

    // Phone
    while ((match = phoneRegex.exec(text)) !== null) {
      matches.push({
        type: 'phone',
        index: match.index,
        text: match[0],
        url: `tel:${match[0].replace(/\s+/g, '')}`
      });
    }

    // Email
    while ((match = emailRegex.exec(text)) !== null) {
      matches.push({
        type: 'email',
        index: match.index,
        text: match[0],
        url: `mailto:${match[0]}`
      });
    }

    matches.sort((a, b) => a.index - b.index);

    if (matches.length === 0) return text;

    matches.forEach((match, i) => {
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }

      parts.push(
        <a
          key={`link-${i}`}
          href={match.url}
          target={match.type === 'url' ? "_blank" : undefined}
          rel={match.type === 'url' ? "noopener noreferrer" : undefined}
          className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline transition-colors duration-200"
        >
          {match.text}
        </a>
      );

      lastIndex = match.index + match.text.length;
    });

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts;
  };

  const renderContent = (content) => {
    const lines = content.split('\n');

    return lines.map((line, index) => {
      const trimmedLine = line.trim();

      if (trimmedLine.startsWith('•')) {
        const textWithoutBullet = trimmedLine.substring(1).trim();
        return (
          <div key={index} className="flex items-start">
            <span className="mr-2 text-gray-800 dark:text-gray-300">•</span>
            <span className="text-gray-700 dark:text-gray-200">
              {renderTextWithLinks(textWithoutBullet)}
            </span>
          </div>
        );
      }

      if (trimmedLine) {
        return (
          <p key={index} className="text-base md:text-lg mb-3 last:mb-0 text-gray-700 dark:text-gray-200">
            {renderTextWithLinks(trimmedLine)}
          </p>
        );
      }

      if (line === '') {
        return <div key={index} className="h-4" />;
      }

      return null;
    });
  };

  return (
    <>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-900 dark:to-black px-6 py-8 sm:px-10 sm:py-12">
              <div className="text-center">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-wide mb-4">
                  Privacy Policy
                </h1>
                <p className="text-lg md:text-xl text-gray-300 uppercase tracking-wider">
                  Personal Data & Cookies Policy
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 lg:p-10">
              {/* Intro */}
              <div className="mb-10 pb-8 border-b border-gray-100 dark:border-gray-700">
                <p className="text-gray-700 dark:text-gray-200 text-base md:text-lg leading-relaxed">
                  This Privacy Policy describes how Wheel Master Driving Academy collects, uses, and discloses your 
                  personal information when you use our website and services. Please read this policy carefully to 
                  understand our practices regarding your personal data.
                </p>
              </div>

              {/* Sections */}
              <div className="space-y-8">
                {policySections.map((section) => (
                  <div 
                    key={section.id} 
                    className="group transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg p-5 -mx-2"
                    id={`section-${section.id}`}
                  >
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                      <div className="lg:w-1/4">
                        <div className="flex items-start">
                          <div className="flex-shrink-0 w-8 h-8 bg-gray-800 dark:bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-3">
                            {section.id}
                          </div>
                          <div className="border-l-3 border-gray-800 dark:border-blue-600 pl-4">
                            <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-gray-800 dark:group-hover:text-white">
                              {section.title}
                            </h2>
                          </div>
                        </div>
                      </div>
                      <div className="lg:w-3/4">
                        <div className="border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-700 lg:pl-8 pt-4 lg:pt-0">
                          <div className="text-gray-700 dark:text-gray-200 leading-relaxed space-y-3">
                            {renderContent(section.content)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Important Notice */}
              <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div className="bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800/50 rounded-lg p-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-amber-400 dark:text-amber-300" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-200">Important Notice</h3>
                      <div className="mt-2 text-sm text-amber-700 dark:text-amber-300">
                        <p className="mb-2">
                          This Privacy Policy applies solely to information obtained through our website and does not cover 
                          information collected offline or through other means. Your use of our website is governed by this 
                          Privacy Policy and our Terms and Conditions.
                        </p>
                        <p>
                          By continuing to access or use the site, you acknowledge and accept these policies and any additional 
                          terms that may apply.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Policy Updates */}
              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    We may update this Privacy Policy from time to time. The latest version will always be available on this page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Privacypolicy;