import Link from 'next/link';

export default function ToolCard({ tool }) {
  return (
    <div className="card group">
      {/* Icon */}
      <div className="text-4xl mb-4">{tool.icon}</div>

      {/* Category Badge */}
      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
        {tool.category}
      </span>

      {/* Title */}
      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition">
        {tool.name}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
        {tool.description}
      </p>

      {/* Buttons */}
      <div className="flex gap-2 mt-auto">
        {/* View Details Link */}
        <Link
          href={`/tools/${tool.slug}`}
          className="btn-secondary flex-1 text-center text-sm"
        >
          Details
        </Link>

        {/* External Link */}
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex-1 text-center text-sm"
        >
          Visit →
        </a>
      </div>
    </div>
  );
}

