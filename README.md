# 🪔 Garba Workshop Landing Page

A beautiful post-event landing page for the Garba Workshop conducted by COEP Impression Committee, celebrating Navratri traditions with modern web technologies.

## ✨ Features

- **Traditional Theme**: Vibrant Navratri colors (orange, red, maroon, yellow) with cultural elements
- **Smooth Animations**: Floating diyas, rotating mandalas, fade-in effects, and hover animations
- **Responsive Design**: Fully responsive across all devices
- **Modern Tech Stack**: Built with React 18 + Vite for blazing-fast performance

## 📋 Sections

1. **Navbar** - Sticky navigation with smooth scrolling
2. **Hero Section** - Eye-catching banner with event details and statistics
3. **Description** - About the workshop with feature highlights
4. **Instructors** - Showcase of expert Garba instructors
5. **Gallery** - Interactive photo gallery with modal view
6. **Participants** - Statistics, testimonials, and participant information
7. **Footer** - Contact information and social links

## 🚀 Getting Started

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

The build files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Colors

Edit the CSS variables in `src/index.css`:

```css
:root {
  --primary-orange: #FF6B35;
  --primary-yellow: #F7931E;
  --primary-red: #C1272D;
  --primary-maroon: #662D91;
  --primary-pink: #ED1C24;
}
```

### Content

- **Event Details**: Edit `src/components/Hero.jsx`
- **Workshop Description**: Edit `src/components/Description.jsx`
- **Instructors**: Edit `src/components/Instructors.jsx`
- **Gallery Photos**: Edit `src/components/Gallery.jsx`
- **Participant Stats**: Edit `src/components/Participants.jsx`

## 📦 Project Structure

```
Navratri/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── Description.jsx
│       ├── Instructors.jsx
│       ├── Gallery.jsx
│       ├── Participants.jsx
│       └── Footer.jsx
└── README.md
```

## 🎭 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Lucide React** - Beautiful icon library
- **CSS3** - Animations and styling
- **Google Fonts** - Poppins & Playfair Display

## 🌟 Key Animations

- **Floating Diyas**: Smooth up-down animation
- **Rotating Mandalas**: Background decorative elements
- **Fade In Up**: Staggered content appearance
- **Hover Effects**: Interactive card transformations
- **Pulse Animation**: Attention-grabbing elements

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 🎉 Event Details

- **Event**: Garba Workshop
- **Organizer**: COEP Impression Committee
- **Venue**: COEP Technological University, Pune
- **Participants**: 150+ Students
- **Duration**: 6 Hours

## 📧 Contact

For any queries regarding the event or website:
- Email: impression@coep.ac.in
- Phone: +91 98765 43210

## 🙏 Credits

Developed with ❤️ by COEP Impression Committee

---

**Happy Navratri! 🪔✨**
