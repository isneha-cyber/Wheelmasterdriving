// import React, {useState} from 'react';
// import {useNavigate} from 'react-router-dom';
// import {
// MapPin as LocationOn,
// Mail,
// Phone,
// } from 'lucide-react';
// import { FaFacebook} from 'react-icons/fa';


// const Navbar = () => {
// const [isMenuOpen, setIsMenuOpen] = useState(false);
// const [searchQuery, setSearchQuery] = useState('');
// const navigate = useNavigate();

// const toggleMenu = () => {
// setIsMenuOpen(!isMenuOpen);
// };

// const handleSearch = (e) => {
// e.preventDefault();
// // Handle search functionality
// console.log('Searching for:', searchQuery);
// };

// const navigateTo = (path) => {
// navigate(path);
// setIsMenuOpen(false); // Close mobile menu after navigation
// };

// return (
// <> {/* Top Info Bar */}
// <div className="bg-[#273552] text-white py-3 px-4 hidden md:flex ">
// <div className="max-w-7xl mx-auto">
// <div className="flex flex-col md:flex-row justify-between items-center gap-4">
// <div className="flex items-center gap-3 flex-wrap justify-center">
// <div className="flex items-center gap-2">
// <LocationOn className="text-blue-400 h-4 w-4"/>
// <p className="text-sm">Mandurah, WA, Australia</p>
// </div>
// <div className="hidden md:flex items-center gap-2">
// <Phone className="text-blue-400 h-4 w-4"/>
// <a target='_blank'   href="tel:0481488216">0481488216</a>
// </div>
// <div className="hidden md:flex items-center gap-2">
// <Mail className="text-blue-400 h-4 w-4"/>
// <a target='_blank' href="mailto:wheelmaster@outlook.com.au"> wheelmaster@outlook.com.au</a>
// </div>
// </div>

// <div className="flex items-center gap-4">

// <div className="flex gap-3">
// <a href="https://www.facebook.com/profile.php?id=61575164623852" target='_blank' className="text-gray-400 hover:text-blue-600 transition">
// <FaFacebook className="h-5 w-5"/>
// </a>
// {/* <a href="#" className="text-gray-400 hover:text-blue-600 transition">
// <FaSquareXTwitter className="h-5 w-5"/>
// </a>
// <a href="#" className="text-gray-400 hover:text-blue-600 transition">
// <FaInstagram className="h-5 w-5"/>
// </a>
// <a href="#" className="text-gray-400 hover:text-blue-600 transition">
// <FaYoutube className="h-5 w-5"/>
// </a> */}
// </div>
// </div>
// </div>
// </div>
// </div>

// {/* Main Navigation */}
// <nav className="bg-white shadow-md px-4 sticky top-0 py-2 z-50">
// <div className="max-w-7xl mx-auto">
// <div className="flex justify-between items-center">
// {/* Logo - Make it clickable to home */}
// <div className="flex-shrink-0 cursor-pointer"
// onClick={
// () => {
// navigate('/');
// window.scrollTo({
// top: 0, behavior: 'smooth' // Enables smooth scrolling
// });
// }
// }>
// <img src="/images/logo.png" alt="Driving School Logo" className=" w-40"/>
// </div>

// {/* Desktop Navigation */}
// <div className="hidden lg:flex items-center space-x-8">
// <ul className="flex space-x-8">
// {
// [
// {
// name: 'Home',
// path: '/'
// },
// {
// name: 'About Us',
// path: '/about'
// },
// {
// name: 'Blog',
// path: '/blog'
// },
// {
// name: 'Contact',
// path: '/contact'
// }, {
// name: 'Prices',
// path: '/prices'
// }
// ].map((item) => (
// <li key={
// item.name
// }>
// <button onClick={
// () => {navigateTo(item.path)
// window.scrollTo({
// top: 0, behavior: 'smooth' // Enables smooth scrolling
// });
// }

// }
// className="text-gray-800 hover:text-blue-600 font-medium hover:shadow-2xl transition duration-300 cursor-pointer">
// {
// item.name
// } </button>
// </li>
// ))
// } </ul>

// {/* CTA Button */}
// {/* <a href='https://booking.wheelmasterdriving.com.au/'
// className="bg-[#155dfc]  cursor-pointer text-white px-6 py-2 rounded-md hover:bg-gray-900 font-medium transition duration-300 shadow-md hover:shadow-xl">
// Book Now
// </a> */}

// <button onClick={
// () => navigateTo('/book-now')
// }
// className="bg-[#155dfc]  cursor-pointer text-white px-6 py-2 rounded-md hover:bg-gray-900 font-medium transition duration-300 shadow-md hover:shadow-xl">
// Book Now
// </button>
// </div>

// {/* Mobile menu button */}
// <div className="lg:hidden flex items-center">
// <button onClick={toggleMenu}
// className="text-gray-800 hover:text-amber-500 focus:outline-none">
// <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// {
// isMenuOpen ? (
// <path strokeLinecap="round" strokeLinejoin="round"
// strokeWidth={2}
// d="M6 18L18 6M6 6l12 12"/>
// ) : (
// <path strokeLinecap="round" strokeLinejoin="round"
// strokeWidth={2}
// d="M4 6h16M4 12h16M4 18h16"/>
// )
// } </svg>
// </button>
// </div>
// </div>

// {/* Mobile Navigation */}
// {
// isMenuOpen && (
// <div className="lg:hidden mt-4 ">
// <ul className="flex flex-col space-y-4">
// {
// [
// {
// name: 'Home',
// path: '/'
// },
// {
// name: 'About Us',
// path: '/about'
// },
// {
// name: 'Blog',
// path: '/blog'
// },
// {
// name: 'Contact',
// path: '/contact'
// }, {
// name: 'Prices',
// path: '/prices'
// }
// ].map((item) => (
// <li key={
// item.name
// }>
// <button onClick={
// () => {navigateTo(item.path)
// window.scrollTo({
// top: 0, behavior: 'smooth' // Enables smooth scrolling
// });
// }
// }
// className="block text-gray-800 hover:text-amber-500 font-medium py-2 transition duration-300 w-full text-left">
// {
// item.name
// } </button>
// </li>
// ))
// } </ul>
// <button onClick={
// () => navigateTo('/book-now')
// }
// className="w-full mt-4 mb-8 bg-blue-500 hover:bg-amber-600 text-white px-4 py-2 rounded-md font-medium transition duration-300 shadow-md">
// Book Now
// </button>
// </div>
// )
// } </div>
// </nav>
// </>
// );
// };

// export default Navbar;

// src/Components/Navbar.jsx
import React, {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {
	MapPin as LocationOn,
	Mail,
	Phone,
	Sun,
	Moon
} from 'lucide-react';
import {FaFacebook} from 'react-icons/fa';

const Navbar = ({isDarkMode, toggleDarkMode}) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const navigate = useNavigate();

	const navigateTo = (path) => {
		navigate(path);
		setIsMenuOpen(false);
		window.scrollTo({top: 0, behavior: 'smooth'});
	};

	return (
		<> {/* Top Info Bar */}
			<div className="bg-[#273552] text-white py-3 px-4 hidden md:flex dark:bg-[#121826] ">
				<div className="max-w-7xl mx-auto">
					<div className="flex flex-col md:flex-row justify-between items-center gap-4">
						<div className="flex items-center gap-3 flex-wrap justify-center">
							<div className="flex items-center gap-2">
								<LocationOn className="text-blue-400 h-4 w-4"/>
								<p className="text-sm">Mandurah, WA, Australia</p>
							</div>
							<div className="hidden md:flex items-center gap-2">
								<Phone className="text-blue-400 h-4 w-4"/>
								<a target='_blank' href="tel:0481488216">0481488216</a>
							</div>
							<div className="hidden md:flex items-center gap-2">
								<Mail className="text-blue-400 h-4 w-4"/>
								<a target='_blank' href="mailto:wheelmaster@outlook.com.au">
									wheelmaster@outlook.com.au</a>
							</div>
						</div>

						<div className="flex items-center gap-4">

							<div className="flex gap-3">
								<a href="https://www.facebook.com/profile.php?id=61575164623852" target='_blank' className="text-gray-400 hover:text-blue-600 transition">
									<FaFacebook className="h-5 w-5"/>
								</a>
								{/* <a href="#" className="text-gray-400 hover:text-blue-600 transition">
// <FaSquareXTwitter className="h-5 w-5"/>
// </a>
// <a href="#" className="text-gray-400 hover:text-blue-600 transition">
// <FaInstagram className="h-5 w-5"/>
// </a>
// <a href="#" className="text-gray-400 hover:text-blue-600 transition">
// <FaYoutube className="h-5 w-5"/>
// </a> */} </div>
						</div>
					</div>
				</div>
			</div>

			{/* Main Navigation */}
			<nav className="bg-white dark:bg-[#121826] shadow-md dark:shadow-none px-4 sticky top-0 py-2 z-50 border-b border-gray-200 dark:border-gray-700">
				<div className="max-w-7xl mx-auto">
					<div className="flex justify-between items-center">
						{/* Logo */}
						<div className="flex-shrink-0 cursor-pointer"
							onClick={
								() => navigateTo('/')
						}>
							<img src={
									isDarkMode ? "/images/darklogo.png" : "/images/logo.png"
								}
								alt="Driving School Logo"
								className="w-40 transition-opacity duration-300"/>
						</div>

						{/* Desktop Navigation */}
						<div className="hidden lg:flex items-center space-x-8">
							<ul className="flex space-x-8">
								{
								[
									{
										name: 'Home',
										path: '/'
									},
									{
										name: 'About Us',
										path: '/about'
									},
									{
										name: 'Blog',
										path: '/blog'
									},
									{
										name: 'Contact',
										path: '/contact'
									}, {
										name: 'Prices',
										path: '/prices'
									},
								].map((item) => (
									<li key={
										item.name
									}>
										<button onClick={
												() => navigateTo(item.path)
											}
											className="text-slate-800 dark:text-slate-100 hover:text-[#155dfc] dark:hover:text-blue-400 font-medium transition">
											{
											item.name
										} </button>
									</li>
								))
							} </ul>

							{/* Dark Mode Toggle */}
							<button onClick={toggleDarkMode}
								className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
								aria-label={
									isDarkMode ? "Switch to light mode" : "Switch to dark mode"
							}>
								{
								isDarkMode ? (
									<Sun className="h-5 w-5 text-yellow-500"/>
								) : (
									<Moon className="h-5 w-5 text-gray-700 dark:text-gray-300"/>
								)
							} </button>

							{/* Book Now Button */}
							<button onClick={
									() => navigateTo('/book-now')
								}
								className="bg-[#155dfc] dark:bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-600 font-medium transition shadow-md hover:shadow-lg">
								Book Now
							</button>
						</div>

						{/* Mobile */}
						<div className="lg:hidden flex items-center gap-3">
							<button onClick={toggleDarkMode}
								className="p-1 text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200 transition">
								{
								isDarkMode ? (
									<Sun className="h-5 w-5 text-yellow-500"/>
								) : (
									<Moon className="h-5 w-5"/>
								)
							} </button>

							<button onClick={
									() => setIsMenuOpen(!isMenuOpen)
								}
								className="text-slate-800 dark:text-slate-200 hover:text-amber-500 focus:outline-none">
								<svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									{
									isMenuOpen ? (
										<path strokeLinecap="round" strokeLinejoin="round"
											strokeWidth={2}
											d="M6 18L18 6M6 6l12 12"/>
									) : (
										<path strokeLinecap="round" strokeLinejoin="round"
											strokeWidth={2}
											d="M4 6h16M4 12h16M4 18h16"/>
									)
								} </svg>
							</button>
						</div>
					</div>

					{/* Mobile Menu */}
					{
					isMenuOpen && (
						<div className="lg:hidden mt-4 pb-4">
							<ul className="flex flex-col space-y-3">
								{
								[
									{
										name: 'Home',
										path: '/'
									},
									{
										name: 'About Us',
										path: '/about'
									},
									{
										name: 'Blog',
										path: '/blog'
									},
									{
										name: 'Contact',
										path: '/contact'
									}, {
										name: 'Prices',
										path: '/prices'
									},
								].map((item) => (
									<li key={
										item.name
									}>
										<button onClick={
												() => navigateTo(item.path)
											}
											className="block text-slate-800 dark:text-slate-200 hover:text-amber-500 dark:hover:text-amber-400 font-medium py-2 transition w-full text-left">
											{
											item.name
										} </button>
									</li>
								))
							} </ul>
							<button onClick={
									() => navigateTo('/book-now')
								}
								className="w-full mt-4 bg-[#155dfc] dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition shadow-md">
								Book Now
							</button>
						</div>
					)
				} </div>
			</nav>
		</>
	);
};

export default Navbar;
