import React, { useEffect, useState } from 'react';
import {
	FiSearch,
	FiArrowRight,
	FiClock,
	FiUser,
	FiCalendar,
	FiBookmark
} from 'react-icons/fi';
import Footer from '../../Components/Footer';
import { Link } from 'react-router-dom';

const DrivingSchoolBlog = () => {
	const [blog, setBlog] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	const recentPosts = [
		{
			id: 3,
			title: "Parallel Parking Made Easy: Step-by-Step Visual Guide",
			excerpt: "Master this challenging maneuver with our illustrated step-by-step instructions.",
			category: "Driving Skills",
			date: "Apr 28, 2024",
			readTime: "6 min read",
			author: "Instructor John"
		},
		{
			id: 4,
			title: "How to Teach Your Teen to Drive: Parent's Handbook",
			excerpt: "A comprehensive guide for parents navigating the learner driver process.",
			category: "Parent Resources",
			date: "Apr 15, 2024",
			readTime: "10 min read",
			author: "Instructor Lisa"
		},
		{
			id: 5,
			title: "Understanding Right-of-Way Rules in Complex Intersections",
			excerpt: "Clear explanations of who has priority in confusing traffic situations.",
			category: "Laws & Regulations",
			date: "Mar 30, 2024",
			readTime: "7 min read",
			author: "Instructor David"
		},
		{
			id: 6,
			title: "Pre-Trip Vehicle Checks Every Driver Should Know",
			excerpt: "Essential maintenance checks to ensure your car is road-ready.",
			category: "Vehicle Maintenance",
			date: "Mar 22, 2024",
			readTime: "4 min read",
			author: "Instructor Maria"
		}, {
			id: 7,
			title: "Overcoming Driving Anxiety: Techniques That Work",
			excerpt: "Proven methods to build confidence behind the wheel.",
			category: "Safety",
			date: "Mar 15, 2024",
			readTime: "9 min read",
			author: "Instructor Sarah"
		}, {
			id: 8,
			title: "The Science of Defensive Driving",
			excerpt: "How anticipating other drivers' actions can prevent accidents.",
			category: "Safety",
			date: "Feb 28, 2024",
			readTime: "11 min read",
			author: "Instructor Mark"
		}
	];

	const imgurl = import.meta.env.VITE_IMAGE_PATH;

	useEffect(() => {
		const fetchBlog = async () => {
			try {
				setLoading(true);
				const response = await fetch("https://booking.wheelmasterdriving.com.au/api/ourblog");
				if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
				const data = await response.json();
				if (Array.isArray(data)) {
					setBlog(data);
				} else if (data?.data && Array.isArray(data.data)) {
					setBlog(data.data);
				} else if (data?.blogs && Array.isArray(data.blogs)) {
					setBlog(data.blogs);
				} else if (data?.posts && Array.isArray(data.posts)) {
					setBlog(data.posts);
				} else if (data && typeof data === 'object') {
					setBlog([data]);
				} else {
					setBlog([]);
					console.warn("Unexpected API format:", data);
				}
			} catch (error) {
				console.error("Fetch error:", error);
				setError("Failed to load blog posts");
			} finally {
				setLoading(false);
			}
		};
		fetchBlog();
	}, []);

	return (
		<>
			{/* Banner Section — already dark-friendly from prior updates */}
			<section className="relative overflow-hidden h-[60vh]">
				<div className="absolute inset-0 w-full h-full">
					<img 
						src="/images/bg.jpg" 
						alt="Banner background" 
						className="w-full h-full object-cover object-center" 
						loading="eager"
					/>
					<div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-900/70 to-gray-800/30"/>
				</div>
				<div className="relative container mx-auto h-full flex justify-center items-center px-4">
					<div className="max-w-2xl text-gray-100">
						<h1 className="text-4xl md:text-5xl font-bold mb-4">Blog</h1>
						{loading && <p className="text-lg">Loading blog posts...</p>}
						{error && <p className="text-red-400">{error}</p>}
					</div>
				</div>
			</section>

			{/* Main Content */}
			<div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
				{/* Featured Posts */}
				<section className="max-w-6xl mx-auto px-4 py-20">
					<div className="text-center mb-16">
						<span className="inline-block bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 text-sm font-semibold px-4 py-1 rounded-full mb-4">
							Featured Content
						</span>
						<h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
							Must-Read Driving Guides
						</h2>
						<div className="w-20 h-1 bg-blue-600 dark:bg-blue-500 mx-auto"></div>
					</div>

					{loading ? (
						<div className="text-center py-12">
							<p className="text-gray-600 dark:text-gray-400">Loading featured posts...</p>
						</div>
					) : error ? (
						<div className="text-center py-12">
							<p className="text-red-600 dark:text-red-400">{error}</p>
						</div>
					) : !blog || blog.length === 0 ? (
						<div className="text-center py-12">
							<p className="text-gray-600 dark:text-gray-400">No blog posts available</p>
						</div>
					) : (
						<div className="grid md:grid-cols-2 gap-8">
							{blog.map(post => (
								<div 
									key={post.id || post._id || Math.random()}
									className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group"
								>
									<div className="relative h-64 overflow-hidden">
										<img 
											src={`${imgurl}/${post.image}`} 
											alt={post.title || "Blog post image"}
											className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
											onError={(e) => e.currentTarget.src = '/images/placeholder.jpg'}
										/>
										<div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
											<span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
												{post.category || "Uncategorized"}
											</span>
										</div>
									</div>

									<div className="p-8">
										<div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4 space-x-4">
											<span className="flex items-center">
												<FiCalendar className="mr-1.5"/> 
												{post.date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
											</span>
											<span className="flex items-center">
												<FiUser className="mr-1.5"/> 
												Admin
											</span>
										</div>

										<h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4 leading-snug">
											{post.title || "Untitled Post"}
										</h3>
										<p className="text-gray-600 dark:text-gray-300 mb-6">
											{post.short_description || post.description || "No excerpt available"}
										</p>

										<div className="flex justify-between items-center">
											<span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
												<FiClock className="mr-1.5"/> 
												{post.duration || "5 min read"}
											</span>
											<a href={`/blog/${post.slug}`}
												className="text-blue-600 dark:text-blue-400 font-medium flex items-center hover:text-blue-800 dark:hover:text-blue-300 transition-colors group"
											>
												Read More
												<FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1"/>
											</a>
										</div>
									</div>
								</div>
							))}
						</div>
					)}
				</section>

				{/* Recent Articles */}
				<section className="max-w-6xl mx-auto px-4 py-12">
					<div className="text-center mb-16">
						<h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
							Latest Driving Articles
						</h2>
						<p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
							Fresh content to help you become a safer, more confident driver
						</p>
					</div>

					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
						{recentPosts.map(post => (
							<article 
								key={post.id}
								className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
							>
								<div className="p-6 h-full flex flex-col">
									<div className="flex justify-between items-start mb-4">
										<span className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-semibold px-2.5 py-1 rounded-full">
											{post.category}
										</span>
										<button className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400">
											<FiBookmark/>
										</button>
									</div>

									<h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 leading-snug">
										{post.title}
									</h3>
									<p className="text-gray-600 dark:text-gray-300 mb-5 text-sm flex-grow">
										{post.excerpt}
									</p>

									<div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-700">
										<span className="flex items-center">
											<FiCalendar className="mr-1.5"/> 
											{post.date}
										</span>
										<span className="flex items-center">
											<FiUser className="mr-1.5"/> 
											{post.author}
										</span>
									</div>

									<Link 
										to={`/blog/${post.id}`}
										className="mt-6 text-blue-600 dark:text-blue-400 font-medium flex items-center hover:text-blue-800 dark:hover:text-blue-300 transition-colors group"
									>
										Read Article
										<FiArrowRight className="ml-2 transition-transform group-hover:translate-x-1"/>
									</Link>
								</div>
							</article>
						))}
					</div>

					<div className="mt-16 text-center">
						<button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5">
							Load More Articles
						</button>
					</div>
				</section>

				{/* Newsletter */}
				<section className="bg-white dark:bg-gray-800 border-t border-b border-gray-200 dark:border-gray-700 py-20">
					<div className="max-w-4xl mx-auto px-4 text-center">
						<div className="inline-block bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 text-sm font-semibold px-4 py-1 rounded-full mb-4">
							Stay Updated
						</div>
						<h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
							Get Driving Tips Direct to Your Inbox
						</h2>
						<p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
							Join 5,000+ drivers who receive our weekly newsletter with exclusive test strategies and safety updates.
						</p>

						<div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
							<input 
								type="email" 
								placeholder="Your email address" 
								className="flex-grow px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							/>
							<button className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-colors">
								Subscribe
							</button>
						</div>

						<p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
							We respect your privacy. Unsubscribe at any time.
						</p>
					</div>
				</section>

				<Footer/>
			</div>
		</>
	);
};

export default DrivingSchoolBlog;