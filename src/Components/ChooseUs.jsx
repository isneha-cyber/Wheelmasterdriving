// src/Components/ChooseUs.jsx
import {
  CarIcon,
  CircleCheck,
  StarIcon,
  Clock,
  LifeBuoy,
  Dock,
  Gauge,
  LocationEditIcon
} from 'lucide-react';
import { FaMoneyBill } from 'react-icons/fa';

const ChooseUs = () => {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-12 mb-16">
          <div className="lg:w-1/2 w-full">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 relative pb-4">
              Why Learners Choose Us
              <span className="absolute bottom-0 left-0 w-16 h-[3px] bg-blue-600"></span>
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-12">
              At Wheel Master Driving Academy your success is our priority. We take pride in guiding each student toward becoming an independent and safe driver not just for the test, but for the journey ahead.
              Join us and take the first step toward driving with confidence!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CarIcon className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Experienced, certified instructor</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Flexible lesson times</span>
                </li>
                <li className="flex items-start gap-3">
                  <CircleCheck className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Drive with Confidence in fully Secured Vehicle.</span>
                </li>
              </ul>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <LocationEditIcon className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Local area Knowledge</span>
                </li>
                <li className="flex items-start gap-3">
                  <StarIcon className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Supportive and friendly learning environment</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaMoneyBill className="text-blue-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Affordable pricing</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Fixed Image Section */}
          <div className="lg:w-1/2 w-full mt-8 lg:mt-0">
            <div className="relative max-w-lg mx-auto lg:mx-0">
              <div className="relative z-10 rounded-lg overflow-hidden ">
                <img
                  src="/images/pp.jpeg"
                  alt="Driving school instructor with student"
                  className=" w-full h-[50vh] sm:h-[80vh] object-cover "
                  loading="lazy"
                />
              </div>
              
              {/* Decorative elements - hidden on mobile, visible on medium+ screens */}
              <div className="absolute -bottom-4 -left-4 bg-blue-100 dark:bg-blue-900/30 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-lg -z-10 hidden sm:block"></div>
              <div className="absolute -top-4 -right-4 bg-yellow-100 dark:bg-yellow-900/20 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-lg -z-10 hidden sm:block"></div>
              
              {/* Optional: Add a subtle border or shadow on mobile */}
              <div className="absolute inset-0 border-4 border-transparent rounded-lg sm:border-blue-50 dark:sm:border-gray-800/50 pointer-events-none hidden sm:block"></div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-0">
          <div className="bg-[#005dbe] hover:bg-blue-700 transition-colors p-6 text-white flex flex-col items-center text-center">
            <LifeBuoy size={32} className="mb-3" />
            <h3 className="font-medium text-lg">Comfortable Vehicles</h3>
            <p className="text-blue-100 dark:text-blue-200 text-sm mt-1">Modern, well-maintained cars</p>
          </div>
          <div className="bg-[#1d6bbb] hover:bg-blue-800 transition-colors p-6 text-white flex flex-col items-center text-center">
            <Dock size={32} className="mb-3" />
            <h3 className="font-medium text-lg">Professional Training</h3>
            <p className="text-blue-100 dark:text-blue-200 text-sm mt-1">Certified instructors</p>
          </div>
          <div className="bg-[#2478ce] hover:bg-blue-700 transition-colors p-6 text-white flex flex-col items-center text-center">
            <CarIcon size={32} className="mb-3" />
            <h3 className="font-medium text-lg">Driving Master</h3>
            <p className="text-blue-100 dark:text-blue-200 text-sm mt-1">Comprehensive programs</p>
          </div>
          <div className="bg-[#2c87e4] hover:bg-blue-800 transition-colors p-6 text-white flex flex-col items-center text-center">
            <Gauge size={32} className="mb-3" />
            <h3 className="font-medium text-lg">Flexible Schedule</h3>
            <p className="text-blue-100 dark:text-blue-200 text-sm mt-1">Day & evening classes</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChooseUs;