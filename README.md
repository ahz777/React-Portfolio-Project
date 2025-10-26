# React Portfolio Project

A modern, responsive portfolio website built with React to showcase projects, skills, and experience. This portfolio features a clean design, smooth navigation, and dynamic content.

## 🚀 Features

- **Home Page**: Introduction with a dynamic quote display that fetches random inspirational quotes
- **About Page**: Detailed bio, technical skills, and education information
- **Projects Page**: Showcase of completed projects and work samples
- **Deployments Page**: Information about deployed applications and hosting details
- **Blog Page**: Blog posts and articles
- **Contact Page**: Contact form for inquiries and collaboration opportunities
- **Responsive Design**: Fully responsive layout that works on all devices
- **Dynamic Quotes**: Integration with a quotes API to display random quotes
- **State Management**: Redux for efficient state management
- **Routing**: Client-side routing using React Router

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.1
- **State Management**: Redux Toolkit & React-Redux
- **Routing**: React Router DOM 7.9.3
- **HTTP Client**: Axios
- **Build Tool**: Vite 7.1.7
- **Styling**: CSS3
- **Linting**: ESLint 9.36.0

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn

## 💻 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd React\ Portfolio\ Project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🚀 Usage

### Development Server

Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Lint Code

Check code quality with ESLint:
```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx      # Navigation component
│   └── Layout.jsx      # Layout wrapper component
├── pages/
│   ├── Home.jsx        # Home page with quote feature
│   ├── About.jsx       # About page with skills and education
│   ├── Projects.jsx    # Projects showcase page
│   ├── Deployments.jsx # Deployments information page
│   ├── Blog.jsx        # Blog page
│   └── Contact.jsx     # Contact form page
├── features/
│   └── quoteSlice.js   # Redux slice for quote management
├── data/
│   └── deployments.js  # Deployment data
├── App.jsx             # Main App component with routing
├── main.jsx            # React entry point
└── index.css           # Global styles
```

## 📝 Components Overview

### Navbar
Navigation component for site-wide navigation between pages.

### Layout
Wrapper component that provides consistent layout structure across all pages.

### Pages
- **Home**: Landing page with introduction and dynamic quote display
- **About**: Personal bio, technical skills, and educational background
- **Projects**: Portfolio of completed projects
- **Deployments**: Information about deployed applications
- **Blog**: Blog articles and posts
- **Contact**: Contact information and inquiry form

## 🔄 State Management

The project uses Redux Toolkit for state management, specifically for:
- **Quote State**: Manages the current quote, author, loading state, and error handling

## 🎨 Styling

The project uses vanilla CSS with organized CSS files for each page:
- Global styles in `index.css`
- Page-specific styles in respective `.css` files (e.g., `Home.css`, `About.css`)

## 🔗 Routing

All routing is configured in `App.jsx` using React Router DOM:
- `/` - Home page
- `/about` - About page
- `/projects` - Projects page
- `/deployments` - Deployments page
- `/blog` - Blog page
- `/contact` - Contact page

## 📚 Skills

Technical skills showcased in the portfolio include:
- **Languages**: C++, Python, JavaScript, TypeScript
- **Frontend**: React, Redux, TailwindCSS, Bootstrap
- **Backend**: Node.js, Express.js

## 👨‍💼 About the Developer

**Abdallah Hassan Zidan** - Full Stack Developer
- Computer Science graduate from Higher Technological Institute (2023)
- Specialized in building seamless digital experiences with focus on performance, accessibility, and clean UI
- Experienced in full-stack web development using React.js and Node.js
- Strong in software testing and technical coordination

## 📧 Contact

For inquiries or collaboration opportunities, please use the contact form on the website or reach out directly through the Contact page.

## 📄 License

This project is open source and available under the [MIT License](LICENSE) (if applicable).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with ❤️ using React and Vite**
