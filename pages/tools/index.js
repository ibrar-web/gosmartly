import { useState } from 'react';
import SEO from '@/components/SEO';
import ToolCard from '@/components/ToolCard';
import AdPlaceholder from '@/components/AdPlaceholder';
import { tools, categories } from '@/data/tools';

export default function ToolsPage() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredTools = selectedCategory
    ? tools.filter((tool) => tool.category === selectedCategory)
    : tools;

  return (
    <>
      <SEO
        title="AI Tools Directory"
        description="Browse our complete collection of free AI tools for writing, image generation, and productivity."
        canonical="https://gosmartly.com/tools"
      />

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">AI Tools Directory</h1>
          <p className="text-blue-100">
            Discover {tools.length} free AI tools to enhance your workflow
          </p>
        </div>
      </section>

      {/* Ad Placeholder */}
      <section className="container my-12">
        <AdPlaceholder type="banner" />
      </section>

      {/* Filters */}
      <section className="container py-8">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selectedCategory === null
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
            }`}
          >
            All Tools
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === category.name
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No tools found in this category. Try another one!
            </p>
          </div>
        )}
      </section>

      {/* Ad Placeholder */}
      <section className="container my-12">
        <AdPlaceholder type="banner" />
      </section>

      {/* TODO: Add pagination for large tool lists */}
      {/* TODO: Add search functionality */}
      {/* TODO: Add sorting options (popularity, newest, etc.) */}
    </>
  );
}

