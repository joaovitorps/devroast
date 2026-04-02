# 🔥 DevRoast

> **AI-powered code analysis that tells it like it is.** Get intelligent feedback on your code through witty, insightful "roasts."

DevRoast is a modern web application that analyzes your code and provides constructive criticism wrapped in humor. Whether you're learning to code, reviewing teammates' work, or just looking for a fresh perspective, DevRoast delivers actionable insights with a personality.

---

## ✨ Features

### **Smart Code Analysis**
DevRoast examines your code for quality, performance, and best practices. It looks beyond syntax to understand what your code actually does and how well it does it.

### **Language Support**
Analyze code written in multiple programming languages. DevRoast understands the idioms and best practices specific to each language.

### **Diff Comparison**
Submit different versions of your code and see exactly what changed. DevRoast highlights improvements, regressions, and interesting patterns across versions.

### **Leaderboard Rankings**
See how your code scores compare to others in the community. Climb the rankings by improving code quality and implementing feedback.

### **Visual Feedback**
Color-coded quality scores, syntax highlighting, and intuitive UI make it easy to understand where your code can improve.

### **Community Driven**
Learn from others' roasts, see trending patterns, and improve your skills alongside a community of developers.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/rocketseat/nlw-operator-devroast.git
cd devroast

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. You'll see the DevRoast interface ready for action.

### Build for Production

```bash
npm run build
npm start
```

---

## 📖 How It Works

1. **Submit Your Code** - Paste code snippets or upload files
2. **Get Analyzed** - AI examines quality, patterns, and best practices
3. **Receive Roasts** - Get insightful feedback delivered with personality
4. **Learn & Improve** - Use feedback to write better code
5. **Share & Compare** - Compare versions and compete on the leaderboard

---

## 🛠 Tech Stack

Built with modern web technologies for a smooth, fast experience:

- **React 19** - Latest React with improved performance
- **Next.js 16** - Production-ready framework with built-in optimizations
- **TypeScript 5** - Type safety and better developer experience
- **Tailwind CSS 4** - Utility-first styling for beautiful UIs
- **Base-UI** - Unstyled, accessible component library
- **Shiki** - Beautiful code syntax highlighting
- **Biomejs** - Fast JavaScript/TypeScript linting and formatting

---

## 🎓 Built for NLW Operator 2026

DevRoast was built during **[NLW Operator 2026](https://www.rocketseat.com.br)**, an event by **Rocketseat** that brings together developers to build innovative projects in just a few days. 

If you're looking to level up your development skills, check out Rocketseat's courses and community resources.

---

## 💡 Contributing

We welcome contributions! Whether it's bug fixes, new features, or documentation improvements:

1. **Fork** the repository
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes** following the project's code patterns (see `AGENTS.md`)
4. **Test thoroughly** - Run `npm run build` to verify everything works
5. **Commit with clear messages** - Use conventional commits (e.g., `feat:`, `fix:`, `docs:`)
6. **Push to your branch** and **open a Pull Request**

### Code Quality

This project uses Biomejs for linting and formatting. Run:

```bash
npm run lint      # Check code style
npm run format    # Auto-format code
npm run build     # Build and type-check
```

---

## 📋 Project Structure

```
devroast/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   │   ├── ui/          # Reusable UI components
│   │   └── home/        # Home page specific components
│   └── lib/             # Utilities and helpers
├── public/              # Static assets
├── AGENTS.md            # Technical guidelines for developers
├── tailwind.config.ts   # Tailwind design tokens
└── package.json         # Project dependencies
```

---

## 📝 Development Guidelines

For detailed technical information about project patterns, component architecture, and best practices, see `AGENTS.md`.

Key principles:
- **Single-file Component Architecture** - All composite components in one file with clear sections
- **Tailwind Array Directives** - Type-safe styling without template literals
- **React Context Pattern** - For component-level state management
- **Accessibility First** - Using Base-UI for semantic, accessible components

---

## 🐛 Found a Bug?

If you discover an issue, please open an issue on GitHub with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Your environment (OS, Node version, etc.)

---

## 📄 License

This project is part of the NLW Operator event by Rocketseat. Check the LICENSE file for details.

---

## 🙌 Support

- 📚 Read the technical docs in `AGENTS.md`
- 💬 Ask questions in issues or discussions
- 🌟 Star the repo if you find it useful!

---

**Happy coding! May your roasts be witty and your code be clean.** 🔥
