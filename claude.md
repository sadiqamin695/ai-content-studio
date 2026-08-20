# CLAUDE.md — Project Conventions

# ContentCraft AI – AI Blog & Content Generator

## Project Overview

ContentCraft AI is a modern AI-powered content generation web application built as a frontend capstone project.

Users can enter a topic, choose content settings (such as content type, tone, writing style, and length), and generate AI-powered content including blog titles, blog outlines, articles, SEO content, and social media posts.

The application should feel like a real SaaS product similar to ChatGPT, Notion, Linear, or Vercel Dashboard.

---

# Tech Stack

- React (Create React App)
- JavaScript (ES6+)
- npm
- Tailwind CSS
- React Router
- Axios
- React Hook Form
- Zustand (optional for global state)
- Framer Motion
- Lucide React Icons
- React Hot Toast

---

# Project Goal

Build a production-quality frontend application that demonstrates:

- Clean UI/UX
- AI API Integration
- Responsive Design
- Reusable Components
- State Management
- Authentication Ready
- Modern SaaS Dashboard Design

---

# Core Features

### Authentication

- Login
- Signup
- Logout
- Forgot Password
- Google Sign In (optional)

---

### AI Generator

User can:

- Enter a topic
- Select Content Type
- Select Tone
- Select Writing Style
- Select Content Length
- Click Generate

The AI returns:

- Blog Titles
- Blog Outline
- Article
- Social Media Caption
- SEO Keywords
- Meta Description

---

### History

Users can:

- View previous generations
- Search history
- Delete history
- Duplicate previous prompts

---

### Favorites

Users can:

- Save generated content
- Remove favorites
- Search favorites

---

### Dashboard

Display simple statistics like:

- Total Generations
- Favorites
- Recent Activity

---

### Export

Allow users to:

- Copy Content
- Download TXT
- Download PDF
- Download Markdown

---

### Theme

Support:

- Light Mode
- Dark Mode
- System Theme

Persist user preference using Local Storage.

---

# UI Guidelines

The UI should be inspired by:

- ChatGPT
- Notion
- Vercel
- Linear

Requirements:

- Minimal
- Clean
- Professional
- Responsive
- Rounded Corners
- Soft Shadows
- Smooth Animations
- Beautiful Typography

---

# Folder Structure

src/

components/

pages/

layouts/

hooks/

services/

utils/

context/

assets/

constants/

---

# Component Guidelines

- Functional Components only
- Use React Hooks
- One component per file
- Keep components small and reusable
- Avoid duplicate code
- Use meaningful component names

Example:

Button.jsx

Navbar.jsx

Sidebar.jsx

GeneratorForm.jsx

HistoryCard.jsx

FavoriteCard.jsx

---

# State Management

Prefer:

- React Context
- Zustand (if global state becomes large)

Store:

- User
- Theme
- Generated Content
- History
- Favorites
- Loading State

---

# API Guidelines

Create a dedicated API folder.

Example:

services/

aiService.js

authService.js

historyService.js

Do NOT place API calls directly inside UI components.

---

# Styling Rules

- Tailwind CSS preferred
- Avoid inline styles
- Use reusable utility classes
- Keep spacing consistent
- Mobile-first approach

---

# Responsive Design

Support:

- Mobile
- Tablet
- Laptop
- Desktop

Never allow horizontal scrolling.

---

# Animations

Use Framer Motion for:

- Page transitions
- Card hover
- Button hover
- Fade animations
- Loading animations

Keep animations smooth and subtle.

---

# Error Handling

Handle:

- Empty Topic
- API Errors
- Network Errors
- Loading States
- No Results

Always display user-friendly error messages.

---

# Loading States

Every async action should include:

- Loading Spinner
- Skeleton UI
- Disabled Buttons while loading

Never leave users wondering if the app is working.

---

# Notifications

Use React Hot Toast.

Examples:

- Content Generated
- Saved Successfully
- Removed from Favorites
- Copied to Clipboard
- Network Error

---

# Accessibility

- Keyboard Navigation
- ARIA Labels
- Visible Focus States
- Proper Color Contrast

---

# Performance

Prefer:

- Lazy Loading
- Dynamic Imports
- Memoization where needed

Avoid unnecessary re-renders.

---

# Code Style

- Use descriptive variable names.
- Prefer readability over clever code.
- Keep functions short and focused.
- Avoid deeply nested logic.
- Use early returns when appropriate.
- Add comments only where they improve understanding.

---

# Git Commit Convention

Use Conventional Commits.

Examples:

feat: add AI content generator

feat: create dashboard layout

fix: resolve favorite save bug

docs: update README

refactor: simplify generator component

style: improve button spacing

chore: update dependencies

---

# AI Assistant Instructions

When making changes:

1. Explain what you are going to change before writing code.
2. Keep the implementation beginner-friendly.
3. Prefer simple, maintainable solutions.
4. Reuse existing components whenever possible.
5. Avoid introducing unnecessary libraries.
6. Follow the existing project structure.
7. Maintain consistent naming conventions.
8. Write clean, readable code.
9. Ensure responsive behavior for all new UI.
10. Preserve the existing design language unless explicitly asked to redesign it.

---

# Things to Avoid

- Class Components
- Inline CSS
- Duplicate Components
- Large Components (300+ lines)
- Hardcoded API Keys
- Unused Packages
- Complex Logic inside JSX
- Repeated Code

---

# Definition of Done

A feature is considered complete when:

- It works correctly.
- It is responsive.
- It matches the existing UI.
- It handles loading and error states.
- It follows the project conventions.
- It is reusable.
- It has clean, readable code.
- No console warnings or errors remain.

---

# Overall Development Philosophy

Build the application like a real-world SaaS product rather than a college assignment.

Prioritize:

1. Clean Architecture
2. Excellent User Experience
3. Reusable Components
4. Responsive Design
5. Maintainable Code
6. Simplicity
7. Performance
8. Scalability

## Rules learned from prompting drill (FL-0X)
- Always specify exact validation behavior (when errors show, what triggers them) — vague prompts skip this
- Explicitly ask for accessibility (labels, aria attributes) — AI doesn't add these by default without being told
- Always request tests + run them — catches bugs that "looks right" visually hides