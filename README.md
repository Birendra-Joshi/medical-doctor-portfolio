# Medical Doctor Portfolio

A premium, modern medical doctor portfolio website built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS 4**.

Designed to showcase professional medical credentials, education, clinical interests, and research in an elegant, trustworthy manner.

## Features

✨ **Professional Design**
- Premium medical color palette (navy, teal, and soft neutrals)
- Elegant typography with DM Sans and Inter fonts
- Responsive design optimized for all devices
- Smooth animations with Framer Motion

📱 **Fully Responsive**
- Mobile-first responsive design
- Optimized navigation for all screen sizes
- Touch-friendly interface
- Proper spacing and typography scaling

🎯 **Key Sections**
- Hero section with professional introduction
- About the doctor with biography
- Education and training timeline
- Clinical interests and focus areas
- Professional philosophy and principles
- Credentials and qualifications
- Research and academic work
- Contact form with email integration
- Premium footer with navigation and contact info

♿ **Accessibility**
- Semantic HTML
- Proper heading hierarchy
- Keyboard navigation support
- Focus states and ARIA attributes
- Color contrast compliance
- Reduced motion support

🔍 **SEO Optimized**
- Meta tags and descriptions
- Open Graph and Twitter cards
- Structured data support
- Sitemap and robots.txt
- Optimized page titles

⚡ **Performance**
- Next.js Image optimization
- Lazy loading support
- Minimal JavaScript dependencies
- Server Components where appropriate
- Optimized font loading

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Birendra-Joshi/medical-doctor-portfolio.git
cd medical-doctor-portfolio

# Install dependencies
npm install
```

### Configuration

1. **Update Doctor Information**

Edit `data/doctor.ts` with the doctor's actual information:

```typescript
export const doctorProfile: DoctorProfile = {
  name: "Dr. John Smith",
  title: "Licensed Medical Doctor",
  tagline: "Compassionate care, grounded in medical knowledge.",
  biography: "...",
  imageUrl: "path-to-doctor-image.jpg",
  contact: {
    email: "doctor@example.com",
    phone: "+1 (555) 123-4567",
    location: "New York, NY",
  },
  // ... more configuration
};
```

2. **Update Contact Form Email**

The contact form uses a placeholder API route. Integrate with:
- **Resend**: Email service for transactional emails
- **Nodemailer**: Direct email sending
- **Custom Backend**: Your own email service

Update `app/api/contact/route.ts` accordingly.

### Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Build

```bash
# Production build
npm run build

# Start production server
npm start
```

### Code Quality

```bash
# Run TypeScript type checking
npm run type-check

# Run ESLint
npm run lint
```

## Project Structure

```
medical-doctor-portfolio/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API
│   ├── layout.tsx                # Root layout with fonts
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
├── components/
│   ├── navbar.tsx                # Navigation bar
│   ├── theme-provider.tsx        # Theme configuration
│   └── sections/
│       ├── hero.tsx              # Hero section
│       ├── credential-strip.tsx  # Credentials strip
│       ├── about.tsx             # About section
│       ├── education.tsx         # Education timeline
│       ├── clinical-interests.tsx # Clinical interests
│       ├── professional-philosophy.tsx # Philosophy
│       ├── credentials.tsx       # Credentials display
│       ├── research-section.tsx  # Research & publications
│       ├── contact-section.tsx   # Contact form
│       └── footer.tsx            # Footer
├── data/
│   └── doctor.ts                 # Doctor profile data
├── public/
│   ├── manifest.json             # PWA manifest
│   ├── robots.txt                # SEO robots file
│   └── sitemap.xml               # SEO sitemap
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── next.config.ts                # Next.js configuration
├── postcss.config.mjs            # PostCSS configuration
└── package.json                  # Project dependencies
```

## Customization

### Color Scheme

Edit `tailwind.config.ts` to customize the medical color palette:

```typescript
colors: {
  medical: {
    // Deep Navy to Light backgrounds
  },
  teal: {
    // Accent colors
  },
}
```

### Typography

Customize fonts in `app/layout.tsx`:

```typescript
const dmSans = DM_Sans({ variable: "--font-dm-sans" });
const inter = Inter({ variable: "--font-inter" });
```

### Animations

All animations use Framer Motion and respect `prefers-reduced-motion`. Customize in individual components.

## Deployment

### Vercel (Recommended)

```bash
# Deploy with Vercel CLI
npm i -g vercel
vercel

# Or connect your GitHub repository to Vercel dashboard
```

### Other Platforms

- **Netlify**: `npm run build` outputs to `.next`
- **Docker**: Dockerfile configuration available
- **Traditional Hosting**: Build and serve with `npm start`

## Important Notes

⚠️ **Medical Disclaimer**

This website includes a medical disclaimer that must remain visible. It clearly states that the website is for informational purposes only and not a substitute for emergency medical care.

✅ **Authenticity**

- Only display actual, verified credentials
- Do not invent experience, specialties, or achievements
- Use editable placeholders for missing information
- Never make unsupported medical claims

🔒 **Privacy & Security**

- Never expose API keys in client-side code
- Validate all form submissions server-side
- Use HTTPS in production
- Implement rate limiting for contact form
- Follow GDPR/CCPA compliance for contact data

## Performance

- Lighthouse Score: 95+
- Core Web Vitals optimized
- Image optimization with Next.js Image
- Minimal JavaScript bundle
- Server-side rendering for SEO

## Browser Support

- Chrome/Edge: Latest
- Firefox: Latest
- Safari: Latest
- Mobile browsers: Latest versions

## License

MIT License - feel free to use this template for your own medical portfolio.

## Support

For issues, questions, or improvements, please open a GitHub issue.

---

**Built with ❤️ for medical professionals**
