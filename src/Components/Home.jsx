// import { ArrowRight, Phone, Calendar, Car } from 'lucide-react';

// const Home = () => {
//   return (
//     <div className="bg-[#273552] relative overflow-hidden  dark:bg-white text-gray-900 dark:text-gray-100">
//       {/* Decorative elements */}
//       <div className="absolute top-0 left-0 w-full h-full opacity-5">
//         <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-[#51a2ff] blur-3xl"></div>
//         <div className="absolute bottom-10 right-20 w-40 h-40 rounded-full bg-[#51a2ff] blur-3xl"></div>
//       </div>

//       <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//           {/* Text Content */}
//           <div className="text-white space-y-8">
//             <div className="space-y-6">
//               {/* Badge */}
//               <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#51a2ff]/10 border border-[#51a2ff]/30 text-[#51a2ff] text-sm font-medium">
//                 <Car className="w-4 h-4 mr-2" />
//                 Trusted Driving Academy
//               </div>

//               <h1 className="text-3xl md:text-4xl font-bold font-sans leading-[1.3] tracking-wide">
//                 Master the Road with Confidence at Wheel Master Driving Academy
//               </h1>

//               <p className="text-lg opacity-90 max-w-lg">
//                 Your trusted choice for friendly, professional driving lessons. Whether you're a nervous beginner or preparing for your test, we're here to help you become a confident, safe driver.
//               </p>

//               {/* Features list */}
//               <div className="space-y-4 pt-4">
//                 <div className="flex items-start gap-3">
//                   <div className="mt-1 p-1 bg-[#51a2ff] rounded-full">
//                     <Phone className="w-4 h-4 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="font-medium">Free Pick-Up & Drop-Off</h3>
//                     <p className="text-sm opacity-80">Convenient service for all lessons</p>
//                   </div>
//                 </div>

//                 <div className="flex items-start gap-3">
//                   <div className="mt-1 p-1 bg-[#51a2ff] rounded-full">
//                     <Calendar className="w-4 h-4 text-white" />
//                   </div>
//                   <div>
//                     <h3 className="font-medium">Flexible Scheduling</h3>
//                     <p className="text-sm opacity-80">Evenings & weekends available</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* CTA Buttons */}
//             <div className="flex flex-col-reverse sm:flex-row gap-4 pt-4">
//               <button className="flex items-center gap-3 group">
//                 <div className="rounded-xl px-8 py-3.5 bg-[#51a2ff] text-white font-semibold hover:bg-white hover:text-[#273552] transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-[#51a2ff]/40">
//                   Get Started
//                   <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//                 </div>
//               </button>

//               <button className="rounded-xl w-fit px-8 py-3.5 bg-transparent border-2 border-white/20 text-white font-medium hover:border-[#51a2ff] hover:text-[#51a2ff] transition-all duration-300">
//                 Learn More
//               </button>
//             </div>
//           </div>

//           {/* Image Section */}
//           <div className="relative">
//             <div className="relative rounded-tr-[45%] rounded-bl-[45%] w-full max-w-xl h-[600px] overflow-hidden shadow-2xl border-4 border-white/10">
//               <img
//                 src="/images/bg.jpg"
//                 alt="Driving school car"
//                 className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
//               />
//               {/* Overlay gradient */}
//               <div className="absolute inset-0 bg-gradient-to-t from-[#273552]/20 to-[#273552]/20"></div>
//             </div>

//             {/* Contact Badge */}
//             <div className="absolute sm:top-8 sm:-right-4  top-0 right-4 w-32 h-32 rounded-full bg-white shadow-2xl flex items-center justify-center hover:scale-105 transition-transform group">
//               <div className="relative w-full h-full animate-spin-slow group-hover:animate-spin">
//                 <a target='_blank'  href="tel:123456789">
//                 <svg viewBox="0 0 100 100" className="absolute w-full h-full">
//                   <path id="textPath" d="M20,50a30,30 0 1,1 60,0a30,30 0 1,1 -60,0" fill="none"/>
//                   <text className="text-[8px] tracking-widest font-bold fill-[#273552]">
//                     <textPath  href="#textPath" startOffset="0%">
//                       GET IN TOUCH • GET IN TOUCH • GET IN TOUCH •
//                     </textPath>
//                   </text>
//                 </svg>
//                 </a>
//               </div>

//               {/* Center icon */}
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="bg-[#51a2ff] p-3 rounded-full shadow-md group-hover:rotate-45 transition-transform">
//                   <Phone className="w-5 h-5 text-white" />
//                 </div>
//               </div>
//             </div>

//             {/* Testimonial badge */}
//             <div className="absolute bottom-8 left-4 bg-white p-4 rounded-xl shadow-lg max-w-xs">
//               <div className="flex items-center gap-2">
//                 <div className="flex -space-x-2">
//                   {[1, 2, 3].map((item) => (
//                     <div key={item} className="w-8 h-8 rounded-full bg-[#51a2ff]/20 border-2 border-white"></div>
//                   ))}
//                 </div>
//                 <div>
//                   <div className="flex items-center">
//                     {[...Array(5)].map((_, i) => (
//                       <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
//                         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                       </svg>
//                     ))}
//                   </div>
//                   <p className="text-sm font-medium text-[#273552] mt-1">500+ Happy Students</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;

// src/Components/Home.jsx
import { ArrowRight, Phone, Calendar, Car } from "lucide-react";

const Home = () => {
  return (
    <div className="bg-[#273552] dark:bg-[#0f172a] relative overflow-hidden text-white dark:text-gray-100">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 dark:opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-[#51a2ff] blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-40 h-40 rounded-full bg-[#51a2ff] blur-3xl"></div>
      </div>

      <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-[#51a2ff]/10 border border-[#51a2ff]/30 text-[#51a2ff] text-sm font-medium">
                <Car className="w-4 h-4 mr-2" />
                Trusted Driving Academy
              </div>

              <h1 className="text-3xl md:text-4xl font-bold font-sans leading-[1.3] tracking-wide">
                Master the Road with Confidence at Wheel Master Driving Academy
              </h1>

              <p className="text-lg opacity-90 dark:opacity-80 max-w-lg">
                Your trusted choice for friendly, professional driving lessons.
                Whether you're a nervous beginner or preparing for your test,
                we're here to help you become a confident, safe driver.
              </p>

              {/* Features list */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 bg-[#51a2ff] rounded-full">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium">Free Pick-Up & Drop-Off</h3>
                    <p className="text-sm opacity-80 dark:opacity-70">
                      Convenient service for all lessons
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 bg-[#51a2ff] rounded-full">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium">Flexible Scheduling</h3>
                    <p className="text-sm opacity-80 dark:opacity-70">
                      Evenings & weekends available
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-1 bg-[#51a2ff] rounded-full">
                    <Car className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-medium">Automatic Lesson</h3>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex sm:flex-row gap-4 pt-4">
              <button className="flex items-center gap-3 group">
                <div
                  className="rounded-xl px-8 py-3.5 bg-[#51a2ff] text-white font-semibold 
                  hover:bg-white hover:text-[#273552] dark:hover:bg-gray-100 dark:hover:text-[#0f172a]
                  transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-[#51a2ff]/40">
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>

              <button
                className="rounded-xl w-fit px-8 py-3.5 bg-transparent 
                border-2 border-white/20 dark:border-gray-300/30 
                text-white dark:text-gray-200 
                font-medium hover:border-[#51a2ff] hover:text-[#51a2ff] 
                transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <div
              className="relative rounded-tr-[45%] rounded-bl-[45%] w-full max-w-xl h-[600px] overflow-hidden shadow-2xl 
              border-4 border-white/10 dark:border-gray-600/30">
              <img
                src="/images/bg.jpg"
                alt="Driving school car"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay gradient — slightly lighter in dark mode */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#273552]/20 to-transparent 
                dark:from-[#0f172a]/30 dark:to-transparent"></div>
            </div>

            {/* Contact Badge */}
            <div
              className="absolute sm:top-8 sm:-right-4 top-0 right-4 w-32 h-32 rounded-full 
              bg-white dark:bg-gray-800 shadow-2xl flex items-center justify-center 
              hover:scale-105 transition-transform group">
              <div className="relative w-full h-full animate-spin-slow group-hover:animate-spin">
                <svg viewBox="0 0 100 100" className="absolute w-full h-full">
                  <path
                    id="textPath"
                    d="M20,50a30,30 0 1,1 60,0a30,30 0 1,1 -60,0"
                    fill="none"
                  />
                  <text className="text-[8px] tracking-widest font-bold fill-[#273552] dark:fill-white">
                    <textPath href="#textPath" startOffset="0%">
                      GET IN TOUCH • GET IN TOUCH • GET IN TOUCH •
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#51a2ff] p-3 rounded-full shadow-md group-hover:rotate-45 transition-transform">
                  <Phone className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>

            {/* Testimonial badge */}
            {/* <div className="absolute bottom-8 left-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg max-w-xs">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="w-8 h-8 rounded-full bg-[#51a2ff]/20 border-2 border-white dark:border-gray-700"
                    ></div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-yellow-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm font-medium text-[#273552] dark:text-gray-200 mt-1">
                    500+ Happy Students
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
