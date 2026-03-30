// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Footer from "../../Components/Footer";
// import emailjs from "emailjs-com";
// import toast from "react-hot-toast";

// const BookNow = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     vehicleType: "automatic",
//     lessonType: "beginner",
//     location: "mandurah",
//     date: "",
//     time: "",
//     specialRequests: "",
//   });

//   const scrollToTermsSection = (sectionId) => {
//     const navigateToTerms = () => {
//       navigate(`/terms`, { state: { scrollTo: sectionId } });
//     };

//     navigateToTerms();
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
//     const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
//     const userID = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

//     const templateParams = {
//       fullName: formData.fullName,
//       email: formData.email,
//       phone: formData.phone,
//       vehicleType: formData.vehicleType,
//       lessonType: formData.lessonType,
//       location: formData.location,
//       date: formData.date,
//       time: formData.time,
//       specialRequests: formData.specialRequests,
//     };

//     emailjs
//       .send(serviceID, templateID, templateParams, userID)
//       .then((response) => {
//         console.log("Email sent successfully!", response.status, response.text);
//         toast.success(
//           "Your driving lesson has been booked! We will confirm shortly."
//         );

//         // Reset form after successful submission
//         setFormData({
//           fullName: "",
//           email: "",
//           phone: "",
//           vehicleType: "automatic",
//           lessonType: "beginner",
//           location: "mandurah",
//           date: "",
//           time: "",
//           specialRequests: "",
//         });
//       })
//       .catch((error) => {
//         console.error("Failed to send email:", error);
//         toast.error(
//           "There was an issue sending your request. Please try again later."
//         );
//       });
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
//         {/* Hero Section */}
//         <div className="bg-blue-700 text-white py-12">
//           <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//             <h1 className="text-4xl font-bold mb-4">
//               Book Your Driving Lesson
//             </h1>
//             <p className="text-xl text-blue-100 max-w-2xl mx-auto">
//               Get started on your driving journey with our expert instructors
//             </p>
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//           <div className="flex flex-col lg:flex-row gap-8">
//             {/* Booking Form Card */}
//             <div className="lg:w-2/3">
//               <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
//                 <div className="p-6 sm:p-8">
//                   <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
//                     Lesson Details
//                   </h2>
//                   <p className="text-gray-600 dark:text-gray-300 mb-6">
//                     Fill in your information to schedule your lesson
//                   </p>

//                   <form onSubmit={handleSubmit} className="space-y-6">
//                     {/* Full Name & Email */}
//                     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
//                       <div className="sm:col-span-1">
//                         <label
//                           htmlFor="fullName"
//                           className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                           Full Name <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           type="text"
//                           id="fullName"
//                           name="fullName"
//                           value={formData.fullName}
//                           onChange={handleChange}
//                           required
//                           className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                           placeholder="John Doe"
//                         />
//                       </div>

//                       <div className="sm:col-span-1">
//                         <label
//                           htmlFor="email"
//                           className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                           Email <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           type="email"
//                           id="email"
//                           name="email"
//                           value={formData.email}
//                           onChange={handleChange}
//                           required
//                           className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                           placeholder="your@email.com"
//                         />
//                       </div>
//                     </div>

//                     {/* Phone */}
//                     <div>
//                       <label
//                         htmlFor="phone"
//                         className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                         Phone <span className="text-red-500">*</span>
//                       </label>
//                       <input
//                         type="tel"
//                         id="phone"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         placeholder="(123) 456-7890"
//                       />
//                     </div>

//                     {/* Vehicle Type */}
//                     <div>
//                       <label
//                         htmlFor="vehicleType"
//                         className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                         Vehicle Type
//                       </label>
//                       <select
//                         id="vehicleType"
//                         name="vehicleType"
//                         value={formData.vehicleType}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//                         <option value="automatic">Automatic</option>
//                       </select>
//                     </div>

//                     {/* Lesson Type */}
//                     <div>
//                       <label
//                         htmlFor="lessonType"
//                         className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                         Lesson Type
//                       </label>
//                       <select
//                         id="lessonType"
//                         name="lessonType"
//                         value={formData.lessonType}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//                         <option value="conversion">
//                           International license conversion
//                         </option>
//                         <option value="beginner">Beginner</option>
//                         <option value="intermediate">Intermediate</option>
//                         <option value="advanced">Advanced</option>
//                         <option value="refresher">Refresher</option>
//                         <option value="test-preparation">
//                           Test Preparation
//                         </option>
//                       </select>
//                     </div>

//                     {/* Location  */}
//                     <div>
//                       <label
//                         htmlFor="location"
//                         className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                         Location
//                       </label>
//                       <select
//                         id="location"
//                         name="location"
//                         value={formData.location}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
//                         <option value="mandurah">Mandurah</option>
//                         <option value="meadow-springs">Meadow Springs</option>
//                         <option value="silver-sands">Silver Sands</option>
//                         <option value="lakelands">Lakelands</option>
//                         <option value="dudley-park">Dudley Park</option>
//                         <option value="ravenswood">Ravenswood</option>
//                         <option value="wannanup">Wannanup</option>
//                         <option value="falcon">Falcon</option>
//                         <option value="halls-head">Halls Head</option>
//                         <option value="madora-bay">Madora Bay</option>
//                         <option value="greenfields">Greenfields</option>
//                         <option value="erskine">Erskine</option>
//                         <option value="port-kennedy">Port Kennedy</option>
//                         <option value="secret-harbour">Secret Harbour</option>
//                       </select>
//                     </div>

//                     {/* Date & Time */}
//                     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
//                       <div>
//                         <label
//                           htmlFor="date"
//                           className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                           Date <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           type="date"
//                           id="date"
//                           name="date"
//                           value={formData.date}
//                           onChange={handleChange}
//                           required
//                           className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         />
//                       </div>

//                       <div>
//                         <label
//                           htmlFor="time"
//                           className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                           Time <span className="text-red-500">*</span>
//                         </label>
//                         <input
//                           type="time"
//                           id="time"
//                           name="time"
//                           value={formData.time}
//                           onChange={handleChange}
//                           required
//                           className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         />
//                       </div>
//                     </div>

//                     {/* Special Requests */}
//                     <div>
//                       <label
//                         htmlFor="specialRequests"
//                         className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
//                         Special Requests
//                       </label>
//                       <textarea
//                         id="specialRequests"
//                         name="specialRequests"
//                         rows={3}
//                         value={formData.specialRequests}
//                         onChange={handleChange}
//                         className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                         placeholder="Any special requirements or notes..."
//                       />
//                     </div>

//                     {/* Terms Agreement */}
//                     <div className="flex items-start">
//                       <div className="flex items-center h-5">
//                         <input
//                           id="termsAgreement"
//                           name="termsAgreement"
//                           type="checkbox"
//                           required
//                           className="h-4 w-4 text-blue-600 dark:text-blue-500 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
//                         />
//                       </div>
//                       <div className="ml-3 text-sm">
//                         <label
//                           htmlFor="termsAgreement"
//                           className="text-gray-700 dark:text-gray-300">
//                           I agree to the{" "}
//                           <a
//                             href="/terms"
//                             className="text-blue-600 dark:text-blue-400 hover:underline">
//                             terms and conditions
//                           </a>{" "}
//                           and{" "}
//                           <button
//                             type="button"
//                             onClick={() =>
//                               scrollToTermsSection("cancellations")
//                             }
//                             className="text-blue-600 dark:text-blue-400 hover:underline focus:outline-none">
//                             cancellation policy
//                           </button>{" "}
//                           <span className="text-red-500">*</span>
//                         </label>
//                       </div>
//                     </div>

//                     {/* Submit Button */}
//                     <button
//                       type="submit"
//                       className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800">
//                       Book Now
//                     </button>
//                   </form>
//                 </div>
//               </div>
//             </div>

//             {/* Sidebar with Map and Info */}
//             <div className="lg:w-1/3 space-y-6">
//               {/* Map Card */}
//               <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
//                 <div className="p-6">
//                   <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
//                     Our Location
//                   </h2>
//                   <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
//                     <iframe
//                       src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d215050.7402328397!2d115.55951078670023!3d-32.62835419108187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327ec8052c132f%3A0xca7f03b36747d813!2sMandurah%20WA%2C%20Australia!5e0!3m2!1sen!2snp!4v1749811350911!5m2!1sen!2snp"
//                       width="100%"
//                       height="300"
//                       style={{ border: 0 }}
//                       allowFullScreen=""
//                       loading="lazy"
//                       title="Driving School Location"
//                       className="rounded-lg"></iframe>
//                   </div>
//                   <div className="mt-4">
//                     <p className="text-gray-600 dark:text-gray-300">
//                       Mandurah, Western Australia
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Contact Info Card */}
//               <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
//                 <div className="p-6">
//                   <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
//                     Contact Information
//                   </h2>
//                   <div className="space-y-4">
//                     <div className="flex items-start">
//                       <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           className="h-6 w-6 text-blue-600 dark:text-blue-400"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor">
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
//                           />
//                         </svg>
//                       </div>
//                       <div className="ml-3">
//                         <h3 className="text-sm font-medium text-gray-900 dark:text-white">
//                           Phone
//                         </h3>
//                         <p className="text-sm text-gray-600 dark:text-gray-300">
//                           <a
//                             href="tel:0481488216"
//                             className="text-blue-600 dark:text-blue-400 hover:underline transition">
//                             0481488216
//                           </a>
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-start">
//                       <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           className="h-6 w-6 text-blue-600 dark:text-blue-400"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor">
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//                           />
//                         </svg>
//                       </div>
//                       <div className="ml-3">
//                         <h3 className="text-sm font-medium text-gray-900 dark:text-white">
//                           Email
//                         </h3>
//                         <p className="text-sm text-gray-600 dark:text-gray-300">
//                           <a
//                             href="mailto:wheelmaster@outlook.com.au"
//                             className="text-blue-600 dark:text-blue-400 hover:underline transition">
//                             wheelmaster@outlook.com.au
//                           </a>
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-start">
//                       <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
//                         <svg
//                           xmlns="http://www.w3.org/2000/svg"
//                           className="h-6 w-6 text-blue-600 dark:text-blue-400"
//                           fill="none"
//                           viewBox="0 0 24 24"
//                           stroke="currentColor">
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth={2}
//                             d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
//                           />
//                         </svg>
//                       </div>
//                       <div className="ml-3">
//                         <h3 className="text-sm font-medium text-gray-900 dark:text-white">
//                           Hours
//                         </h3>
//                         <p className="text-sm text-gray-600 dark:text-gray-300">
//                           <span className="font-medium">Monday-Saturday:</span>{" "}
//                           6am - 8pm
//                           <br />
//                           <span className="font-medium">Sunday:</span> Booking
//                           by Appointment
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default BookNow;




import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../../Components/Footer";
import emailjs from "emailjs-com";
import toast from "react-hot-toast";

const BookNow = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    vehicleType: "automatic",
    lessonType: "beginner",
    location: "mandurah",
    date: "",
    time: "",
    specialRequests: "",
  });

  const scrollToTermsSection = (sectionId) => {
    const navigateToTerms = () => {
      navigate(`/terms`, { state: { scrollTo: sectionId } });
    };

    navigateToTerms();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const userID = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Combine vehicleType, location, and specialRequests into one field
    const combinedSpecialRequests = `
Vehicle Type: ${formData.vehicleType}
Location: ${formData.location}
${
  formData.specialRequests
    ? `Additional Requests: ${formData.specialRequests}`
    : ""
}
`.trim();

    const templateParams = {
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      lessonType: formData.lessonType,
      date: formData.date,
      time: formData.time,
      specialRequests: combinedSpecialRequests, // Using the combined field
    };

    emailjs
      .send(serviceID, templateID, templateParams, userID)
      .then((response) => {
        console.log("Email sent successfully!", response.status, response.text);
        toast.success(
          "Your driving lesson has been booked! We will confirm shortly."
        );

        // Reset form after successful submission
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          vehicleType: "automatic",
          lessonType: "beginner",
          location: "mandurah",
          date: "",
          time: "",
          specialRequests: "",
        });
      })
      .catch((error) => {
        console.error("Failed to send email:", error);
        toast.error(
          "There was an issue sending your request. Please try again later."
        );
      });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Hero Section */}
        <div className="bg-blue-700 text-white py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold mb-4">
              Book Your Driving Lesson
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Get started on your driving journey with our expert instructors
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Booking Form Card */}
            <div className="lg:w-2/3">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    Lesson Details
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    Fill in your information to schedule your lesson
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Full Name & Email */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="sm:col-span-1">
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          id="fullName"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="sm:col-span-1">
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
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="(123) 456-7890"
                      />
                    </div>

                    {/* Lesson Type */}
                    <div>
                      <label
                        htmlFor="lessonType"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                        Lesson Type
                      </label>
                      <select
                        id="lessonType"
                        name="lessonType"
                        value={formData.lessonType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option value="conversion">
                          International license conversion
                        </option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                        <option value="refresher">Refresher</option>
                        <option value="test-preparation">
                          Test Preparation
                        </option>
                      </select>
                    </div>

                    {/* Vehicle Type */}
                    <div>
                      <label
                        htmlFor="vehicleType"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                        Vehicle Type
                      </label>
                      <select
                        id="vehicleType"
                        name="vehicleType"
                        value={formData.vehicleType}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option value="automatic">Automatic</option>
                      </select>
                    </div>

                    {/* Location  */}
                    <div>
                      <label
                        htmlFor="location"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                        Location
                      </label>
                      <select
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option value="mandurah">Mandurah</option>
                        <option value="meadow-springs">Meadow Springs</option>
                        <option value="silver-sands">Silver Sands</option>
                        <option value="lakelands">Lakelands</option>
                        <option value="dudley-park">Dudley Park</option>
                        <option value="ravenswood">Ravenswood</option>
                        <option value="wannanup">Wannanup</option>
                        <option value="falcon">Falcon</option>
                        <option value="halls-head">Halls Head</option>
                        <option value="madora-bay">Madora Bay</option>
                        <option value="greenfields">Greenfields</option>
                        <option value="erskine">Erskine</option>
                        <option value="port-kennedy">Port Kennedy</option>
                        <option value="secret-harbour">Secret Harbour</option>
                      </select>
                    </div>

                    {/* Date & Time */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="date"
                          className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                          Date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="time"
                          className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                          Time <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="time"
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label
                        htmlFor="specialRequests"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
                        Special Requests
                      </label>
                      <textarea
                        id="specialRequests"
                        name="specialRequests"
                        rows={3}
                        value={formData.specialRequests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Any special requirements or notes..."
                      />
                    </div>

                    {/* Terms Agreement */}
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="termsAgreement"
                          name="termsAgreement"
                          type="checkbox"
                          required
                          className="h-4 w-4 text-blue-600 dark:text-blue-500 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded"
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label
                          htmlFor="termsAgreement"
                          className="text-gray-700 dark:text-gray-300">
                          I agree to the{" "}
                          <a
                            href="/terms"
                            className="text-blue-600 dark:text-blue-400 hover:underline">
                            terms and conditions
                          </a>{" "}
                          and{" "}
                          <button
                            type="button"
                            onClick={() =>
                              scrollToTermsSection("cancellations")
                            }
                            className="text-blue-600 dark:text-blue-400 hover:underline focus:outline-none">
                            cancellation policy
                          </button>{" "}
                          <span className="text-red-500">*</span>
                        </label>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg transition duration-300 transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800">
                      Book Now
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Sidebar with Map and Info */}
            <div className="lg:w-1/3 space-y-6">
              {/* Map Card */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                    Our Location
                  </h2>
                  <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d215050.7402328397!2d115.55951078670023!3d-32.62835419108187!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a327ec8052c132f%3A0xca7f03b36747d813!2sMandurah%20WA%2C%20Australia!5e0!3m2!1sen!2snp!4v1749811350911!5m2!1sen!2snp"
                      width="100%"
                      height="300"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      title="Driving School Location"
                      className="rounded-lg"></iframe>
                  </div>
                  <div className="mt-4">
                    <p className="text-gray-600 dark:text-gray-300">
                      Mandurah, Western Australia
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Info Card */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                    Contact Information
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-blue-600 dark:text-blue-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                          Phone
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          <a
                            href="tel:0481488216"
                            className="text-blue-600 dark:text-blue-400 hover:underline transition">
                            0481488216
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-blue-600 dark:text-blue-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                          Email
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          <a
                            href="mailto:wheelmaster@outlook.com.au"
                            className="text-blue-600 dark:text-blue-400 hover:underline transition">
                            wheelmaster@outlook.com.au
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex-shrink-0 bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6 text-blue-600 dark:text-blue-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                          Hours
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          <span className="font-medium">Monday-Saturday:</span>{" "}
                          6am - 8pm
                          <br />
                          <span className="font-medium">Sunday:</span> Booking
                          by Appointment
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BookNow;
