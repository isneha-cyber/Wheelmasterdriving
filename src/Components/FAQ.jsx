import { Section } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { useLocation } from "react-router-dom";

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#faq-section") {
      const faqSection = document.getElementById("faq-section");
      if (faqSection) {
        setTimeout(() => {
          faqSection.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  const faqs = [
    {
      question: "Do you provide pick-up and drop-off services?",
      answer: "Yes! We provide free pick-up and drop-off within our local service area – home, school, uni, or work – wherever it's convenient for you."
    },
    {
      question: "How long is each lesson?",
      answer: "Our standard lessons are 60 minutes, but we also offer 90-minute, 2 hours and custom-length sessions based on your learning needs."
    },
    {
      question: "How do I book a lesson?",
      answer: "You can call, text, email, or book online through our website. We're happy to help find a time that works best for you."
    },
    {
      question: "What areas do you cover?",
      answer: "We operate in and around Mandurah and surrounding area. Contact us to check if we cover your area."
    },
    {
      question: "Can I use your car for the driving test?",
      answer: "Absolutely. We offer test day packages that include a warm-up lesson and use of the instructor's car for your driving test."
    },
    {
      question: "What's your cancellation policy?",
      answer: "We kindly ask for at least 48 hours' notice for any cancellations or rescheduling. This helps us manage time and offer slots to other learners."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, bank transfer, PayID, Online and card payments. Payment details will be provided upon booking."
    },
    {
      question: "Do you teach nervous or anxious drivers?",
      answer: "Absolutely. We specialise in helping nervous learners feel calm, supported, and in control. Our lessons are patient, judgment-free, and at your pace."
    },
    {
      question: "What happens if it rains or the weather is bad?",
      answer: "Lessons will still go ahead unless the weather is unsafe (like storms or flooding). Driving in light rain is actually good practice – but your safety comes first."
    },
    {
      question: "Can I get a lesson package as a gift for someone else?",
      answer: "Definitely! We offer gift vouchers that make a great present for birthdays, graduations, or learners getting ready for their licence."
    },
    {
      question: "What type of car will I be learning in?",
      answer: "You'll learn in a modern, dual-control vehicle that's regularly serviced, clean, and fully insured – built for comfort, safety, and confidence on the road."
    },
    {
      question: "What safety features does your car have?",
      answer: "Our training vehicles come with modern safety features such as:  • ABS brakes • Reverse camera • Parking sensors • Airbags • Instructor dual-control pedals "
    },
    {
      question: "What do I need to bring for a lesson?",
      answer: "Bring your learner's permit, logbook or app, glasses if needed, and wear closed shoes. Come ready to learn!"
    }
  ];

  return (
    <div id="faq-section" className="py-24 bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-center mb-10">
          Find answers to common questions about our driving courses
        </p>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border-b border-gray-200 dark:border-gray-700 last:border-b-0 transition-colors duration-200 ${
                activeIndex === index 
                  ? 'bg-blue-50 dark:bg-blue-900/20' 
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700/30'
              }`}
            >
              <button
                className="w-full px-6 py-5 text-left focus:outline-none"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100">
                    {faq.question}
                  </h3>
                  <span className="ml-4 text-blue-600 dark:text-blue-400 text-xl font-bold">
                    {activeIndex === index ? '−' : '+'}
                  </span>
                </div>
              </button>

              <div
                id={`faq-answer-${index}`}
                className={`px-6 pb-5 pt-0 text-gray-600 dark:text-gray-300 transition-all duration-300 ${
                  activeIndex === index ? 'block' : 'hidden'
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;