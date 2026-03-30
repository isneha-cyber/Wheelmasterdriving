// import React from 'react';

// const Hero2 = () => {
//   return (
//     <>
//     <div className="bg-blue-50 py-16 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto text-center">
//         <h1 className="text-4xl font-bold text-gray-900 mb-6">
//           Learn to Drive with Confidence
//         </h1>
        
//         <p className="text-xl text-gray-600 mb-8">
//           Professional driving lessons tailored to your needs. Get road-ready with our certified instructors.
//         </p>
        
//         <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
//           <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-200">
//             Book a Lesson
//           </button>
//           <button className="bg-white hover:bg-gray-100 text-blue-600 font-medium py-3 px-6 border border-blue-200 rounded-lg transition duration-200">
//             Learn More
//           </button>
//         </div>
//       </div>
       
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto text-center">
//           <div className="bg-white p-12 rounded-lg shadow-sm">
//             <p className="font-bold text-xl text-blue-600">1000+</p>
//             <p className="text-2xl font-semibold">Students Trained</p>
//           </div>
//           <div className="bg-white p-12 rounded-lg shadow-sm">
//             <p className="font-bold text-xl text-blue-600">98%</p>
//             <p className="text-2xl font-semibold">Pass Rate</p>
//           </div>
//           <div className="bg-white p-12 rounded-lg shadow-sm">
//             <p className="font-bold text-xl text-blue-600">10+</p>
//             <p className="text-2xl font-semibold">Years Experience</p>
//           </div>
//           <div className="bg-white p-12 rounded-lg shadow-sm">
//             <p className="font-bold text-xl text-blue-600">5</p>
//             <p className="text-2xl font-semibold">Instructors</p>
//           </div>
//         </div>
//         </div>
//         </>
   
//   );
// };

// export default Hero2;

import {ArrowRight} from 'lucide-react';

const Home = () => {
	return (
		<div className="bg-[#273552]">
			<div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
				<div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
					{/* Text Content */}
					<div className="text-white space-y-8">
						<div className="space-y-6">
							<h2 className="text-3xl font-sans  font-medium">
								<span className="text-[#51a2ff] mr-4">—</span>
								Since 2024
							</h2>
							<h1 className="text-4xl md:text-6xl font-semibold font-sans  leading-[60px] sm:leading-[80px] tracking-[2px] sm:tracking-wide ">
								Experience Best
								<br/>
								<span className="text-[#51a2ff] pt-24 pb-24 ">Driving School 
								</span>
								  <span className='ms-4'>in Australia</span> 
							</h1>
							<p className="text-lg opacity-90 max-w-lg ms-2 pt-8">
								Lorem, ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, numquam?
							</p>
						</div>

						{/* Simplified Button */}
						<button className="flex items-center gap-4 group">
							<div className="rounded-2xl border-2 border-[#2d4f46] px-8 py-3 bg-[#51a2ff] text-white font-medium hover:bg-white hover:text-[#2d4f46] transition-all duration-300 flex items-center gap-3">
								Get Started
								<ArrowRight className="w-5 h-5"/>
							</div>
						</button>
					</div>

					{/* Image Section */}
					<div className="relative">
						<img src="/images/bg.webp" alt="Driving school car" className="rounded-tr-[45%] rounded-bl-[45%] w-full max-w-xl h-[600px] object-cover  shadow-xl"/> {/* Contact Badge */}
						<div className="absolute sm:top-8 sm:right-8  top-[-50px] right-4 w-32 h-32 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform">
							<div className="relative w-full h-full">
								{/* Circular text path */}
								<svg viewBox="0 0 100 100" className="absolute w-full h-full">
									<path id="textPath" d="M20,50a30,30 0 1,1 60,0a30,30 0 1,1 -60,0" fill="none"/>
									<text className="text-[8px]  tracking-widest font-medium fill-[#273552] ">
										<textPath href="#textPath" startOffset="0%">
											GET IN TOUCH • GET IN TOUCH • GET IN TOUCH
										</textPath>
									</text>
								</svg>

								{/* Center icon */}
								<div className="absolute inset-0 flex items-center justify-center">
									<div className="bg-[#51a2ff] p-3 rounded-full">
										<ArrowRight className="w-5 h-5  text-[white]"/>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Home;
