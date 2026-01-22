# AGENTS.md - Next.js Debridge Frontend

## Overview

This is the Next.js frontend application for the deBridge cross-chain protocol. This public website provides user interface for deBridge's cross-chain bridging services.

**Framework**: Next.js 15 + App Router + Tailwind CSS v4

## Styling & Theming

- **CSS Framework**: Tailwind CSS v4
- **Tailwind v4 Configuration**: Uses CSS-first approach with `@theme` directive instead of `tailwind.config.js`
  - Define custom design tokens directly in CSS using `@theme { --color-primary: #123456; --font-display: "Inter"; }`
  - No separate config file needed for basic customization
  - All design tokens become CSS variables automatically
  - Supports `@custom-variant`, `@variant`, and `@source` directives
  - Migration: Move theme values from `tailwind.config.js` to CSS `@theme` block
- **Dark mode**: Supported via `dark:` prefix, `class` strategy
- **Responsive**: `sm:`, `md:`, `lg:`, `xl:` prefixes
- **Custom colors**: Semantic color variables (text-paragraph-light, etc.)
- **Animations**: Custom classes like `animate-fade-in`, `animate-slide-up`
- **Fonts**: Geist Sans (sans), Geist Mono (mono)

## Component Guidelines

- **Functional components only**: No class components
- **Hooks only**: No lifecycle methods
- **Forward refs**: Use `React.forwardRef` with `displayName`
- **Conditional classes**: Use `cn()` utility (clsx-based)
- **One component per file**: Export component and types from same file
- **Client components**: For any hook calls (useState, useEffect, etc.), declare `"use client"` at the top of the file to mark it as a client component</content>
<parameter name="filePath">next-debridge/AGENTS.md
