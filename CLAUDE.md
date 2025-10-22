# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Sharkopedia is a Next.js 16 application built with TypeScript and Tailwind CSS. The project follows Next.js conventions for file-based routing and is configured for static export to DigitalOcean App Platform.

## Essential Commands

### Development
```bash
npm run dev          # Start development server on http://localhost:3000
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run export       # Build and export static site to _static/ directory
```

## Architecture

### Routing and Pages
- **File-based routing**: Files in `pages/` automatically become routes
  - `pages/index.tsx` → `/`
  - `pages/api/hello.ts` → `/api/hello`
- **API Routes**: Server-side handlers go in `pages/api/` directory
- **Page files**: Must use `.tsx` extension and default export a React component

### Special Files
- `pages/_app.tsx`: App wrapper that applies global styles to all pages
- `pages/_document.tsx`: Customizes HTML document structure (language, head, body)

### Styling
- **Tailwind CSS**: Utility-first CSS framework configured in `tailwind.config.js`
- **Global styles**: `styles/globals.css` includes Tailwind directives and CSS custom properties
- **Theme support**: CSS variables in globals.css support light/dark mode

### TypeScript Configuration
- **Path alias**: `@/*` maps to project root for cleaner imports (configured in `tsconfig.json`)
- **Strict mode**: TypeScript strict mode is enabled

### Build Configuration
- **Image optimization disabled**: `unoptimized: true` in `next.config.js` for static export compatibility
- **React Strict Mode**: Enabled for development checks
- **Static export**: Custom `export` script builds and exports to `_static/` directory for DigitalOcean hosting

## Project Structure

Currently a minimal Next.js setup. Common directories not yet present but ready for implementation:
- `components/` - Reusable React components
- `lib/` - Utility functions and helpers
- `hooks/` - Custom React hooks
- `types/` - TypeScript type definitions

## Development Notes

- This is a pages-based Next.js app (not using App Router)
- No state management library is configured yet
- Tailwind content paths are configured for `pages/`, `components/`, and `app/` directories
