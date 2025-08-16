import blogPosts from '@/public/blog-posts.json';

export default function BlogPost({ params }) {
  const post = blogPosts.posts.find(post => post.id === params.id);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <a href="/" className="text-amber-600 hover:text-amber-700 font-semibold">
            Return to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
          {post.title}
        </h1>
        <div 
          className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </div>
  );
}

export async function generateStaticParams() {
  return blogPosts.posts.map(post => ({
    id: post.id
  }));
}