import Link from "next/link";
import { Calendar, ArrowRight, Clock, User } from "lucide-react";

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "The Art of Perfect Fit: Understanding Body Measurements",
      excerpt:
        "Learn the secrets behind achieving the perfect fit and why proper measurements are crucial for exceptional tailoring.",
      image: "/Blog1.png",
      date: "March 15, 2024",
      readTime: "5 min read",
      author: "Irem Destan",
      category: "Tailoring Tips",
    },
    {
      id: 2,
      title: "Choosing the Right Fabric: A Complete Guide",
      excerpt:
        "Discover how to select the perfect fabric for your garment based on occasion, season, and personal style preferences.",
      image: "/Blog2.png",
      date: "March 10, 2024",
      readTime: "7 min read",
      author: "Irem Destan",
      category: "Fabric Guide",
    },
    {
      id: 3,
      title: "Bridal Wear Trends: Timeless Elegance Meets Modern Style",
      excerpt:
        "Explore the latest trends in bridal fashion and how to incorporate contemporary elements while maintaining classic beauty.",
      image: "/Blog3.png",
      date: "March 5, 2024",
      readTime: "6 min read",
      author: "Irem Destan",
      category: "Bridal Fashion",
    },
  ];

  return (
    <section
      id="blog"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-amber-900 mb-3 sm:mb-4">
            Latest from Blog
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4 sm:px-0">
            Insights, tips, and trends from the world of tailoring and fashion.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-amber-50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-48 sm:h-52 lg:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                {/* Read Time Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-black/70 text-white text-xs font-medium px-2 py-1 rounded-full flex items-center">
                    <Clock size={12} className="mr-1" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6">
                {/* Meta Information */}
                <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-500 mb-3 gap-3">
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center">
                    <User size={14} className="mr-1" />
                    <span>{post.author}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-amber-900 mb-3 leading-tight group-hover:text-amber-700 transition-colors duration-300">
                  <Link href={`/blog/${post.id}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Read More Link */}
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center text-amber-600 hover:text-amber-700 font-semibold transition-all duration-300 text-sm sm:text-base group-hover:translate-x-1"
                >
                  Read More
                  <ArrowRight
                    size={16}
                    className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Subscription */}
        {/* <div className="mt-12 sm:mt-16">
          <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 sm:p-8 lg:p-12 text-center">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-amber-900 mb-3 sm:mb-4">
              Stay Updated with Our Latest Posts
            </h3>
            <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Subscribe to our newsletter and never miss the latest tips,
              trends, and insights from the world of custom tailoring and
              fashion.
            </p>

            Newsletter Form (optional)
            
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm sm:text-base"
                />
                <button className="bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-300 whitespace-nowrap text-sm sm:text-base">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-3">
                No spam, unsubscribe at any time.
              </p>
            </div>
           
          </div>
        </div> */}

        {/* View All Posts Button (optional) */}

        {/* <div className="text-center mt-8 sm:mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center bg-amber-600 hover:bg-amber-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl group"
          >
            View All Posts
            <ArrowRight
              size={18}
              className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div> */}
      </div>
    </section>
  );
}
