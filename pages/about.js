import SEO from '@/components/SEO';
import AdPlaceholder from '@/components/AdPlaceholder';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn more about GoSmartly and our mission to help you discover free AI tools."
        canonical="https://gosmartly.com/about"
      />

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">About GoSmartly</h1>
          <p className="text-blue-100">
            Discover our mission and story
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container py-16">
        <div className="max-w-3xl mx-auto">
          {/* Mission */}
          <div className="card mb-8">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              GoSmartly is dedicated to helping individuals and businesses discover and leverage free AI tools
              to boost their productivity and creativity. We believe that powerful AI technology should be
              accessible to everyone, regardless of budget.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our curated directory makes it easy to find the right tool for your needs, whether you're a
              writer, designer, developer, or entrepreneur.
            </p>
          </div>

          {/* Ad Placeholder */}
          <AdPlaceholder type="banner" className="mb-8" />

          {/* What We Do */}
          <div className="card mb-8">
            <h2 className="text-3xl font-bold mb-4">What We Do</h2>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <span className="text-2xl">🔍</span>
                <div>
                  <h3 className="font-bold text-lg">Curate Tools</h3>
                  <p className="text-gray-600">
                    We carefully select and review AI tools to ensure quality and relevance.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-2xl">📚</span>
                <div>
                  <h3 className="font-bold text-lg">Provide Guides</h3>
                  <p className="text-gray-600">
                    We create tutorials and guides to help you get the most out of each tool.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="text-2xl">🤝</span>
                <div>
                  <h3 className="font-bold text-lg">Build Community</h3>
                  <p className="text-gray-600">
                    We foster a community of AI enthusiasts sharing tips and experiences.
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Why Choose Us */}
          <div className="card mb-8">
            <h2 className="text-3xl font-bold mb-4">Why Choose GoSmartly?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-lg mb-2">✓ Verified Tools</h3>
                <p className="text-gray-600">
                  Every tool is tested and verified for quality and functionality.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">✓ Free Resources</h3>
                <p className="text-gray-600">
                  All tools listed are free or have generous free tiers.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">✓ Regular Updates</h3>
                <p className="text-gray-600">
                  We continuously add new tools and update existing information.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">✓ No Spam</h3>
                <p className="text-gray-600">
                  We focus on quality content without unnecessary promotions.
                </p>
              </div>
            </div>
          </div>

          {/* TODO: Add team section */}
          {/* TODO: Add contact information */}
        </div>
      </section>
    </>
  );
}

