// Sample AI Tools Data
// TODO: Expand this list with more tools and categories
// TODO: Add database integration for dynamic tool management

export const tools = [
  {
    id: 1,
    slug: 'chatgpt',
    name: 'ChatGPT',
    category: 'Writing',
    description: 'Advanced AI chatbot for writing, coding, and creative tasks.',
    url: 'https://chat.openai.com',
    icon: '💬',
  },
  {
    id: 2,
    slug: 'midjourney',
    name: 'Midjourney',
    category: 'Image',
    description: 'AI image generation tool for creating stunning visuals.',
    url: 'https://www.midjourney.com',
    icon: '🎨',
  },
  {
    id: 3,
    slug: 'notion-ai',
    name: 'Notion AI',
    category: 'Productivity',
    description: 'AI-powered note-taking and workspace organization.',
    url: 'https://www.notion.so',
    icon: '📝',
  },
  {
    id: 4,
    slug: 'grammarly',
    name: 'Grammarly',
    category: 'Writing',
    description: 'AI writing assistant for grammar, tone, and clarity.',
    url: 'https://www.grammarly.com',
    icon: '✍️',
  },
  {
    id: 5,
    slug: 'canva',
    name: 'Canva',
    category: 'Image',
    description: 'Design tool with AI-powered templates and features.',
    url: 'https://www.canva.com',
    icon: '🖼️',
  },
  {
    id: 6,
    slug: 'perplexity',
    name: 'Perplexity AI',
    category: 'Productivity',
    description: 'AI search engine for research and information discovery.',
    url: 'https://www.perplexity.ai',
    icon: '🔍',
  },
];

export const categories = [
  {
    id: 1,
    name: 'Writing',
    slug: 'writing',
    description: 'AI tools for content creation, copywriting, and editing.',
    icon: '✍️',
  },
  {
    id: 2,
    name: 'Image',
    slug: 'image',
    description: 'AI tools for image generation, editing, and design.',
    icon: '🎨',
  },
  {
    id: 3,
    name: 'Productivity',
    slug: 'productivity',
    description: 'AI tools for task management, automation, and efficiency.',
    icon: '⚡',
  },
];

// Helper function to get tools by category
export const getToolsByCategory = (category) => {
  return tools.filter((tool) => tool.category === category);
};

// Helper function to get a single tool by slug
export const getToolBySlug = (slug) => {
  return tools.find((tool) => tool.slug === slug);
};

