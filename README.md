# similarity-go Website

This is the promotional website for [similarity-go](https://github.com/paveg/similarity-go), a Go code similarity detection CLI tool using AST analysis.

## Tech Stack

- **Framework**: Astro 5.0
- **Theme**: Starlight for documentation
- **Styling**: Tailwind CSS 4.0
- **Hosting**: Cloudflare Pages
- **Languages**: TypeScript, Japanese/English i18n

## Features

- 🌟 Modern, responsive design
- 🚀 Lightning-fast performance with Astro
- 📚 Comprehensive documentation with Starlight
- 🌐 Internationalization (English/Japanese)
- 🎮 Interactive code demo
- 📊 Performance benchmarks visualization
- ♿ Accessible and SEO-optimized

## Development

### Prerequisites

- Node.js 18+ or 20+
- pnpm 8+

### Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/paveg/similarity-go-web.git
   cd similarity-go-web
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm run dev
   ```

4. Open [http://localhost:4321/similarity-go-web](http://localhost:4321/similarity-go-web) in your browser.

### Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production
- `pnpm run preview` - Preview production build
- `pnpm run astro` - Run Astro CLI commands

## Deployment

### Cloudflare Pages

This site is configured for deployment on Cloudflare Pages:

**Build Settings:**

- Build command: `pnpm run build`
- Build output directory: `dist`
- Node.js version: 20

**Environment Variables:**

- `PUBLIC_GITHUB_REPO`: `paveg/similarity-go`
- `PUBLIC_SITE_URL`: `https://paveg.github.io/similarity-go-web`

### Manual Deployment

1. Build the site:

   ```bash
   pnpm run build
   ```

2. The `dist/` directory contains the built site ready for deployment.

## Project Structure

```
├── public/                 # Static assets
│   ├── demos/             # Demo videos and assets
│   └── assets/            # Images and icons
├── src/
│   ├── components/        # Astro components
│   │   ├── Demo.astro     # Interactive demo
│   │   └── PerformanceChart.astro
│   ├── content/           # Content collections
│   │   └── docs/          # Documentation (EN/JA)
│   ├── layouts/           # Page layouts
│   ├── pages/             # Route pages
│   └── styles/            # Global styles
├── astro.config.mjs       # Astro configuration
├── tailwind.config.mjs    # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## Related Projects

- [similarity-go](https://github.com/paveg/similarity-go) - The main CLI tool
- [similarity-go-action](https://github.com/paveg/similarity-go-action) - GitHub Action integration
