import React, { useEffect, useState } from 'react';
import {
	FiCalendar,
	FiUser,
	FiClock,
	FiArrowLeft,
	FiShare2,
	FiBookmark,
	FiTwitter,
	FiFacebook,
	FiLinkedin
} from 'react-icons/fi';
import { useParams, Link } from 'react-router-dom';
import Footer from '../../Components/Footer';

const BlogDetail = () => {
	const { id } = useParams();
	const [post, setPost] = useState(null);
	const [relatedPosts, setRelatedPosts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [loadingRelated, setLoadingRelated] = useState(false);
	const [error, setError] = useState(null);

	const imgurl = import.meta.env.VITE_IMAGE_PATH;

	useEffect(() => {
		const fetchBlogPost = async () => {
			try {
				setLoading(true);
				const response = await fetch(`https://booking.wheelmasterdriving.com.au/api/blog/${id}`.trim());

				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}

				const data = await response.json();
				setPost(data);
				setError(null);
			} catch (error) {
				console.error("Fetching error", error);
				setError("Failed to load blog post");
			} finally {
				setLoading(false);
			}
		};

		fetchBlogPost();
	}, [id]);

	useEffect(() => {
		const fetchRelatedPosts = async () => {
			if (!post) return;

			try {
				setLoadingRelated(true);
				const response = await fetch('https://booking.wheelmasterdriving.com.au/api/ourblog');

				if (!response.ok) {
					throw new Error(`HTTP error! status: ${response.status}`);
				}

				const data = await response.json();

				const filteredPosts = (Array.isArray(data) ? data : (data?.data || [])).filter(blogPost => {
					return blogPost.id !== post.data?.id;
				}).slice(0, 2).map(blogPost => ({
					id: blogPost.id,
					title: blogPost.title,
					category: blogPost.category || "Uncategorized",
					date: blogPost.date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
					readTime: blogPost.duration || "5 min read",
					image: blogPost.image,
					short_description: blogPost.short_description
				}));

				setRelatedPosts(filteredPosts);
			} catch (error) {
				console.error("Error fetching related posts", error);
				setRelatedPosts([]);
			} finally {
				setLoadingRelated(false);
			}
		};

		fetchRelatedPosts();
	}, [post]);

	if (loading) {
		return (
			<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
					<p className="text-gray-600 dark:text-white">Loading blog post...</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Error Loading Blog Post</h1>
					<p className="text-gray-600 dark:text-white mb-4">{error}</p>
					<Link to="/blog" className="text-blue-600 dark:text-white hover:text-blue-300 font-medium transition-colors">
						Return to Blog
					</Link>
				</div>
			</div>
		);
	}

	if (!post) {
		return (
			<div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
				<div className="text-center">
					<h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Blog Post Not Found</h1>
					<Link to="/blog" className="text-blue-600 dark:text-white hover:text-blue-300 font-medium transition-colors">
						Return to Blog
					</Link>
				</div>
			</div>
		);
	}

	return (
		<>
			<div className="bg-white dark:bg-gray-900 min-h-screen">
				<article className="max-w-3xl mx-auto px-6 py-12">
					<div className="mb-6">
						<span className="inline-block text-blue-600 dark:text-white text-sm font-semibold uppercase tracking-wide">
							{post.data.category || "Uncategorized"}
						</span>
					</div>

					<h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight tracking-tight">
						{post.data.title}
					</h1>

					<p className="text-xl text-gray-600 dark:text-white mb-8 leading-relaxed">
						{post.data.short_description}
					</p>

					<div className="flex items-center justify-between pb-8 mb-8 border-b border-gray-100 dark:border-gray-700">
						<div className="flex items-center space-x-4">
							<img
								src={post.authorImage || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"}
								alt={post.author || "Author"}
								className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100 dark:ring-gray-600"
							/>
							<div>
								<p className="font-semibold text-gray-900 dark:text-white">Admin</p>
								<div className="flex items-center text-sm text-gray-500 dark:text-white space-x-3">
									<span>
										{post.data.date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
									</span>
									<span>•</span>
									<span>{post.data.duration || "5 min read"}</span>
								</div>
							</div>
						</div>
					</div>

					<div className="mb-12 rounded-2xl overflow-hidden">
						<img
							src={`${imgurl}/${post.data.image}`}
							alt={post.data.title}
							className="w-full h-[500px] object-cover"
							onError={(e) => {
								e.target.src = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80";
							}}
						/>
					</div>

					{/* Prose content: override all text to white in dark mode */}
					<div
						className="prose prose-lg max-w-none mb-16
              prose-headings:text-gray-900 dark:prose-headings:text-white
              prose-p:text-gray-700 dark:prose-p:text-white
              prose-a:text-blue-600 dark:prose-a:text-white hover:prose-a:text-blue-700
              prose-li:text-gray-700 dark:prose-li:text-white
              prose-strong:text-gray-900 dark:prose-strong:text-white
              prose-img:rounded-lg prose-img:my-6 dark:text-white
              dark:prose-invert"
						dangerouslySetInnerHTML={{
							__html: post.data.long_description || post.body || `<p>No content available for this post.</p>`,
						}}
					/>

					{/* Related Posts Loading Skeleton */}
					{loadingRelated && (
						<section>
							<h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 tracking-tight">
								Continue Reading
							</h2>
							<div className="grid md:grid-cols-2 gap-6">
								{[1, 2].map((skeleton) => (
									<div
										key={skeleton}
										className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-6 animate-pulse"
									>
										<div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-1/4 mb-3"></div>
										<div className="h-6 bg-gray-200 dark:bg-gray-600 rounded mb-3"></div>
										<div className="h-4 bg-gray-200 dark:bg-gray-600 rounded w-3/4 mb-3"></div>
										<div className="flex items-center">
											<div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-1/4"></div>
											<div className="h-3 bg-gray-200 dark:bg-gray-600 rounded w-1/4 ml-4"></div>
										</div>
									</div>
								))}
							</div>
						</section>
					)}
				</article>

				<Footer />
			</div>
		</>
	);
};

export default BlogDetail;