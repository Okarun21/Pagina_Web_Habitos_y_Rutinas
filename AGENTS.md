# AGENTS.md - Agentic Coding Guidelines

## Project Overview
This is a React + TypeScript + Vite web application for habits and routines tracking. The project uses modern tooling with ES modules, strict TypeScript configuration, and ESLint for code quality.

**Tech Stack:**
- React 19.2+ with React DOM
- TypeScript ~6.0.2 with strict mode
- Vite 8.0+ with @vitejs/plugin-react
- ESLint 10.2+ with typescript-eslint
- Node.js types and browser globals

## Build/Lint/Typecheck Commands

### Development
```bash
npm run dev          # Start Vite dev server with HMR on default port 5173
npm run build        # Build for production (runs typecheck + vite build)
npm run preview      # Preview production build locally on port 4173
```

### Linting & Type Checking
```bash
npm run lint         # Run ESLint on all .ts/.tsx files
npx tsc -b          # Run TypeScript type checking (project references)
npx tsc -b --watch  # TypeScript watch mode with incremental builds
```

### Testing
No test framework is currently configured. To add tests:
1. Install vitest and testing libraries:
   ```bash
   npm install -D vitest @testing-library/react @testing-library/jest-dom
   ```
2. Add vitest config to `vite.config.ts`:
   ```ts
   import { defineConfig } from 'vite'
   import react from '@vitejs/plugin-react'
   import { configDefaults } from 'vitest/config'

   export default defineConfig({
     plugins: [react()],
     test: {
       ...configDefaults,
       environment: 'jsdom',
     },
   })
   ```
3. Run all tests: `npx vitest run`
4. Run single test: `npx vitest run src/path/to/test.ts`
5. Run tests in watch mode: `npx vitest`

### Common Workflow
Before committing changes, always run:
```bash
npm run lint && npm run build
```

## Code Style Guidelines

### Imports
- Use ES module syntax with `import/export`
- Project is `"type": "module"` - use `.ts`/`.tsx` extensions in imports
- Group imports: React/core libs → third-party → local modules → relative imports
- Use absolute imports when configured, relative imports for local files
- Example:
```tsx
import { useState } from 'react'
import { someUtil } from 'third-party-lib'
import { Button } from './components/Button'
import './App.css'
```

### Formatting
- Use 2 spaces for indentation
- Semicolons: optional (ESLint recommended config)
- Quotes: single quotes preferred
- Trailing commas: use in multiline objects/arrays
- Line ending: LF (Unix-style)
- Max line length: 100 characters (recommended)

### TypeScript
- Target: ES2023 with DOM library
- Module: ESNext with bundler resolution
- Enable strict mode (inferred from tsconfig settings)
- Use explicit type annotations for function parameters and return types
- Avoid `any` type - use `unknown` if type is truly unknown
- Use TypeScript's `erasableSyntaxOnly` - no enums or namespaces
- Prefer `type` over `interface` for object shapes
- Use `verbatimModuleSyntax` - import types with `import type { ... }`
- Enable `noUnusedLocals` and `noUnusedParameters` in tsconfig
- JSX: react-jsx (automatic runtime)
- Enable `noFallthroughCasesInSwitch` for safer switch statements
- Use `allowImportingTsExtensions` for Vite compatibility

### Naming Conventions
- **Components**: PascalCase (e.g., `App.tsx`, `HabitCard.tsx`)
- **Functions**: camelCase (e.g., `handleClick`, `formatDate`)
- **Variables/Constants**: camelCase (e.g., `count`, `userData`)
- **Types/Interfaces**: PascalCase (e.g., `type User = {...}`, `interface Props`)
- **CSS Modules**: kebab-case (e.g., `habit-card.module.css`)
- **Files**: Use kebab-case for non-component files, PascalCase for components

### React Patterns
- Use functional components with hooks
- State: `useState` for simple state, `useReducer` for complex state
- Effects: Always include dependency array in `useEffect`
- Event handlers: prefix with `handle` (e.g., `handleSubmit`, `handleClick`)
- Props: Define Props type/interface explicitly
- Use React 19 features (project uses React 19.2+)
- Avoid `React.FC` type - use explicit return types

### Error Handling
- Use try-catch blocks for async operations
- Provide user-friendly error messages
- Log errors appropriately (avoid console.log in production)
- Use error boundaries for React component errors
- Validate inputs at boundaries

### CSS/Styling
- Use CSS modules or standard CSS files (project uses `App.css`, `index.css`)
- Class names: kebab-case in CSS, camelCase when accessed via CSS modules
- Avoid inline styles except for dynamic values
- Use semantic HTML elements when possible

### File Structure
```
src/
├── components/     # Reusable React components
├── hooks/          # Custom React hooks
├── utils/          # Utility functions
├── types/          # TypeScript type definitions
├── assets/         # Static assets (images, icons)
├── App.tsx         # Main App component
├── main.tsx        # Entry point
├── App.css         # App styles
└── index.css       # Global styles
```

### ESLint Configuration
- Extends: ESLint recommended, TypeScript-ESLint recommended, React Hooks, React Refresh
- Browser globals are configured
- Ignores `dist/` directory
- React Compiler is NOT enabled (see README for setup instructions)

### Git Commit Guidelines
- Write clear, concise commit messages
- Use imperative mood ("Add feature" not "Added feature")
- Reference issue numbers when applicable
- Keep commits focused on single logical changes
