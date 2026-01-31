# Modern SaaS Website

A modern, responsive React website built with Vite and Tailwind CSS. Features a clean professional UI perfect for SaaS landing pages.

## Features

✨ **Components Included:**
- **Navbar** - Fixed header with logo, navigation menu, and mobile hamburger menu
- **Hero Section** - Eye-catching headline, CTA buttons, and illustration placeholder
- **Features Section** - 3 feature cards with icons and stats
- **Pricing Section** - 3 pricing tiers with feature lists
- **Contact Form** - Full validation with email, subject, and message fields
- **Footer** - Social links, newsletter signup, and site links

🎨 **Design Features:**
- Clean, professional UI design
- Fully responsive (mobile, tablet, desktop)
- Smooth scrolling navigation
- Scroll-triggered animations
- Tailwind CSS for styling
- Modern gradient accents

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
modern-saas-website/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Fixed navigation bar
│   │   ├── Hero.jsx        # Hero section with CTA
│   │   ├── Features.jsx    # Features showcase
│   │   ├── Pricing.jsx     # Pricing plans
│   │   ├── Contact.jsx     # Contact form with validation
│   │   └── Footer.jsx      # Footer with links
│   ├── App.jsx             # Main app component
│   ├── App.css             # Additional styles
│   ├── index.css           # Tailwind imports & animations
│   └── main.jsx            # React entry point
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
└── postcss.config.js       # PostCSS configuration
```

## Customization

### Colors
Edit the color palette in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Modify these values
  }
}
```

### Content
- Update text content directly in component files
- Modify the brand name "SaaSify" throughout the components
- Replace placeholder icons and illustrations as needed

### Navigation
Edit navigation links in `src/components/Navbar.jsx`:
```javascript
const navLinks = [
  { name: 'Home', href: '#hero' },
  // Add or modify links here
];
```

## Features Overview

### Form Validation
The contact form includes:
- Required field validation
- Email format validation
- Minimum message length check
- Real-time error display
- Success message on submission

### Animations
- Fade-in animations on scroll
- Smooth scrolling between sections
- Hover effects on buttons and cards
- Mobile menu transitions

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Hamburger menu for mobile devices
- Flexible grid layouts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this for your projects!

## Support

For issues or questions, please open an issue on the repository.

---

Built with ❤️ using React + Vite + Tailwind CSS
