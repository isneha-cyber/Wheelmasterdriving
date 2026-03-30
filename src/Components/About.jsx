import React from 'react';

const About = () => {
	return (
		<section className="py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
			<div className="max-w-6xl mx-auto">
				<div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
					<div className="lg:w-1/2">
						<div className="rounded-lg overflow-hidden shadow-xl transform hover:scale-[1.01] transition-all duration-300">
							<img
								src="/images/blog2.avif"
								alt="Driving instructor with student"
								className="w-full h-auto object-cover"
								loading="lazy"
							/>
						</div>
					</div>

					<div className="lg:w-1/2">
						<div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border-l-4 border-blue-600 dark:border-blue-500">
							<h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
								Your Journey to Confident Driving Starts Here
							</h2>
							<p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
								Welcome to
								<span className="font-semibold text-blue-600 dark:text-blue-400 ms-2">
									Wheel Master Driving Academy
								</span>, where safety, confidence, and skill come together behind the wheel.
							</p>
							<p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
								We're more than just a driving school. Our passionate, qualified instructors are committed to helping learners become safe, responsible, and confident drivers for life.
							</p>
						</div>

						<div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
							<div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border-t-2 border-blue-500">
								<h3 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Our Mission</h3>
								<p className="text-sm text-gray-600 dark:text-gray-400">
									To create safe, confident drivers through quality education
								</p>
							</div>
							<div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border-t-2 border-blue-500">
								<h3 className="font-medium text-gray-800 dark:text-gray-200 mb-2">Our Approach</h3>
								<p className="text-sm text-gray-600 dark:text-gray-400">
									Patient, personalized instruction for all skill levels
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;