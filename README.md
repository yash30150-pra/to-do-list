# 🗒️ Premium Client-Side To-Do List Application

🚀 **Live Demo:** [https://work-roan-three.vercel.app](https://work-roan-three.vercel.app)

A high-performance, responsive, and aesthetically polished vanilla JavaScript To-Do List application. It features a fully state-driven architecture, event delegation, client-side persistence, and custom-designed UI elements within a sleek glassmorphic dark theme.

## ✨ Features

- **Full CRUD Support**: Add tasks, view list, toggle completeness, edit tasks inline (double-click), and delete tasks.
- **State-Driven Rendering**: The interface is projected directly from a central JavaScript state object, keeping the DOM synchronized at all times.
- **Automatic Client-Side Persistence**: Tasks and selected filters are saved in real-time to `window.localStorage`, preserving your data across browser reloads.
- **Delegated Event Listeners**: Optimized event binding where interactions (`click`, `dblclick`, `keydown`, `focusout`) bubble up to container elements, saving browser memory and keeping interactions efficient.
- **Semantic HTML5 Markup**: Built using semantic elements (`<main>`, `<header>`, `<section>`, `<ul>`, `<li>`, `<button>`, `<form>`) for maximum accessibility and readability.
- **Premium Dark Aesthetics**: Styled with custom checkmarks, sleek segmented filters, glowing borders, smooth hover animations, and a responsive layout using modern vanilla CSS.

---

## 🚀 Getting Started (Local Development)

Since this application is built with standard HTML, CSS, and vanilla JS, there are no build steps, compilers, or heavy node modules to install.

### Option 1: Open Directly in Browser
Simply open the `index.html` file in your browser of choice:
```bash
# Double-click index.html, or open it via terminal on Windows:
start index.html
```

### Option 2: Live Server (Recommended)
To run the project on a local development server with auto-refresh, you can use any static server. For example:

- **Using Node.js (`npx`):**
  ```bash
  npx serve .
  ```
- **Using VS Code:**
  Install the **Live Server** extension, then click the **Go Live** button at the bottom-right of your editor.

---

## 📦 Deployment Instructions

Here are the simplest ways to host this application online for free:

### ⚡ Deploy via Vercel (CLI)

1. Ensure you have the [Vercel CLI](https://vercel.com/cli) installed globally:
   ```bash
   npm install -g vercel
   ```
2. Navigate to the project directory and run the deployment command:
   ```bash
   vercel
   ```
3. Follow the CLI prompts to log in (if not already authenticated) and set up your project. Vercel will immediately deploy the static files and output a **live sharing link**.

---

### 🐙 Deploy via GitHub Pages

1. Initialize git and commit your files:
   ```bash
   git init
   ```
2. Create a new repository on GitHub.
3. Link your local project to your GitHub repository and push:
   ```bash
   git remote add origin <your-github-repo-url>
   git branch -M main
   git add .
   git commit -m "Initial commit of Premium To-Do List"
   git push -u origin main
   ```
4. Navigate to your repository on GitHub.
5. Go to **Settings** -> **Pages** (under Code and Automation).
6. Under **Build and deployment**, set the Source to **Deploy from a branch**.
7. Select your branch (e.g., `main` / `/root`) and click **Save**.
8. GitHub will automatically deploy your page and output a **live URL** (usually `https://<username>.github.io/<repo-name>/`) within a minute.
