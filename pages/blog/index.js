import SEO from '@/components/SEO';
import AdPlaceholder from '@/components/AdPlaceholder';

export default function BlogPage() {
  return (
    <>
      <SEO
        title="Blog"
        description="Read articles and guides about AI tools and productivity."
        canonical="https://gosmartly.com/blog"
      />

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-blue-100">
            Articles, guides, and insights about AI tools
          </p>
        </div>
      </section>

      {/* Ad Placeholder */}
      <section className="container my-12">
        <AdPlaceholder type="banner" />
      </section>

      {/* Coming Soon */}
      <section className="container py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-4">Blog Posts Coming Soon</h2>
          <p className="text-gray-600 text-lg mb-8">
            We're working on creating valuable content about AI tools, productivity tips, and industry insights.
            Check back soon for our first articles!
          </p>

          {/* TODO: Add blog post structure */}
          {/* - Create /blog/[slug].js for individual posts */}
          {/* - Add blog data structure in /data/blog.js */}
          {/* - Implement blog post listing with pagination */}
          {/* - Add categories and tags for blog posts */}
          {/* - Implement search functionality */}

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 text-left">
            <h3 className="font-bold text-blue-900 mb-2">Coming Features:</h3>
            <ul className="text-blue-800 space-y-1">
              <li>✓ In-depth AI tool reviews</li>
              <li>✓ Productivity tips and tricks</li>
              <li>✓ Industry news and updates</li>
              <li>✓ Tutorial guides</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

