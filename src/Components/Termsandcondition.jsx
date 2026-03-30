// import React from 'react';



// const Termsandcondition = () => {
//   const termsSections = [
//     {
//       id: 1,
//       title: "Disclaimer",
//       content: "While Wheel Master Driving Academy takes all reasonable measures to ensure that the information provided on this website is accurate, current, and reliable, certain details — including lesson pricing, service availability, policies, and operational information may occasionally become outdated. Wheel Master Driving Academy reserves the right to amend, update, or remove any website content at its sole discretion and without prior notification.\n\nWheel Master Driving Academy accepts no responsibility or liability for any loss, inconvenience, or damages that may arise from the use of, or reliance on, information published on this website."
//     },
//     {
//       id: 2,
//       title: "Booking Policy",
//       content: "• All lessons must be paid in full at the time of booking to secure the appointment.\n• Payments can be made via bank transfer, online payment, or any other method approved by the academy.\n• You'll receive a confirmation message once your booking is secured.\n• Receipts will be issued upon request."
//     },
//     {
//       id: 3,
//       title: "Cancellations & Rescheduling",
//       content: "48-Hour Notice Requirement:\n• Learner must provide a minimum of 48 hours (2 Business days) notice to cancel or reschedule a lesson.\n• Notice must be given via phone call, text message, or email to Wheel Master Driving Academy.\n\nLess Than 48-Hour Notice:\n• Cancellations made with less than 48 hours' notice will result in the lesson fee being forfeited.\n• The lesson will be marked as 'Late Cancellation' and is non-refundable and non-transferable.\n• Medical Exemptions: If learners are unable to attend the lesson and provide a valid MEDICAL CERTIFICATE, we will reschedule to the next available time.\n\nLearner's Late Arrival or No-Show Policy:\n• Late arrivals may shorten lesson time, but full fees still apply.\n• No-show conditions:\n  • The learner is not at the agreed pick-up location.\n  • The learner does not answer calls/messages; or\n  • The learner is unprepared or unable to drive (e.g., no licence, under the influence of drug or alcohol).\n• No-show lessons are charged in full and are non-refundable."
//     },
//     {
//       id: 4,
//       title: "Non-Refundable Items",
//       content: "• Completed lessons are strictly non-refundable.\n• Gift vouchers and promotional packages are non-refundable, but they may be transferred to another learner with prior approval.\n• No-show appointments (where the student is not present at the agreed location) are non-refundable."
//     },
//     {
//       id: 5,
//       title: "Instructor Cancellations",
//       content: "The safety and time of students is a priority. If an instructor cancels due to sickness, mechanical issues, dangerous weather, or any other unforeseen reason:\n\n• Students will be notified as soon as possible.\n• The lesson will be rescheduled at no additional cost."
//     },
//     {
//       id: 6,
//       title: "Lesson Packages",
//       content: "General Terms:\n• Package discounts apply only when all lessons are paid and booked at once.\n• If a student cancels part-way through a package due to unforeseeable reasons, completed lessons will be charged at the standard single-lesson rate, and the balance will be refunded.\n\nAdministrative Fees:\n• An administrative processing fee of 6% applies for refund requests for package cancellations.\n\nLesson Validity Period:\n• Prepaid lessons, Gift Vouchers and packages must be used within 6 months from the purchase date unless otherwise stated.\n• Expired lessons are non-refundable and cannot be extended without approval."
//     },
//     {
//       id: 7,
//       title: "Practical Driving Assessment (PDA)",
//       content: "PDA Pre-Test Lesson & Test Day Package:\n• When a learner books a PDA package (which may include a 1-hour warm-up lesson, car hire for the test, and drop-off):\n• Full payment must be made at the time of booking to secure the PDA slot and vehicle allocation.\n• Learner must inform the academy of their driving test location.\n• Learner must clearly provide pick-up and drop-off locations at the time of booking.\n• Learner must be ready at the agreed pick-up location at the scheduled time.\n• Any changes, rescheduling, or cancellations must follow the academy's cancellation policy.\n\nDepartment of Transport Fees:\n• DOT test booking fees (paid directly to DOT) are not controlled by Wheel Master Driving Academy.\n• Any refunds, rebookings, or changes related to the official PDA appointment must follow DOT policy.\n• Wheel Master Driving Academy is not responsible for DOT errors, cancellations, or system issues."
//     }
//   ];

//   const renderContent = (content) => {
//     const paragraphs = content.split('\n\n');
//     return paragraphs.map((paragraph, index) => (
//       <div key={index} className="mb-4 last:mb-0">
//         {paragraph.split('\n').map((line, lineIndex) => {
//           if (line.trim().startsWith('•')) {
//             return (
//               <div key={lineIndex} className="flex items-start ml-4 mb-1">
//                 <span className="text-gray-900 dark:text-gray-300 mr-2 mt-1">•</span>
//                 <span className="text-gray-700 dark:text-gray-200">{line.substring(1).trim()}</span>
//               </div>
//             );
//           } else if (line.includes(':')) {
//             const [heading, ...rest] = line.split(':');
//             return (
//               <div key={lineIndex} className="mb-2">
//                 <h4 className="font-semibold text-gray-800 dark:text-gray-100 inline">{heading.trim()}:</h4>
//                 {rest.length > 0 && (
//                   <span className="text-gray-700 dark:text-gray-200"> {rest.join(':').trim()}</span>
//                 )}
//               </div>
//             );
//           } else {
//             return (
//               <p key={lineIndex} className="text-gray-700 dark:text-gray-200 mb-2">
//                 {line}
//               </p>
//             );
//           }
//         })}
//       </div>
//     ));
//   };

//   return (
//     <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">
//           {/* Header */}
//           <div className="bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-900 dark:to-black px-6 py-8 sm:px-10 sm:py-12">
//             <div className="text-center">
//               <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-wide mb-4">
//                 Terms & Conditions
//               </h1>
//               <p className="text-lg md:text-xl text-gray-300 uppercase tracking-wider">
//                 Booking Policies & Guidelines
//               </p>
//             </div>
//           </div>

//           {/* Content */}
//           <div className="p-6 sm:p-8 lg:p-10">
//             {/* Intro */}
//             <div className="mb-10 pb-8 border-b border-gray-100 dark:border-gray-700">
//               <p className="text-gray-700 dark:text-gray-200 text-base md:text-lg leading-relaxed">
//                 At Wheel Master Driving Academy, we aim to deliver reliable, safe, and high-quality driving instruction. 
//                 This policy sets out clear guidelines to protect both students and instructors. By booking lessons with us, 
//                 students agree to the terms below.
//               </p>
//             </div>

//             {/* Sections */}
//             <div className="space-y-8">
//               {termsSections.map((section) => (
//                 <div 
//                   key={section.id} 
//                   className="group transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg p-5 -mx-2"
//                   id={`section-${section.id}`}
//                 >
//                   <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
//                     <div className="lg:w-1/4">
//                       <div className="flex items-start">
//                         <div className="flex-shrink-0 w-8 h-8 bg-gray-800 dark:bg-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-3">
//                           {section.id}
//                         </div>
//                         <div className="border-l-3 border-gray-800 dark:border-blue-600 pl-4">
//                           <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-gray-800 dark:group-hover:text-white">
//                             {section.title}
//                           </h2>
//                         </div>
//                       </div>
//                     </div>
//                     <div className="lg:w-3/4">
//                       <div className="border-t lg:border-t-0 lg:border-l border-gray-200 dark:border-gray-700 lg:pl-8 pt-4 lg:pt-0">
//                         <div className="text-gray-700 dark:text-gray-200 leading-relaxed">
//                           {renderContent(section.content)}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Contact */}
//             <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
//               <div className="text-center">
//                 <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
//                   Need Assistance?
//                 </h3>
//                 <p className="text-gray-700 dark:text-gray-200 mb-5">
//                   If you have any questions about our terms and conditions, please contact us:
//                 </p>
//                 <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-gray-700 dark:text-gray-200 mb-4">
//                   <div>
//                     <span className="font-medium">Phone: </span>
//                     <a href="tel:0481488216" className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 underline">
//                       0481 488 216
//                     </a>
//                   </div>
//                   <div>
//                     <span className="font-medium">Email: </span>
//                     <a href="mailto:wheelmaster@outlook.com.au" className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 underline">
//                       wheelmaster@outlook.com.au
//                     </a>
//                   </div>
//                 </div>
//                 <p className="text-gray-600 dark:text-gray-400 text-sm">
//                   We may update these Terms & Conditions from time to time. The latest version will always be available on this page.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Termsandcondition;




import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Termsandcondition = () => {
  const location = useLocation();
  
  // Function to scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Wait a bit for the page to fully render
      setTimeout(() => {
        element.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
        
        // Add a highlight effect
        element.style.transition = 'background-color 0.3s';
        element.style.backgroundColor = '#f3f4f6';
        if (document.documentElement.classList.contains('dark')) {
          element.style.backgroundColor = '#374151';
        }
        
        // Remove highlight after 2 seconds
        setTimeout(() => {
          element.style.backgroundColor = '';
        }, 2000);
      }, 100);
    }
  };
  
  useEffect(() => {
    // Check for scrollTo in location state
    if (location.state && location.state.scrollTo) {
      scrollToSection(location.state.scrollTo);
    }
  }, [location.state]);

  const termsSections = [
    {
      id: 1,
      title: "Disclaimer",
      anchorId: "terms",
      content: "While Wheel Master Driving Academy takes all reasonable measures to ensure that the information provided on this website is accurate, current, and reliable, certain details — including lesson pricing, service availability, policies, and operational information may occasionally become outdated. Wheel Master Driving Academy reserves the right to amend, update, or remove any website content at its sole discretion and without prior notification.\n\nWheel Master Driving Academy accepts no responsibility or liability for any loss, inconvenience, or damages that may arise from the use of, or reliance on, information published on this website."
    },
    {
      id: 2,
      title: "Booking Policy",
      anchorId: "booking",
      content: "• All lessons must be paid in full at the time of booking to secure the appointment.\n• Payments can be made via bank transfer, online payment, or any other method approved by the academy.\n• You'll receive a confirmation message once your booking is secured.\n• Receipts will be issued upon request."
    },
    {
      id: 3,
      title: "Cancellations & Rescheduling",
      anchorId: "cancellations",
      content: "48-Hour Notice Requirement:\n• Learner must provide a minimum of 48 hours (2 Business days) notice to cancel or reschedule a lesson.\n• Notice must be given via phone call, text message, or email to Wheel Master Driving Academy.\n\nLess Than 48-Hour Notice:\n• Cancellations made with less than 48 hours' notice will result in the lesson fee being forfeited.\n• The lesson will be marked as 'Late Cancellation' and is non-refundable and non-transferable.\n• Medical Exemptions: If learners are unable to attend the lesson and provide a valid MEDICAL CERTIFICATE, we will reschedule to the next available time.\n\nLearner's Late Arrival or No-Show Policy:\n• Late arrivals may shorten lesson time, but full fees still apply.\n• No-show conditions:\n  • The learner is not at the agreed pick-up location.\n  • The learner does not answer calls/messages; or\n  • The learner is unprepared or unable to drive (e.g., no licence, under the influence of drug or alcohol).\n• No-show lessons are charged in full and are non-refundable."
    },
    {
      id: 4,
      title: "Non-Refundable Items",
      anchorId: "non-refundable",
      content: "• Completed lessons are strictly non-refundable.\n• Gift vouchers and promotional packages are non-refundable, but they may be transferred to another learner with prior approval.\n• No-show appointments (where the student is not present at the agreed location) are non-refundable."
    },
    {
      id: 5,
      title: "Instructor Cancellations",
      anchorId: "instructor-cancellations",
      content: "The safety and time of students is a priority. If an instructor cancels due to sickness, mechanical issues, dangerous weather, or any other unforeseen reason:\n\n• Students will be notified as soon as possible.\n• The lesson will be rescheduled at no additional cost."
    },
    {
      id: 6,
      title: "Lesson Packages",
      anchorId: "packages",
      content: "General Terms:\n• Package discounts apply only when all lessons are paid and booked at once.\n• If a student cancels part-way through a package due to unforeseeable reasons, completed lessons will be charged at the standard single-lesson rate, and the balance will be refunded.\n\nAdministrative Fees:\n• An administrative processing fee of 6% applies for refund requests for package cancellations.\n\nLesson Validity Period:\n• Prepaid lessons, Gift Vouchers and packages must be used within 6 months from the purchase date unless otherwise stated.\n• Expired lessons are non-refundable and cannot be extended without approval."
    },
    {
      id: 7,
      title: "Practical Driving Assessment (PDA)",
      anchorId: "pda",
      content: "PDA Pre-Test Lesson & Test Day Package:\n• When a learner books a PDA package (which may include a 1-hour warm-up lesson, car hire for the test, and drop-off):\n• Full payment must be made at the time of booking to secure the PDA slot and vehicle allocation.\n• Learner must inform the academy of their driving test location.\n• Learner must clearly provide pick-up and drop-off locations at the time of booking.\n• Learner must be ready at the agreed pick-up location at the scheduled time.\n• Any changes, rescheduling, or cancellations must follow the academy's cancellation policy.\n\nDepartment of Transport Fees:\n• DOT test booking fees (paid directly to DOT) are not controlled by Wheel Master Driving Academy.\n• Any refunds, rebookings, or changes related to the official PDA appointment must follow DOT policy.\n• Wheel Master Driving Academy is not responsible for DOT errors, cancellations, or system issues."
    }
  ];

  const renderContent = (content) => {
    const paragraphs = content.split('\n\n');
    return paragraphs.map((paragraph, index) => (
      <div key={index} className="mb-4 last:mb-0">
        {paragraph.split('\n').map((line, lineIndex) => {
          if (line.trim().startsWith('•')) {
            return (
              <div key={lineIndex} className="flex items-start ml-4 mb-1">
                <span className="text-gray-900 dark:text-gray-300 mr-2 mt-1">•</span>
                <span className="text-gray-700 dark:text-gray-200">{line.substring(1).trim()}</span>
              </div>
            );
          } else if (line.includes(':')) {
            const [heading, ...rest] = line.split(':');
            return (
              <div key={lineIndex} className="mb-2">
                <h4 className="font-semibold text-gray-800 dark:text-gray-100 inline">{heading.trim()}:</h4>
                {rest.length > 0 && (
                  <span className="text-gray-700 dark:text-gray-200"> {rest.join(':').trim()}</span>
                )}
              </div>
            );
          } else {
            return (
              <p key={lineIndex} className="text-gray-700 dark:text-gray-200 mb-2">
                {line}
              </p>
            );
          }
        })}
      </div>
    ));
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-gray-800 to-gray-900 dark:from-gray-900 dark:to-black px-6 py-8 sm:px-10 sm:py-12">
            <div className="text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white uppercase tracking-wide mb-4">
                Terms & Conditions
              </h1>
              <p className="text-lg md:text-xl text-gray-300 uppercase tracking-wider">
                Booking Policies & Guidelines
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8 lg:p-10">
            {/* Intro */}
            <div className="mb-10 pb-8 border-b border-gray-100 dark:border-gray-700">
              <p className="text-gray-700 dark:text-gray-200 text-base md:text-lg leading-relaxed">
                At Wheel Master Driving Academy, we aim to deliver reliable, safe, and high-quality driving instruction. 
                This policy sets out clear guidelines to protect both students and instructors. By booking lessons with us, 
                students agree to the terms below.
              </p>
            </div>

            {/* Sections */}
            <div className="space-y-8">
              {termsSections.map((section) => (
                <div 
                  key={section.id} 
                  id={section.anchorId}
                  className="group transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg p-5 -mx-2 scroll-mt-24"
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
                        <div className="text-gray-700 dark:text-gray-200 leading-relaxed">
                          {renderContent(section.content)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact */}
            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  Need Assistance?
                </h3>
                <p className="text-gray-700 dark:text-gray-200 mb-5">
                  If you have any questions about our terms and conditions, please contact us:
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-gray-700 dark:text-gray-200 mb-4">
                  <div>
                    <span className="font-medium">Phone: </span>
                    <a href="tel:0481488216" className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 underline">
                      0481 488 216
                    </a>
                  </div>
                  <div>
                    <span className="font-medium">Email: </span>
                    <a href="mailto:wheelmaster@outlook.com.au" className="text-blue-700 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300 underline">
                      wheelmaster@outlook.com.au
                    </a>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  We may update these Terms & Conditions from time to time. The latest version will always be available on this page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Termsandcondition;