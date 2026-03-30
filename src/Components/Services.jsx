// src/Components/Services.jsx
import { ChevronRight } from 'lucide-react';
import {
  MapPin,
  User,
  Calendar,
  BookOpen,
  Clock,
  Car
} from 'lucide-react';

const ServiceCard = ({ title, description }) => {
  const iconMapping = {
    'Learning Roads': MapPin,
    'Driving Instructors': User,
    'Flexible Scheduling': Calendar,
    'Beginner Courses': BookOpen,
    'Refresher Driving': Clock,
    'Advanced Training': Car
  };

  const IconComponent = iconMapping[title] || ChevronRight;

  return (
    <div className="relative border border-gray-200 dark:border-gray-700 p-4 sm:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 bg-white dark:bg-gray-800">
      {/* Icon Badge */}
      <div className="absolute top-0 right-4 transform -translate-y-1/2 bg-gray-600 dark:bg-gray-700 text-white border-2 border-white dark:border-gray-600 p-2 sm:p-3 rounded-full">
        <IconComponent size={20} className="sm:w-6 sm:h-6" aria-label={title} />
      </div>

      <h3 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2 sm:mb-3">
        {title}
      </h3>
      
      <p className="text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
        {description}
      </p>
      
      <button className="flex items-center gap-1 text-gray-600 dark:text-gray-300 hover:text-blue-800 dark:hover:text-blue-400 font-medium group text-sm sm:text-base">
        Read More
        <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
      </button>
    </div>
  );
};

const Services = () => {
  const services = [
    {
      title: 'Learning Roads',
      description: 'People who already have strong trust relationships with you know you\'re reliable and committed to growth.'
    },
    {
      title: 'Driving Instructors',
      description: 'Our certified instructors are experienced and passionate about teaching safe driving skills to all learners.'
    },
    {
      title: 'Flexible Scheduling',
      description: 'We offer convenient lesson times that fit into your busy lifestyle, including evenings and weekends.'
    },
    {
      title: 'Beginner Courses',
      description: 'Structured lessons designed for first-time drivers to build confidence and master essential driving skills.'
    }, 
    {
      title: 'Refresher Driving',
      description: 'Perfect for those who want to brush up on their driving abilities after a long break or license reinstatement.'
    }, 
    {
      title: 'Advanced Training',
      description: 'Take your driving skills to the next level with advanced training in defensive driving and emergency handling.'
    },
  ];

  return (
    <section className=" bg-white dark:bg-gray-900">
      <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-8 sm:mb-12">
        <p className="text-gray-600 dark:text-gray-400 font-semibold text-sm sm:text-base">
          Main Services
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2 relative inline-block text-gray-900 dark:text-white">
          Our Features
          <span className="absolute bottom-0 left-0 w-12 sm:w-16 h-[2px] sm:h-[3px] bg-gray-600 dark:bg-gray-400"></span>
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {services.map((service, idx) => (
          <ServiceCard key={idx} {...service} />
        ))}
      </div>
      </div>
    </section>
  );
};

export default Services;