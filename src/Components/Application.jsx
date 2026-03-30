import {
	Calendar,
	PersonStanding,
	TrafficCone,
	Mail,
	Phone,
	Clock,
	Car,
	BookOpen,
	User
} from 'lucide-react'
import React, {useState} from 'react'

const Application = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		date: '',
		course: '',
		carType: ''
	})

	const handleChange = (e) => {
		const {name, value} = e.target
		setFormData(prev => ({
			...prev,
			[name]: value
		}))
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		console.log('Form submitted:', formData)
		alert('Application submitted successfully!')
	}

	return (
		<div className="px-4 py-12 dark:bg-gray-900 dark:text-white">
			<div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto">
				{/* Image Section */}
				<div className="w-full">
					<img className="w-full h-full object-cover " src="/images/application.jpg" alt="Driving lesson in progress"/>
				</div>

				{/* Benefits Section */}
				<div className="bg-black text-white max-w-3xl mx-auto flex flex-col px-6 py-10 sm:py-16 md:px-8">
					<div className="space-y-8">
						<div className="flex items-start gap-4">
							<div className="bg-gray-600 p-2 rounded-full mt-1 flex-shrink-0">
								<Calendar className="h-5 w-5"/>
							</div>
							<div>
								<h3 className="text-md font-semibold relative">Flexible Schedule
									<span className="absolute bottom-[-10px] left-0 w-16 h-[3px] bg-gray-600"></span>
								</h3>
								<p className="text-gray-400 mt-4">
									Choose lesson times that fit your busy lifestyle with morning, afternoon, and evening slots available.
								</p>
							</div>
						</div>

						<div className="flex items-start gap-4">
							<div className="bg-gray-600 p-2 rounded-full mt-1 flex-shrink-0">
								<TrafficCone className="h-5 w-5"/>
							</div>
							<div>
								<h3 className="text-md font-semibold relative">Special Classes
									<span className="absolute bottom-[-10px] left-0 w-16 h-[3px] bg-gray-600"></span>
								</h3>
								<p className="text-gray-400 mt-4">
									Customized lessons for nervous drivers, refresher courses, and advanced driving techniques.
								</p>
							</div>
						</div>

						<div className="flex items-start gap-4">
							<div className="bg-gray-600 p-2 rounded-full mt-1 flex-shrink-0">
								<PersonStanding className="h-5 w-5"/>
							</div>
							<div>
								<h3 className="text-md font-semibold relative">Modern Vehicles
									<span className="absolute bottom-[-10px] left-0 w-16 h-[3px] bg-gray-600"></span>
								</h3>
								<p className="text-gray-400 mt-4">
									Learn in our fleet of late-model cars equipped with dual controls for maximum safety.
								</p>
							</div>
						</div>
					</div>
				</div>

				{/* Application Form Section */}
				<div className="bg-white dark:bg-gray-900 px-6 sm:px-8 py-4 dark:text-white/90">
					<h2 className="text-2xl font-bold mb-8 ">Apply Now</h2>

					<form onSubmit={handleSubmit}
						className="space-y-6 bg-white dark:bg-gray-900 dark:text-white/90">
						{/* Full Name Field */}
						<div>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<User className="h-5 w-5 text-gray-400"/>
								</div>
								<input type="text" name="name"
									value={
										formData.name
									}
									onChange={handleChange}
									className="w-full pl-10 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
									placeholder="Your Name"
									required/>
							</div>
						</div>

						{/* Email Field */}
						<div>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<Mail className="h-5 w-5 text-gray-400"/>
								</div>
								<input type="email" name="email"
									value={
										formData.email
									}
									onChange={handleChange}
									className="w-full pl-10 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
									placeholder="your@email.com"
									required/>
							</div>
						</div>

						{/* Phone Number Field */}
						<div>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<Phone className="h-5 w-5 text-gray-400"/>
								</div>
								<input type="tel" name="phone"
									value={
										formData.phone
									}
									onChange={handleChange}
									className="w-full pl-10 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
									placeholder="+61 (123) 456-7890"
									required/>
							</div>
						</div>

						{/* Date & Time Field */}
						<div>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<Clock className="h-5 w-5 text-gray-400"/>
								</div>
								<input type="datetime-local" name="date"
									value={
										formData.date
									}
									onChange={handleChange}
									className="w-full pl-10 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
									required/>
							</div>
						</div>

						<div className="flex flex-col sm:flex-row justify-center items-center gap-4">
							{/* Course Type Field */}
							<div className="w-full sm:w-auto">
								<div className="relative">
									<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
										<BookOpen className="h-5 w-5 text-gray-400"/>
									</div>
									<select name="course"
										value={
											formData.course
										}
										onChange={handleChange}
										className="w-full pl-10 pr-4 py-3 border bg-white text-black dark:bg-gray-900 dark:text-white  border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none outline-none  transition"
										required>
										<option value="">Select a course</option>
										<option value="beginner">Beginner Course</option>
										<option value="intermediate">Intermediate Course</option>
										<option value="advanced">Advanced Driving</option>
										<option value="refresher">Refresher Course</option>
									</select>
								</div>
							</div>

							{/* Car Type Field */}
							<div className="w-full sm:w-auto">
								<div className="relative">
									<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
										<Car className="h-5 w-5 text-gray-400"/>
									</div>
									<select name="carType"
										value={
											formData.carType
										}
										onChange={handleChange}
										className="w-full pl-10 pr-4 py-3 border border-gray-300 bg-white text-black dark:bg-gray-900 dark:text-white rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none outline-none  transition"
										required>
										<option value="disabled">Automatic Transmission</option>
										
									</select>
								</div>
							</div>

							
						</div>

						{/* Submit Button */}
						<button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition duration-300 mt-4">
							Send Inquiry
						</button>
					</form>
				</div>
			</div>
		</div>
	)
}

export default Application
