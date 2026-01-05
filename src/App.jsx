import React, { useState, useEffect } from "react";
import { Terminal, Cpu, Layers, Zap, Moon, Sun, Github, ExternalLink, CheckCircle2 } from "lucide-react";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const stats = [
    { label: "React Version", value: "^18.3.0", icon: Zap, color: "text-yellow-500" },
    { label: "Build Tool", value: "Vite 6.0", icon: Cpu, color: "text-blue-500" },
    { label: "Runtime", value: "Node.js 24", icon: Terminal, color: "text-emerald-500" },
    { label: "UI Engine", value: "Tailwind ^3.4.0", icon: Layers, color: "text-cyan-500" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-2 font-bold text-xl text-slate-900 dark:text-white">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Terminal className="text-white w-5 h-5" />
          </div>
          <span>GeminiCanvas</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsDark(!isDark)}
            className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:scale-110 transition-all"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <a
            href="https://github.com/deanha-com/gemini-canvas-local"
            className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-indigo-600"
          >
            <Github className="w-5 h-5" />
            GitHub
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-6 pt-20 pb-12 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
          AI Design, <span className="text-indigo-600">Local Control.</span>
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Welcome to your local Gemini Canvas bridge. Paste your generated code into
          <code className="mx-2 px-2 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded text-sm font-mono">
            src/App.jsx
          </code>
          to see changes instantly with Hot Module Replacement.
        </p>

        {/* Environment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow"
            >
              <stat.icon className={`w-6 h-6 ${stat.color} mb-3 mx-auto`} />
              <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {stat.label}
              </div>
              <div className="text-lg font-bold text-slate-900 dark:text-white mt-1">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Instructions Card */}
        <div className="bg-slate-900 dark:bg-indigo-950/20 rounded-3xl p-8 text-left border border-slate-800 dark:border-indigo-500/20 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Terminal size={120} className="text-white" />
          </div>

          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <CheckCircle2 className="text-emerald-400" /> Getting Started
          </h2>

          <div className="space-y-4 relative z-10">
            {[
              { step: "01", text: "Generate a component or app in Gemini Canvas" },
              { step: "02", text: "Copy the code block using the button in the top right" },
              { step: "03", text: "Replace all content in your local src/App.jsx" },
              { step: "04", text: "Save and watch the magic happen!" },
            ].map((item) => (
              <div key={item.step} className="flex items-center gap-4">
                <span className="font-mono text-indigo-500 font-bold">{item.step}</span>
                <p className="text-slate-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center py-12 border-t border-slate-200 dark:border-slate-800 mt-12">
        <p className="text-sm text-slate-500 dark:text-slate-500 flex items-center justify-center gap-2">
          Crafted by humans, boosted by AI
        </p>
      </footer>
    </div>
  );
}
