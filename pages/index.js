import Link from 'next/link';
import SEO from '@/components/SEO';
import AdPlaceholder from '@/components/AdPlaceholder';
import { categories } from '@/data/tools';

export default function Home() {
  return (
    <>
      <SEO
        title="GoSmartly - Discover Free AI Tools"
        description="Explore a curated collection of free AI tools for writing, image generation, and productivity."
        canonical="https://gosmartly.com"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover Free AI Tools
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Explore a curated collection of powerful AI tools to boost your productivity
          </p>
          <Link href="/tools" className="btn-primary inline-block text-lg">
            Explore Tools →
          </Link>
        </div>
      </section>

      {/* Ad Placeholder */}
      <section className="container my-12">
        <AdPlaceholder type="banner" />
      </section>

      {/* Categories Section */}
      <section className="container py-16">
        <h2 className="text-4xl font-bold text-center mb-12">
          Browse by Category
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/tools?category=${category.slug}`}
              className="card text-center hover:shadow-xl transition-all group"
            >
              <div className="text-6xl mb-4">{category.icon}</div>
              <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 transition">
                {category.name}
              </h3>
              <p className="text-gray-600">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-16 my-12">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Boost Your Productivity?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Start exploring our collection of free AI tools today. No sign-up required to browse.
          </p>
          <Link href="/tools" className="btn-primary inline-block">
            View All Tools
          </Link>
        </div>
      </section>

      {/* TODO: Add more sections here */}
      {/* - Featured tools section */}
      {/* - Testimonials section */}
      {/* - Newsletter signup */}
    </>
  );
}

