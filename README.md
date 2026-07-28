# AI Content Studio

AI-powered blog and content idea generator. Enter a topic, pick tone, style, and length, and get blog titles, outlines, articles, SEO keywords, meta descriptions, and social captions.

Built as a frontend capstone project with a modern SaaS-style dashboard.

## Quick Start

**Prerequisites:** Node.js 18+

```bash
git clone <repo-url>
cd ai-content-studio
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

When AI integration is added, create a `.env` file in the project root:

```env
REACT_APP_API_KEY=your_api_key_here
```

## Features

- **AI Generator** — topic-based content with configurable type, tone, style, and length
- **Output types** — blog titles, outlines, full articles, SEO keywords, meta descriptions, social captions
- **History** — view, search, delete, and duplicate past generations *(planned)*
- **Favorites** — save and manage generated content *(planned)*
- **Auth** — login, signup, logout, forgot password *(planned)*

## Tech Stack

React 19 · Create React App · Tailwind CSS · React Router · Axios · React Hook Form · Framer Motion · Lucide React · React Hot Toast

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run the app in development mode |
| `npm test` | Launch the test runner |
| `npm run build` | Build for production to the `build` folder |

## Project Conventions

Architecture, folder structure, and coding standards are documented in [claude.md](./claude.md).
