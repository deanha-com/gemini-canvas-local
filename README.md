# 🚀 Gemini Canvas Local Starter (2026 Edition)

This is a specialized React starter kit designed to be 100% compatible with the **Gemini Canvas** environment. Use this to move AI-generated prototypes to your local machine for full-scale development.

## 🛠 System Requirements (2026 Standards)

To run this project, ensure your local machine meets these specifications:
* **Node.js:** `v22.x` or higher.
* **Package Manager:** `npm v10.x` or `pnpm v9.x`.
* **Browser:** Any modern evergreen browser (Chrome, Edge, Firefox, Safari).

## ⚡️ Quick Start

1.  **Clone & Install**
    ```bash
    git clone https://github.com/deanha-com/gemini-canvas-local
    cd gemini-canvas-local
    npm install
    ```

2.  **Launch the Environment**
    ```bash
    npm run dev
    ```
    The app will be running at `http://localhost:5173`.

## 🔄 How to use with Gemini Canvas

When Gemini generates a React application in the side-panel (Canvas):

1.  **Copy:** Click the "Copy" icon in the top-right of the Gemini Canvas code block.
2.  **Paste:** Open `src/App.jsx` in your editor (VS Code, etc.).
3.  **Replace:** Delete everything currently in `App.jsx` and paste the new code.
4.  **Save:** Your local browser will instantly refresh with the new UI.

## 📦 What's Included?

- **React 19:** Supporting the latest Actions API and the React Compiler.
- **Vite 6+:** Lightning-fast HMR (Hot Module Replacement).
- **Tailwind CSS 3.4+:** The exact styling engine used by the AI.
- **Lucide React:** The default icon library for all Gemini UI components.
- **Framer Motion:** Ready to handle any animations the AI generates.

## 📂 Git Workflow
When you are ready to push your changes:
```bash
git add .
git commit -m "Integrated new feature from Gemini Canvas"
git push origin main