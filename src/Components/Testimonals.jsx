import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Testimonials = () => {
  const navigate = useNavigate();
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const imgurl = import.meta.env.VITE_IMAGE_PATH;

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://booking.wheelmasterdriving.com.au/api/testimonials');
        const result = response.data;

        if (result.status === 'success' && Array.isArray(result.data)) {
          const validatedTestimonials = result.data.map(item => ({
            id: item.id || Math.random().toString(36).substr(2, 9),
            name: item.author_name || 'Anonymous',
            location: '',
            role: item.author_role || 'Student',
            content: item.comment || '',
            rating: 5,
            avatar: item.author_image 
              ? `${imgurl}/${item.author_image}`
              : null
          }));

          setTestimonials(validatedTestimonials);
          setError(null);
        } else {
          setTestimonials([]);
          setError("Invalid data format received from server.");
        }
      } catch (error) {
        console.error("Fetching error", error);
        setError("Failed to load testimonials. Please try again later.");
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const handleButtonClick = () => {
    navigate('/prices');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section className="relative py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading testimonials...</p>
        </div>
      </section>
    );
  }

  if (error && testimonials.length === 0) {
    return (
      <section className="relative py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-900 overflow-hidden">
      {/* Decorative elements — hidden in dark mode for performance/simplicity (optional) */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 dark:opacity-5">
        <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400 dark:bg-blue-600/30 rounded-full mix-blend-multiply filter blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-indigo-400 dark:bg-indigo-600/30 rounded-full mix-blend-multiply filter blur-xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4">
            Success Stories
          </span>
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
            Voices of <span className="text-blue-600 dark:text-blue-400">Confidence</span>
          </h2>
          <div className="mt-6 max-w-2xl mx-auto">
            <p className="text-lg text-gray-700 dark:text-gray-300">
              Don't just take our word for it. Here's what our students have to say about their driving journey with us.
            </p>
          </div>
        </div>

        {/* Testimonial Grid */}
        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="relative group">
                <div className="h-full bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 group-hover:border-blue-200 dark:group-hover:border-blue-500 transition-all duration-300 transform group-hover:-translate-y-2">
                  <div className="absolute top-6 right-6 text-blue-100 dark:text-blue-900/20 text-5xl font-serif">"</div>
                  
                  {/* Rating Stars */}
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300 dark:text-gray-600'}`}
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>

                  <blockquote className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed relative z-10 line-clamp-4">
                    {testimonial.content}
                  </blockquote>

                  <div className="flex items-center mt-8 pt-6 border-t border-gray-100 dark:border-gray-700">
                    <div className="relative">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="h-12 w-12 rounded-full object-cover border-2 border-white dark:border-gray-700 shadow-sm"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://i.pravatar.cc/100?img=${Math.floor(Math.random() * 70) + 1}`;
                        }}
                      />
                      <div className="absolute -bottom-1 -right-1 bg-blue-500 dark:bg-blue-600 rounded-full p-1">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                        </svg>
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                      {testimonial.location && (
                        <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.location}</p>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="absolute inset-0 rounded-xl border-2 border-blue-200 dark:border-blue-500 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No testimonials available at the moment.</p>
          </div>
        )}
        
        {/* CTA at bottom */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-6">Ready to start your driving journey?</p>
          <button 
            className="cursor-pointer px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 text-white font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            onClick={handleButtonClick}
          >
            Book Your First Lesson
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;