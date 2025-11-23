# 🌍 Country Explorer

A modern, interactive web application built with Next.js 15 that allows users to explore countries around the world with detailed information, flags, and interactive maps.

![Next.js](https://img.shields.io/badge/Next.js-15.1.3-black)
![React](https://img.shields.io/badge/React-19.0.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 🔍 **Search Countries**: Select any country from a dropdown menu
- 🌐 **Multi-language Support**: Full support for English and Spanish with instant switching
- 🗺️ **Interactive Maps**: View country locations with Leaflet maps
- 📊 **Detailed Information**: See comprehensive data including:
  - Official and common names
  - Capital city
  - Population and area
  - Currencies and languages
  - Region and subregion
  - Country flags
- 📱 **Responsive Design**: Beautiful UI that works on all devices
- ⚡ **Fast Performance**: Built with Next.js 15 and Turbopack
- 🎨 **Modern UI**: Gradient backgrounds, smooth animations, and premium design

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

```bash
git clone https://github.com/FrancoSanFlo/country-explorer.git
cd country-explorer
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Internationalization**: [next-intl](https://next-intl-docs.vercel.app/)
- **Maps**: [Leaflet](https://leafletjs.com/) & [React Leaflet](https://react-leaflet.js.org/)
- **API**: [REST Countries API](https://restcountries.com/)
- **Font**: [Poppins](https://fonts.google.com/specimen/Poppins) from Google Fonts

## 📁 Project Structure

```
country-explorer/
├── app/
│   ├── [locale]/          # Internationalized routes
│   │   ├── [countryId]/   # Dynamic route for country details
│   │   ├── countries/     # All countries page
│   │   ├── layout.jsx     # Root layout per locale
│   │   └── page.jsx       # Home page
│   ├── lib/               # Data fetching utilities
│   ├── globals.css        # Global styles
│   └── sitemap.js         # Dynamic sitemap generation
├── components/
│   ├── countryCard.jsx    # Country card component
│   ├── countryInfo.jsx    # Country information display
│   ├── countryMap.jsx     # Interactive map component
│   ├── footer.jsx         # Footer component
│   ├── pagination.jsx     # Pagination controls
│   ├── selectCountry.jsx  # Country selector dropdown
│   ├── spinner.jsx        # Loading spinner
│   └── topBar.jsx         # Navigation header
├── messages/              # Translation files
│   ├── en.json           # English translations
│   └── es.json           # Spanish translations
├── public/               # Static assets
└── i18n.js              # Internationalization config
```

## 🌟 Key Features Explained

### Server Components

The app uses Next.js 15 Server Components for optimal performance, fetching data on the server and caching it for 1 hour.

### Internationalization (i18n)

Built with `next-intl` to provide a seamless multi-language experience. Content is rendered on the server for better SEO and performance, supporting English and Spanish out of the box.

### Client Components

Interactive components like maps and pagination use client-side rendering for dynamic functionality.

### Image Optimization

Next.js Image component is used throughout for automatic image optimization and lazy loading.

### Caching Strategy

API responses are cached with a revalidation period of 3600 seconds (1 hour) to reduce API calls and improve performance.

## 🎨 Design Philosophy

- **Modern Aesthetics**: Gradient backgrounds, smooth transitions, and premium feel
- **User Experience**: Intuitive navigation with clear visual feedback
- **Accessibility**: Semantic HTML, ARIA labels, and keyboard navigation support
- **Performance**: Optimized images, code splitting, and efficient caching

## 📝 Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

**Franco Sánchez**

- GitHub: [@FrancoSanFlo](https://github.com/FrancoSanFlo)
- Buy me a coffee: [buymeacoffee.com/francosanchez](https://buymeacoffee.com/francosanchez)

## 🙏 Acknowledgments

- [REST Countries API](https://restcountries.com/) for providing the country data
- [OpenStreetMap](https://www.openstreetmap.org/) for map tiles
- [Vercel](https://vercel.com) for hosting

## 🔗 Links

- [Live Demo](https://country-explorer.vercel.app)
- [REST Countries API Documentation](https://restcountries.com/)
- [Next.js Documentation](https://nextjs.org/docs)

---

Made with ❤️ by Franco Sánchez
