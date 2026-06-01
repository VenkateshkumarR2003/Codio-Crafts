# Codio Crafts — Premium Freelance Agency Website

> "Where Code Meets Creativity"

A scroll-driven, animation-rich single-page React website built with:

- **React 18** + **Vite**
- **Tailwind CSS 3**
- **Framer Motion** — UI animations & parallax
- **GSAP + ScrollTrigger** — scroll-based animations
- **Lenis** — silky smooth inertia scrolling
- Fully responsive (mobile-first)

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── Cursor.jsx          # Custom glow cursor
│   ├── Navbar.jsx          # Sticky nav with scroll effect
│   ├── Hero.jsx            # Hero with parallax + logo float
│   ├── Marquee.jsx         # Continuous service ticker
│   ├── Intro.jsx           # Dark section with line reveals
│   ├── Services.jsx        # 5 service cards + CTA card
│   ├── Showcase.jsx        # Device mockup stage
│   ├── About.jsx           # Split layout + animated counters
│   ├── Process.jsx         # Horizontal scroll steps (GSAP)
│   ├── Testimonials.jsx    # 3 client testimonial cards
│   ├── Contact.jsx         # Glassmorphism form + WhatsApp
│   ├── Footer.jsx          # Minimal footer
│   └── useReveal.js        # IntersectionObserver hook
├── App.jsx                 # Root: Lenis init + section order
├── main.jsx
└── index.css               # Tailwind + global styles
```

---

## Customisation

### Colors (index.css & tailwind.config.js)
```
Primary (Navy):   #1E3A5F
Secondary (Blue): #2F80ED
Accent (Cyan):    #56CCF2
```

### WhatsApp Number
In `Contact.jsx`, replace the phone number in the `href`:
```jsx
href="https://wa.me/91XXXXXXXXXX"
```

### Counter Values
In `About.jsx`, update the `target` prop on each `<Counter>`:
```jsx
<Counter target={50} label="Projects Completed" />
<Counter target={30} label="Happy Clients" />
<Counter target={5}  label="Years Experience" />
```

---

## Features

| Feature | Implementation |
|---|---|
| Custom cursor | `Cursor.jsx` — RAF loop with lag |
| Smooth scroll | Lenis in `App.jsx` |
| Hero parallax | Framer Motion `useScroll` + `useTransform` |
| Scroll reveals | `useReveal.js` (IntersectionObserver) |
| Floating shapes | GSAP `gsap.to` infinite tweens |
| Animated counters | `useCounter` hook with `setInterval` |
| Horizontal process | CSS scroll-snap + GSAP ScrollTrigger |
| Marquee banner | CSS `@keyframes marquee` |
| Service card flip | Tailwind group-hover + Framer Motion |
| Contact form | Controlled React form + success state |
