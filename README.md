# AI Prompt Helper ✨

> **Convert simple prompts into clear, powerful prompts** — a beginner-friendly tool for learning prompt engineering.

![AI Prompt Helper Banner](./screenshots/banner.png)

---

## 📌 Project Description

**AI Prompt Helper** is a web application that helps beginners understand and practice **prompt engineering** — the skill of crafting effective instructions for AI models like ChatGPT, Gemini, and Claude.

You enter a rough, vague prompt, select a category, and the app instantly transforms it into a well-structured, role-based, context-rich prompt that gets far better results from any AI tool.

No API key. No backend. No cost. Runs entirely in the browser.

---

## ✅ Features

- 🧠 **5 Categories** — Study, Coding, Business, Design, General
- ✨ **Instant Prompt Improvement** — Rule-based template engine (no AI needed)
- 📋 **One-click Copy** — Copy the improved prompt to clipboard
- 🔄 **Reset** — Clear and start over
- 💡 **Prompt Tips Section** — Learn the 5 pillars of great prompts
- 📱 **Fully Responsive** — Works on desktop, tablet, and mobile
- 🎨 **Premium Dark UI** — Navy + purple gradient, glassmorphism, smooth animations

---

## 🛠 Tech Stack

| Layer     | Technology                   |
|-----------|------------------------------|
| Framework | React 19 + Vite 6            |
| Styling   | Vanilla CSS (no Tailwind)    |
| Fonts     | Inter + Space Grotesk (Google Fonts) |
| Logic     | Rule-based template engine   |
| Hosting   | GitHub Pages / Vercel / Netlify |

---

## 📸 Screenshots

> *(Replace these placeholders with actual screenshots after running the app)*

| Section        | Preview                           |
|----------------|-----------------------------------|
| Hero           | `./screenshots/hero.png`          |
| Prompt Input   | `./screenshots/prompt-input.png`  |
| Output         | `./screenshots/output.png`        |
| Tips           | `./screenshots/tips.png`          |

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js v18+ installed
- npm or yarn

### Steps

```bash
# 1. Clone this repository
git clone https://github.com/your-username/ai-prompt-helper.git

# 2. Navigate into the project folder
cd ai-prompt-helper

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev

# 5. Open in browser
# → http://localhost:5173
```

### Build for Production
```bash
npm run build
# Output goes to ./dist folder
```

---

## 💡 How the Prompt Improvement Logic Works

The app uses **category-specific templates** that inject your input into a structured prompt format:

```
[Role Assignment] + [Task Description] + [Output Format Rules] + [Constraints]
```

### Example — Coding Category:
**Input:** `"how to sort an array"`

**Output:**
```
Act as a senior software developer and code mentor. Help me with the following task:

"how to sort an array"

Please:
1. Explain the approach and reasoning before writing code
2. Provide clean, well-commented code with a modern best-practice style
3. Walk through the solution step by step
4. Mention edge cases and common mistakes to avoid
5. Suggest any tools, libraries, or patterns that could help
```

---

## 🔮 Future Improvements

- [ ] **Real AI Integration** — Connect to OpenAI / Gemini API for dynamic improvements
- [ ] **Prompt History** — Save past prompts in localStorage
- [ ] **Export as PDF** — Download your improved prompts
- [ ] **Dark/Light Mode Toggle**
- [ ] **More Categories** — Creative Writing, Marketing, Research, Data Science
- [ ] **Prompt Rating System** — Rate how helpful the improved prompt was
- [ ] **Share Prompts** — Generate shareable links for prompts
- [ ] **Multi-language support** — Generate prompts in other languages

---

## 👩‍💻 Author

**Shreya Ningaiah**

- 🐙 GitHub: [@shreyaningaiah](https://github.com/shreyaningaiah)
- 💼 LinkedIn: [Shreya Ningaiah](https://linkedin.com/in/shreyaningaiah)

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

<div align="center">
  Built with ❤️ for the hackathon community. If this helped you, ⭐ the repo!
</div>
# ai-prmpt-helper
# ai-prompt-helper
