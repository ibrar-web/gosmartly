import Link from 'next/link';
import SEO from '@/components/SEO';
import AdPlaceholder from '@/components/AdPlaceholder';
import { tools, getToolBySlug } from '@/data/tools';

export default function ToolDetail({ tool }) {
  if (!tool) {
    return (
      <>
        <SEO title="Tool Not Found" />
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Tool Not Found</h1>
          <p className="text-gray-600 mb-8">
            The tool you're looking for doesn't exist.
          </p>
          <Link href="/tools" className="btn-primary inline-block">
            Back to Tools
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO
        title={`${tool.name} - Free AI Tool`}
        description={tool.description}
        canonical={`https://gosmartly.com/tools/${tool.slug}`}
      />

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container">
          <Link href="/tools" className="text-blue-100 hover:text-white mb-4 inline-block">
            ← Back to Tools
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-6xl">{tool.icon}</span>
            <div>
              <h1 className="text-4xl font-bold">{tool.name}</h1>
              <span className="inline-block bg-blue-400 text-white text-sm font-semibold px-3 py-1 rounded-full mt-2">
                {tool.category}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Description */}
          <div className="lg:col-span-2">
            <div className="card mb-8">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {tool.description}
              </p>

              {/* CTA Button */}
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-block"
              >
                Visit {tool.name} →
              </a>
            </div>

            {/* Ad Placeholder */}
            <AdPlaceholder type="banner" className="mb-8" />

            {/* Features Section - TODO: Add to data */}
            <div className="card mb-8">
              <h2 className="text-2xl font-bold mb-4">Key Features</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <span>Feature 1 - Add specific features to data/tools.js</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <span>Feature 2 - Add specific features to data/tools.js</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500 font-bold">✓</span>
                  <span>Feature 3 - Add specific features to data/tools.js</span>
                </li>
              </ul>
            </div>

            {/* Use Cases - TODO: Add to data */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-4">Use Cases</h2>
              <ul className="space-y-2 text-gray-700">
                <li>• Use case 1 - Add to data/tools.js</li>
                <li>• Use case 2 - Add to data/tools.js</li>
                <li>• Use case 3 - Add to data/tools.js</li>
              </ul>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div>
            {/* Quick Info Card */}
            <div className="card mb-8 sticky top-24">
              <h3 className="text-xl font-bold mb-4">Quick Info</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-600 text-sm">Category</p>
                  <p className="font-semibold">{tool.category}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Type</p>
                  <p className="font-semibold">Free AI Tool</p>
                </div>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary block text-center w-full"
                >
                  Visit Tool
                </a>
              </div>
            </div>

            {/* Ad Placeholder */}
            <AdPlaceholder type="sidebar" />
          </div>
        </div>
      </section>

      {/* Related Tools - TODO: Implement */}
      <section className="bg-gray-50 py-12 mt-12">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">Related Tools</h2>
          <p className="text-gray-600">
            Related tools section coming soon. Add logic to show similar tools.
          </p>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps({ params }) {
  const tool = getToolBySlug(params.slug);

  if (!tool) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      tool,
    },
    revalidate: 3600, // Revalidate every hour
  };
}

export async function getStaticPaths() {
  const paths = tools.map((tool) => ({
    params: { slug: tool.slug },
  }));

  return {
    paths,
    fallback: false,
  };
}

