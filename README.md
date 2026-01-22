# NextApp Solutions - Corporate Web Platform

NextApp Solutions is a technology firm dedicated to bridging the digital divide in Africa. This repository contains the source code for our primary web platform, designed to showcase our dual-mission: building world-class digital talent and delivering high-impact technology solutions for institutions and startups.

## 🚀 Overview

The platform serves as a high-performance, single-page application (SPA) focused on clarity, aesthetics, and user engagement. It is built using modern web standards and integrated with AI to provide real-time assistance to prospective partners and students.

## 🛠 Tech Stack

- **Framework:** React 19 (via ESM modules)
- **Styling:** Tailwind CSS (Modern Utility-first architecture)
- **Icons:** Lucide React
- **AI Integration:** Google Gemini API (@google/genai)
- **Typography:** Inter & Plus Jakarta Sans
- **Form Handling:** FormSubmit integration for high-reliability lead capture

## ✨ Key Features

- **Responsive Bento-Grid UI:** A custom-designed capability section using a modern bento-box layout.
- **NextBot AI Assistant:** An intelligent conversational agent powered by Gemini, specifically tuned to answer questions about NextApp's services and impact.
- **Dynamic Track Record:** Showcase of live, proven projects (Societal Lens, Harvest Edge, etc.).
- **SDG Mapping:** Visual alignment with UN Sustainable Development Goals (4, 8, 9, 10, 17).
- **Optimized Performance:** Minimal dependencies, utilizing CDN-based ESM imports for fast load times without heavy build-step overhead.

## 📂 Project Structure

```text
├── components/
│   ├── Navbar.tsx      # Adaptive navigation with custom SVG branding
│   ├── Footer.tsx      # Comprehensive site map and contact info
│   ├── NextBot.tsx     # AI chat interface component
│   └── ...
├── services/
│   └── geminiService.ts # Gemini API integration and system prompting
├── constants.tsx        # Centralized project data and SDG definitions
├── types.ts             # TypeScript interfaces and enums
├── App.tsx              # Main layout and section orchestration
└── index.html           # Entry point and global styling
```

## 🛠 Local Development

To run this project locally, simply serve the root directory using any local web server (e.g., Live Server, Nginx, or Python's `http.server`). 

**Note on API Keys:**
The `NextBot` component requires a valid Gemini API key. Ensure `process.env.API_KEY` is configured in your environment to enable AI chat functionality.

## 📬 Contact & Inquiries

We are always open to strategic partnerships, talent funding, and technology projects.

- **Email:** info@nextapp.com.ng / teamnextapp@gmail.com
- **Phone:** 08082858501
- **Location:** Nigeria (Serving Africa & the Global Market)

---

© 2026 NextApp Solutions. Built for African Excellence.
