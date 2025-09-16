# 🎨 Eksplorasi TailwindCSS + GSAP

Sebuah landing page yang menakjubkan yang menggabungkan kekuatan **TailwindCSS** dengan animasi **GSAP** yang smooth dan interaktif! Dibuat khusus untuk tugas eksplorasi TailwindCSS dengan fokus pembelajaran dan pembiasaan diri menggunakan utility-first CSS framework.

## 📸 Screenshots

![Hero Section](screenshot-hero.png)
*Hero section dengan gradient background dan floating elements*

![Features Grid](screenshot-features.png) 
*Features grid dengan stagger animations*

![Interactive Playground](screenshot-interactive.png)
*Interactive section dengan controllable animations*

## ✨ Fitur Unggulan

- 🎨 **Desain Modern** - Interface yang clean dan contemporary menggunakan TailwindCSS
- ⚡ **Animasi Smooth** - Animasi GSAP yang halus di SEMUA komponen
- 📱 **Fully Responsive** - Tampil sempurna di semua device (mobile-first approach)
- 🌙 **Dark Mode Support** - Toggle tema gelap dan terang dengan animasi
- 🎮 **Elemen Interaktif** - Interactive playground dengan controllable timeline
- 🔥 **Performance Optimized** - Optimasi performa untuk loading yang cepat
- 🎯 **Bahasa Indonesia** - Konten dalam bahasa Indonesia untuk pembelajaran lokal

## 🛠️ Tech Stack

- **Next.js 15** - React framework terbaru dengan App Router
- **TailwindCSS v4** - Utility-first CSS framework
- **GSAP** - Professional animation library dengan ScrollTrigger
- **TypeScript** - Type-safe JavaScript untuk development yang robust
- **Lucide React** - Beautiful icon library
- **Shadcn/ui** - High-quality component library

## 🚀 Cara Instalasi di VSCode

### Prasyarat
- Node.js (versi 18 atau lebih baru)
- VSCode dengan extensions berikut:
  - ES7+ React/Redux/React-Native snippets
  - Tailwind CSS IntelliSense
  - TypeScript Importer
  - Auto Rename Tag
  - Prettier - Code formatter

### Langkah Instalasi

#### Opsi 1: Next.js Development (Recommended)

\`\`\`bash
# 1. Clone atau download project ini
git clone [repository-url]
cd tailwind-gsap-showcase

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# 4. Buka browser di http://localhost:3000
\`\`\`

#### Opsi 2: CDN Version (Standalone)

\`\`\`bash
# 1. Buka file public/index.html di browser
# 2. Atau gunakan Live Server extension di VSCode
# 3. Right-click pada index.html > Open with Live Server
\`\`\`

### Setup VSCode untuk Development Optimal

1. **Install Extensions yang Direkomendasikan:**
   \`\`\`
   - Tailwind CSS IntelliSense (bradlc.vscode-tailwindcss)
   - ES7+ React/Redux/React-Native snippets (dsznajder.es7-react-js-snippets)
   - Auto Rename Tag (formulahendry.auto-rename-tag)
   - Prettier - Code formatter (esbenp.prettier-vscode)
   - TypeScript Importer (pmneo.tsimporter)
   \`\`\`

2. **Settings.json Configuration:**
   \`\`\`json
   {
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "tailwindCSS.includeLanguages": {
       "typescript": "typescript",
       "typescriptreact": "typescriptreact"
     },
     "tailwindCSS.experimental.classRegex": [
       "tw`([^`]*)",
       ["clsx\$$([^)]*)\$$", "(?:'|\"|`)([^']*)(?:'|\"|`)"]
     ]
   }
   \`\`\`

3. **Keyboard Shortcuts untuk Productivity:**
   - `Ctrl+Shift+P` → "Tailwind CSS: Show All Classes"
   - `Ctrl+Space` → Autocomplete Tailwind classes
   - `Alt+Shift+F` → Format document

## 🎯 Fitur Animasi GSAP

### 1. Header Animation
- ✅ Slide down effect saat page load
- ✅ Logo pulse animation continuous
- ✅ Smooth navigation transitions
- ✅ Theme toggle dengan rotation effect

### 2. Hero Section
- ✅ Staggered text animations dengan scale
- ✅ Floating background elements
- ✅ Interactive buttons dengan hover effects
- ✅ Stats cards dengan glass effect

### 3. Features Grid
- ✅ Cards dengan stagger animation
- ✅ Hover effects yang smooth dengan scale & rotation
- ✅ ScrollTrigger integration
- ✅ Icon animations pada hover

### 4. Interactive Playground
- ✅ Controllable GSAP timeline
- ✅ Real-time animation controls
- ✅ Ripple effects dengan mouse interaction
- ✅ Floating balls dengan physics

### 5. Stats Counter
- ✅ Animated number counting
- ✅ ScrollTrigger activation
- ✅ Visual feedback dengan scale

### 6. Footer
- ✅ Slide up animation
- ✅ Social icons hover effects
- ✅ Heart beat animation continuous

## 🎨 Design System

### Color Palette
\`\`\`css
:root {
  --primary: #0891b2;    /* Cyan - untuk brand dan CTA */
  --secondary: #84cc16;  /* Lime - untuk accents */
  --background: #ffffff; /* White - background utama */
  --foreground: #374151; /* Gray - text utama */
}

.dark {
  --primary: #0ea5e9;    /* Sky blue - dark mode primary */
  --background: #0f172a; /* Slate - dark background */
  --foreground: #f1f5f9; /* Light gray - dark mode text */
}
\`\`\`

### Typography
- **Headings**: Geist Sans (bold weights)
- **Body**: Geist Sans (regular & medium)
- **Code**: Geist Mono

### Layout Principles
- **Mobile-first responsive design**
- **Flexbox untuk layout utama**
- **CSS Grid untuk complex layouts**
- **Glass effects dengan backdrop-blur**
- **Consistent spacing scale (4px base)**

## 📚 Struktur Project

\`\`\`
├── app/
│   ├── globals.css          # Global styles & Tailwind config
│   ├── layout.tsx           # Root layout dengan fonts
│   └── page.tsx             # Main page dengan GSAP setup
├── components/
│   ├── header.tsx           # Navigation dengan animations
│   ├── hero.tsx             # Hero section dengan stagger
│   ├── features.tsx         # Features grid dengan hover
│   ├── interactive.tsx      # Interactive playground
│   ├── stats.tsx            # Animated counters
│   ├── cta.tsx              # Call-to-action section
│   └── footer.tsx           # Footer dengan social links
├── public/
│   └── index.html           # CDN version (standalone)
└── README.md                # Dokumentasi lengkap
\`\`\`

## 🔧 Customization Guide

### Mengubah Warna
Edit `app/globals.css`:
\`\`\`css
:root {
  --primary: #your-color;
  --secondary: #your-accent;
}
\`\`\`

### Menambah Animasi
Contoh menambah animasi baru:
\`\`\`typescript
useEffect(() => {
  gsap.fromTo(".my-element", 
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
  )
}, [])
\`\`\`

### Responsive Breakpoints
\`\`\`css
/* Mobile first approach */
.class { /* Mobile styles */ }
@media (min-width: 768px) { /* md: */ }
@media (min-width: 1024px) { /* lg: */ }
@media (min-width: 1280px) { /* xl: */ }
\`\`\`

## 📖 Learning Resources

- [TailwindCSS Documentation](https://tailwindcss.com/docs) - Official docs
- [GSAP Documentation](https://greensock.com/docs/) - Animation library
- [Next.js Documentation](https://nextjs.org/docs) - React framework
- [Shadcn/ui Components](https://ui.shadcn.com/) - Component library

## 🎓 Untuk Pembelajaran

Project ini dibuat khusus untuk:
- ✅ **Eksplorasi TailwindCSS** - Membiasakan diri dengan utility classes
- ✅ **Praktik Animasi** - Belajar GSAP dengan real-world examples
- ✅ **Modern Development** - Next.js, TypeScript, dan best practices
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **Component Architecture** - Modular dan reusable components

## 🤝 Contributing

Silakan fork project ini dan buat improvements! Beberapa ide pengembangan:
- Tambah more interactive elements
- Implement more GSAP plugins (MorphSVG, etc.)
- Add more color themes
- Create more animation presets

## 📄 License

MIT License - bebas digunakan untuk project apapun!

---

**Dibuat dengan ❤️ untuk tugas TailwindCSS exploration**

*Semoga cepat sembuh dan selamat mengerjakan tugas! Jangan lupa screenshot hasilnya untuk README ya! 🙏*

### 💡 Tips untuk Screenshot:
1. Buka di browser (Chrome/Firefox)
2. Tekan F12 untuk dev tools
3. Toggle device toolbar untuk mobile view
4. Screenshot di berbagai breakpoints
5. Capture animasi dengan screen recording tools

**Happy Coding! 🚀**
