# GoSmartly - Free AI Tools Directory

A modern, SEO-optimized Next.js 14 project showcasing a curated collection of free AI tools. Ready for deployment on Vercel.

## 🚀 Features

- **Next.js 14** - Latest React framework with App Router support
- **Tailwind CSS** - Modern, utility-first CSS framework
- **SEO Optimized** - Built-in SEO components, meta tags, and sitemap generation
- **Responsive Design** - Mobile-first, fully responsive layout
- **Ad Placeholders** - Ready for AdSense and Adsterra integration
- **Static Generation** - Fast page loads with ISR (Incremental Static Regeneration)
- **Tool Directory** - Browse AI tools by category
- **Blog Ready** - Placeholder for blog posts with dynamic routing
- **Contact Form** - Basic contact form (ready for email integration)

## 📁 Project Structure

```
gosmartly/
├── components/          # Reusable React components
│   ├── SEO.js          # SEO meta tags component
│   ├── Navbar.js       # Navigation bar
│   ├── Footer.js       # Footer
│   ├── Layout.js       # Main layout wrapper
│   ├── ToolCard.js     # Tool card component
│   └── AdPlaceholder.js # Ad placeholder component
├── pages/              # Next.js pages
│   ├── _app.js         # App wrapper
│   ├── index.js        # Home page
│   ├── about.js        # About page
│   ├── contact.js      # Contact page
│   ├── tools/
│   │   ├── index.js    # Tools listing
│   │   └── [slug].js   # Individual tool page
│   └── blog/
│       └── index.js    # Blog placeholder
├── data/               # Static data
│   └── tools.js        # Tools and categories data
├── styles/             # Global styles
│   └── globals.css     # Tailwind + custom styles
├── public/             # Static assets
│   ├── robots.txt      # SEO robots file
│   ├── sitemap.xml     # XML sitemap
│   └── favicon.ico     # Favicon
├── scripts/            # Utility scripts
│   └── generate-sitemap.js # Sitemap generator
└── config files        # next.config.js, tailwind.config.js, etc.
```

## 🛠️ Installation

1. **Clone or navigate to the project:**
   ```bash
   cd gosmartly
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Generate sitemap (optional):**
   ```bash
   npm run generate-sitemap
   ```

## 🚀 Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Building for Production

Build the project:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 📦 Deployment on Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Option 2: Using GitHub

1. Push your code to GitHub
2. Connect your repository to Vercel at [vercel.com](https://vercel.com)
3. Vercel will automatically deploy on every push

### Environment Variables

Create a `.env.local` file for local development:

```env
# Add your environment variables here
# NEXT_PUBLIC_SITE_URL=https://gosmartly.com
```

## 🎨 Customization

### Adding New Tools

Edit `data/tools.js`:

```javascript
export const tools = [
  {
    id: 7,
    slug: 'new-tool',
    name: 'New Tool',
    category: 'Writing',
    description: 'Tool description',
    url: 'https://example.com',
    icon: '🎯',
  },
  // ... more tools
];
```

### Adding Blog Posts

1. Create `data/blog.js` with blog post data
2. Create `pages/blog/[slug].js` for individual posts
3. Update `pages/blog/index.js` to list posts

### Integrating Ads

#### AdSense:
1. Get your AdSense account ID
2. Add to `pages/_document.js`:
   ```javascript
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR_ID"
     crossOrigin="anonymous"></script>
   ```
3. Replace `AdPlaceholder` components with actual AdSense code

#### Adsterra:
1. Get your Adsterra publisher ID
2. Add scripts to `AdPlaceholder.js`
3. Configure ad placements

### Customizing Styles

Edit `tailwind.config.js` to customize colors, fonts, and more.

Edit `styles/globals.css` for global styles.

## 📝 SEO Optimization

- ✅ Meta tags and descriptions
- ✅ Open Graph tags for social sharing
- ✅ Twitter Card tags
- ✅ Canonical URLs
- ✅ Sitemap.xml
- ✅ robots.txt
- ✅ Image optimization
- ✅ Responsive design

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run generate-sitemap` - Generate sitemap.xml

## 📚 Technologies Used

- **Next.js 14** - React framework
- **React 18** - UI library
- **Tailwind CSS** - Styling
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

## 🚀 Future Enhancements

- [ ] Blog post system with markdown support
- [ ] User authentication
- [ ] Tool ratings and reviews
- [ ] Search functionality
- [ ] Advanced filtering
- [ ] Newsletter signup
- [ ] Analytics integration
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] API for tool data

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📧 Support

For questions or support, contact: hello@gosmartly.com

---

**Ready to deploy?** Push to GitHub and connect to Vercel for automatic deployments!

# gosmartly
