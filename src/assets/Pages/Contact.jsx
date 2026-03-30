import React, { useState } from "react";
import Footer from "../../Components/Footer";
import LocationMap from "../../Components/LocationMap";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", phone: "", message: "" });

      // Hide success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };


return (
  <>
    <section className="relative overflow-hidden h-[60vh]">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/images/bg.webp"
          alt="Banner background"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />

        {/* Gradient overlay — already dark-friendly */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-transparent" />
      </div>

      <div className="relative container mx-auto h-full flex justify-center items-center px-4">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact</h1>
        </div>
      </div>
    </section>

    {/* Main content area: added dark:bg-gray-900 */}
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-5xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4 sm:text-5xl">
            Get In Touch With Us
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Ready to start your driving journey? Got a question or need help
            booking your first lesson? We're here to help! Whether you're a
            beginner, an overseas licence holder, or just looking to sharpen
            your skills, feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Contact Information Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 border-b pb-2 border-blue-100 dark:border-blue-900/30">
                Contact Information
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: "phone",
                    title: "Phone",
                    content: "0481 488 216",
                    note: "Available 8am-6pm weekdays",
                  },
                  {
                    icon: "email",
                    title: "Email",
                    content: "Wheelmaster@outlook.com.au",
                    note: "We'll get back to you as soon as possible",
                  },
                  {
                    icon: "location",
                    title: "Location",
                    content: ["Based in Mandurah", "Serving surrounding suburbs"],
                  },
                  {
                    icon: "hours",
                    title: "Hours",
                    content: null,
                    hours: true,
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900/20 p-2 rounded-lg">
                      {/* Icons remain same color for contrast */}
                      <svg
                        className="h-6 w-6 text-blue-600 dark:text-blue-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        {/* ... your path data unchanged ... */}
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-600 dark:text-gray-300">
                        {item.title}
                      </h3>
                      {item.hours ? (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <p className="text-gray-900 dark:text-white font-semibold">
                              Monday-Saturday
                            </p>
                            <p className="text-gray-600 dark:text-gray-400">6am - 8pm</p>
                          </div>
                          <div>
                            <p className="text-gray-900 dark:text-white font-semibold">Sunday</p>
                            <p className="text-gray-600 dark:text-gray-400">
                              Booking by Appointment
                            </p>
                          </div>
                        </div>
                      ) : item.title === "Location" ? (
                        <>
                          <p className="text-gray-900 dark:text-white font-semibold">
                            Based in Mandurah
                          </p>
                          <p className="text-gray-900 dark:text-white font-semibold">
                            Serving surrounding suburbs
                          </p>
                        </>
                      ) : (
                        <>
                          {item.title === "Email" ? (
                            <a
                              href="mailto:Wheelmaster@outlook.com.au"
                              className="text-gray-900 dark:text-white font-semibold hover:underline">
                              Wheelmaster@outlook.com.au
                            </a>
                          ) : (
                            <p className="text-gray-900 dark:text-white font-semibold">
                              {item.content}
                            </p>
                          )}
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {item.note}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media Links */}
            <div className="bg-gray-50 dark:bg-gray-700/30 px-8 py-6">
              <h3 className="text-lg font-medium text-gray-700 dark:text-gray-200 mb-4">
                Connect With Us
              </h3>
              <div className="flex space-x-4">
                {["Facebook", "Twitter", "Instagram"].map((platform, i) => (
                  <a
                    key={i}
                    href="#"
                    className="text-gray-500 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors">
                    <span className="sr-only">{platform}</span>
                    {/* Keep SVGs as-is; they inherit text color */}
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      {/* ... your paths unchanged ... */}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 border-b pb-2 border-blue-100 dark:border-blue-900/30">
                Send Us a Message
              </h2>

              {submitSuccess && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4 mb-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                        {/* ... path unchanged ... */}
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        Thank you for your message! We'll get back to you as soon as possible.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="block w-full border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm py-3 px-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="block w-full border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm py-3 px-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="block w-full border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm py-3 px-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                      placeholder="(123) 456-7890"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="block w-full border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm py-3 px-4 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
                    placeholder="Tell us how we can help..."></textarea>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200 ${
                      isSubmitting ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"
                    }`}>
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <LocationMap />
      <Footer />
    </div>
  </>
);
};

export default Contact;
