import React from 'react';

const Hero1 = () => {
  // Function to handle button clicks
  const handleBookLesson = () => {
    // You can replace this with your actual navigation logic
    console.log("Redirect to booking page");
    // window.location.href = '/book-lesson'; // Uncomment this if you want basic navigation
  };

  const handleFreeTrial = () => {
    console.log("Redirect to free trial page");
    // window.location.href = '/free-trial';
  };

  return (
    <section className="relative bg-gray-900 text-white overflow-hidden min-h-[600px] flex items-center">
      {/* Background image with overlay */}
      <div className="absolute inset-0 bg-gray-800 z-0">
        <div className="absolute inset-0 bg-black opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent"></div>
      </div>
      
      {/* Hero content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className="z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Become a <span className="text-blue-400">Confident</span> Driver
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-300 max-w-lg">
              Professional driving lessons tailored to your needs. Get your license faster with our certified instructors.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              {/* Using anchor tag as button alternative */}
              <a
                href="#book-lesson" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium text-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-center"
                onClick={(e) => {
                  e.preventDefault();
                  handleBookLesson();
                }}
              >
                Start Learning Today
              </a>
              
              {/* Using div with onClick handler */}
              <div 
                onClick={handleFreeTrial}
                className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-medium text-lg transition-colors duration-200 border border-gray-600 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 text-center"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleFreeTrial()}
              >
                Free Trial Lesson
              </div>
            </div>
            
            {/* Stats sections */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center bg-gray-800/50 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold mr-3 text-blue-400">98%</div>
                <div className="text-sm">Pass Rate</div>
              </div>
              <div className="flex items-center bg-gray-800/50 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold mr-3 text-blue-400">500+</div>
                <div className="text-sm">Students Trained</div>
              </div>
              <div className="flex items-center bg-gray-800/50 px-4 py-2 rounded-lg">
                <div className="text-2xl font-bold mr-3 text-blue-400">10+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>
          </div>
          
          {/* Image placeholder */}
          <div className="relative hidden lg:block z-10 bg-gray-700 rounded-xl h-80 w-full">
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
             <img src="/images/bg1.webp" alt="" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-blue-600 opacity-20 rounded-full filter blur-3xl -z-0"></div>
      <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400 rounded-full filter blur-xl opacity-10 -z-0"></div>
    </section>
  );
};

export default Hero1;