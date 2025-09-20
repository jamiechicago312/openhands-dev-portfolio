# Developer Portfolio

A modern, responsive developer portfolio built with Next.js 15, TypeScript, and Tailwind CSS. Features dark/light mode, GitHub integration, and smooth animations.

## ✨ Features

- **Modern Design**: Clean, professional design with smooth animations
- **Dark/Light Mode**: Toggle between themes with dark mode as default
- **Responsive**: Fully responsive design optimized for all devices
- **GitHub Integration**: Showcase your repositories and activity
- **Performance Optimized**: Built with Next.js 15 and optimized for speed
- **SEO Friendly**: Proper meta tags and structured data
- **Accessible**: WCAG compliant with proper ARIA labels

## 🚀 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes
- **GitHub API**: @octokit/rest
- **Deployment**: Vercel

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/openhands-dev-portfolio.git
cd openhands-dev-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
GITHUB_TOKEN=your_github_personal_access_token
```

4. Update your personal information in `src/data/personal.ts`

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## ⚙️ Configuration

### Personal Information

Edit `src/data/personal.ts` to customize:
- Personal details (name, title, bio, location, contact info)
- Skills and proficiency levels
- Work experience
- Education
- Featured projects

### GitHub Integration

1. Create a GitHub Personal Access Token:
   - Go to GitHub Settings > Developer settings > Personal access tokens
   - Generate a new token with `public_repo` scope
   - Add it to your `.env.local` file

2. Update the GitHub username in `src/data/personal.ts`

### Styling

The portfolio uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Animations in `src/app/globals.css`
- Component styles in individual component files

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `GITHUB_TOKEN`: Your GitHub personal access token
4. Deploy!

### Manual Deployment

```bash
npm run build
npm start
```

## 📱 Sections

- **Hero**: Introduction with call-to-action buttons
- **About**: Personal bio, stats, and technical skills
- **Projects**: Featured projects and GitHub repositories
- **Experience**: Work experience and education timeline
- **GitHub Activity**: Live GitHub stats and recent commits
- **Contact**: Contact form and social links

## 🎨 Customization

### Adding New Sections

1. Create a new component in `src/components/sections/`
2. Import and add it to `src/app/page.tsx`
3. Update navigation in `src/components/layout/navigation.tsx`

### Modifying Animations

Animations are built with Framer Motion. Customize them in individual components or add new ones in `src/app/globals.css`.

### Color Scheme

Update the color scheme by modifying:
- Tailwind config for theme colors
- CSS variables in `globals.css`
- Component-specific color classes

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help customizing the portfolio, feel free to reach out or create an issue.

---

Built with ❤️ using Next.js and Tailwind CSS
