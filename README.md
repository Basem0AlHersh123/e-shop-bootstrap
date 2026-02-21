# 🛒 E-Shop – Modern E-Commerce Website (Bootstrap Edition)

> **A responsive, feature-rich online store built with React and Bootstrap — clean, professional, and ready to scale.**

[![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5+-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3+-7952B3?logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![React Router](https://img.shields.io/badge/React_Router-6.30+-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)

---

## 📖 Introduction

Welcome to **E-Shop**, a modern e-commerce platform built with **React + Vite** and styled with **Bootstrap 5**. This project offers a polished, responsive shopping experience with intuitive navigation, product browsing, and user-friendly UI components — all powered by Bootstrap’s robust grid system and utility classes.

Ideal for developers who want a **production-ready storefront** with minimal setup and maximum compatibility.

---

## 🎥 Demo & Navigation

### Screenshots

| **Homepage** | **Product Listing** |
|:---:|:---:|
| ![Homepage](https://placehold.co/600x400/e9ecef/333333?text=Homepage) | ![Products](https://placehold.co/600x400/e9ecef/333333?text=Product+Grid) |

| **Product Detail** | **Responsive Navbar** |
|:---:|:---:|
| ![Detail](https://placehold.co/600x400/f8f9fa/333333?text=Product+Details) | ![Navbar](https://placehold.co/600x400/212529/ffffff?text=Dark+Navbar) |

---

## 🚀 Key Features

- **🛍️ Product Showcase**: Browse items using Bootstrap’s responsive card grid.
- **🔍 Smart Search**: Filter products instantly with live search.
- **🌙 Light/Dark Mode**: Toggle between themes with persistent `localStorage` support.
- **📱 Fully Responsive**: Mobile-first design using Bootstrap’s grid (`col-md-*`, `row`, etc.).
- **🧩 Reusable Components**: Modular structure (`Navbar`, `Footer`, `ProductCard`).
- **⚡ Fast & Reliable**: Leverages Bootstrap’s battle-tested CSS for consistent rendering.

---

## 🛠️ Tech Stack

- **Frontend**: React 18+, JavaScript (ES6+)
- **Build Tool**: Vite
- **Styling**: Bootstrap 5 + custom CSS overrides
- **Routing**: React Router DOM v6
- **State Management**: React Context API (`ThemeContext`)
- **Icons**: Bootstrap Icons
- **Data**: Local JSON (`products.json`, `testimonials.json`) — easily replaceable with APIs

---

## 📦 Installation

Get the Bootstrap version up and running in minutes:

1. **Clone the repository**
   ```bash
   git clone https://github.com/Basem0AlHersh123/e-shop-bootstrap.git
   cd e-shop-bootstrap
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in your browser**  
   Visit `http://localhost:5173`

---

## 🏃 Usage

- Toggle **dark/light mode** via the theme switcher in the navbar.
- Use the **search bar** to filter products by name.
- Click any product to view its **details page**.
- Navigate using the **Bootstrap-powered navbar** or **footer links**.
- All layouts adapt seamlessly from mobile to desktop thanks to Bootstrap’s responsive utilities.

---

## 🎨 Custom Styling

This project extends Bootstrap with:
- Custom CSS variables for dark mode (`--bg-primary`, `--text-primary`, etc.)
- Theme-aware components (navbar, cards, buttons)
- Responsive breakpoints (`sm`, `md`, `lg`, `xl`)

To customize colors or spacing, edit `src/styles/theme.css` or override Bootstrap SASS variables.

---

## 🤝 Contributing

Contributions are welcome! To contribute:
1. Fork the repo
2. Create your feature branch (`git checkout -b feature/NewFeature`)
3. Commit your changes (`git commit -m 'Add some new feature'`)
4. Push to the branch (`git push origin feature/NewFeature`)
5. Open a Pull Request

---

> ✨ **Built with ❤️ by Basem Al-Hersh**  
> *Powered by React + Bootstrap • Designed for everyone.*

*Deployed with Vite • Styled with Bootstrap 5 • Ready for production.*
