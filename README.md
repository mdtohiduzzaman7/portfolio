# Md. Tohiduzzaman - Portfolio

A modern, responsive portfolio website showcasing my skills, projects, and experience as a Full Stack Developer.

## 🚀 Features

- **Modern Design**: Clean and minimalist UI with smooth animations
- **Fully Responsive**: Works perfectly on all devices (mobile, tablet, desktop)
- **Dark Mode Support**: Beautiful dark theme support
- **Fast Performance**: Built with Next.js for optimal performance
- **Smooth Animations**: Framer Motion animations for enhanced UX
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Deployment**: Vercel

## 📋 Sections

- **Navbar**: Navigation menu with smooth scrolling
- **Hero**: Eye-catching hero section with CTA buttons
- **About**: Personal introduction and key highlights
- **Skills**: Technical skills categorized by type
- **Projects**: Showcase of featured projects
- **Contact**: Contact information and form
- **Footer**: Quick links and social media

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/mdtohiduzzaman7/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Skills.tsx          # Skills section
│   ├── Projects.tsx        # Projects section
│   ├── Contact.tsx         # Contact section
│   └── Footer.tsx          # Footer component
├── public/                 # Static assets
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## 🎨 Customization

### Update Personal Information

Edit the content in each component:
- `components/Hero.tsx` - Hero section text and links
- `components/About.tsx` - About section content
- `components/Skills.tsx` - Technical skills list
- `components/Projects.tsx` - Project showcase
- `components/Contact.tsx` - Contact information

### Modify Colors

Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  primary: '#0066cc',
  secondary: '#1a1a1a',
}
```

### Add/Remove Sections

Simply add or remove components from `app/page.tsx`

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚀 Deploy on Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Click Deploy

## 📧 Contact

- Email: mdtohiduzzaman7@gmail.com
- LinkedIn: https://www.linkedin.com/in/mdtohiduzzaman7/
- GitHub: https://github.com/mdtohiduzzaman7

## 📄 License

This project is open source and available under the MIT License.

---

Made with ❤️ by Md. Tohiduzzaman
