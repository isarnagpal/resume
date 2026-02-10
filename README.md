# Resume Website - Aayush Rakesh Nagpal

A modern, responsive resume website built with Next.js, React, TypeScript, and Tailwind CSS. Features dark mode support, smooth animations, and is optimized for both web viewing and printing.

## 🚀 Live Demo

The website is automatically deployed to GitHub Pages when changes are pushed to the `main` branch.

**Live URL:** `https://[your-username].github.io/resume/`

## ✨ Features

- **Modern Design**: Clean, professional layout with a focus on readability
- **Dark Mode**: Toggle between light and dark themes with persistent preference
- **Responsive**: Mobile-first design that works on all devices
- **Print-Friendly**: Optimized CSS for professional PDF generation
- **Smooth Navigation**: Anchor links with smooth scrolling between sections
- **SEO Optimized**: Meta tags and semantic HTML for better discoverability
- **Automated Deployment**: GitHub Actions workflow for CI/CD to GitHub Pages

## 📋 Sections

1. **Hero** - Name, title, and contact information
2. **Professional Summary** - Key achievements and experience highlights
3. **Core Competencies** - Technical skills organized by category
4. **Professional Experience** - Timeline view of career progression
5. **Education** - Academic qualifications and certifications
6. **Achievements** - Notable recognitions and awards
7. **Contact** - Contact information and footer

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Deployment**: GitHub Pages with GitHub Actions
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/[your-username]/resume.git
cd resume
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🌐 Deployment

### GitHub Pages Setup

1. **Enable GitHub Pages**:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Under "Source", select "GitHub Actions"

2. **Configure Repository Name**:
   - If your repository name is different from "resume", update the `repoName` in `next.config.ts`:
   ```typescript
   const repoName = 'your-repo-name';
   ```

3. **Push to Main Branch**:
   ```bash
   git add .
   git commit -m "Initial deployment"
   git push origin main
   ```

4. **Automatic Deployment**:
   - The GitHub Actions workflow will automatically build and deploy
   - Check the "Actions" tab in your repository for deployment status
   - Your site will be live at: `https://[username].github.io/[repo-name]/`

### Manual Build

To build the site manually for static hosting:

```bash
npm run build
```

The static files will be generated in the `dist` directory.

## 🎨 Customization

### Update Personal Information

Edit the components to update your personal information:

- **Hero.tsx** - Name, title, location, contact
- **Summary.tsx** - Professional summary and highlights
- **Competencies.tsx** - Technical skills and competencies
- **Experience.tsx** - Work experience and roles
- **Education.tsx** - Academic qualifications
- **Achievements.tsx** - Awards and recognitions
- **Contact.tsx** - Contact information

### Styling

Tailwind CSS classes are used throughout. To customize:

1. Update colors in component files
2. Modify the `@theme` section in `app/globals.css`
3. Add custom CSS in `app/globals.css`

### Dark Mode

Dark mode is implemented using `next-themes`. The theme preference is saved in localStorage and persists across sessions.

## 📄 Print/PDF Export

The website includes print-optimized styles:

1. Click the "Download Resume" button, or
2. Use your browser's print function (Ctrl/Cmd + P)
3. Select "Save as PDF" as the destination
4. Use the following settings for best results:
   - Paper size: Letter
   - Margins: Default
   - Background graphics: Enabled

## 🔧 Configuration Files

- **next.config.ts** - Next.js configuration with static export settings
- **postcss.config.mjs** - PostCSS configuration for Tailwind CSS
- **tsconfig.json** - TypeScript configuration
- **.github/workflows/deploy.yml** - GitHub Actions deployment workflow
- **package.json** - Project dependencies and scripts

## 📝 License

This project is open source and available for personal use.

## 👤 Author

**Aayush Rakesh Nagpal**
- Email: isarnagpal@gmail.com
- Phone: +1 581-928-2917
- Location: Quebec City, QC

## 🤝 Contributing

This is a personal resume website. Feel free to fork it for your own use!

## 🐛 Issues

If you encounter any issues or have suggestions, please file an issue in the GitHub repository.

---

Built with ❤️ using Next.js and Tailwind CSS
