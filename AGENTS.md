<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# DevRoast - UI Components & Architecture Guide

> **DevRoast**: An AI-powered code analysis tool that provides intelligent feedback on your code through witty "roasts". Built during NLW Operator 2026 by Rocketseat.

## Project Overview

DevRoast is a Next.js application that analyzes user-submitted code and provides detailed feedback on:

- Code quality issues (critical, warning, good practices)
- Diff comparisons showing improvements
- Language-specific insights
- Leaderboard rankings based on code scores

### Tech Stack

- **Frontend**: React 19 + Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4 + CVA for component variants
- **UI Primitives**: Base-UI for accessible components
- **Code Highlighting**: Shiki for syntax highlighting
- **Linting**: Biomejs for code quality
- **Language**: TypeScript 5

---

## Project Architecture

### Directory Structure

```
src/
├── app/                          # Next.js app router
│   ├── page.tsx                 # Home page (code submission)
│   ├── components/              # Components showcase
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── components/
│   ├── ui/                      # Reusable UI components
│   ├── home/                    # Home page sections
│   └── navbar.tsx               # Navigation
├── lib/
│   ├── utils.ts                 # Utility functions (cn() helper)
│   └── design-tokens.ts         # Design system tokens
└── styles/                      # Global stylesheets
```

### Component Categories

#### Atomic Components (Simple, single-purpose)

- `button.tsx` - Primary action buttons (3 variants: primary, secondary, link)
- `toggle.tsx` - Switch/checkbox component
- `score-ring.tsx` - Circular score visualization
- `code-block.tsx` - Server-side code display with syntax highlighting

#### Composite Components (Multiple sub-elements with shared context)

All follow **single-file pattern** with internal context management:

1. **Card** - Analysis card with header, title, description
   - Context: `variant` (critical | warning | good | needs_serious_help)

2. **Badge** - Status indicator with dot and label
   - Context: `variant` (critical | warning | good | needs_serious_help)

3. **TableRow** - Leaderboard row with rank, score, code, language
   - Context: `scoreColor` (accent-red | accent-amber | accent-green)

4. **DiffLine** - Code diff line with type-specific prefix
   - Context: `type` (added | removed | context)

5. **CommentText** - Inline comment with prefix
   - Context: `size` (xs | sm | base)

#### Page Sections

- `HeroSection` - Code input textarea
- `ActionsBar` - Roast button and mode toggle
- `StatsBar` - Total roasted count and average score
- `LeaderboardPreview` - Top submissions preview

---

## Global Design System

### Colors (Tailwind Config)

- **accent-green**: `#10B981` - Primary action
- **accent-red**: `#DC2626` - Critical/errors
- **accent-amber**: `#F59E0B` - Warnings
- **text-primary**: `#FAFAFA` - Main text
- **text-secondary**: `#6B7280` - Secondary text
- **text-tertiary**: `#4B5563` - Tertiary text
- **bg-page**: `#0A0A0A` - Page background
- **bg-surface**: `#121212` - Surface/card background
- **border-primary**: `#2A2A2A` - Default borders

### Typography

- **Font**: JetBrains Mono (monospace everywhere)
- **Sizes**: xs (12px), sm (14px), base (16px), lg (18px), xl (20px), 2xl (24px)

### Spacing Scale

- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 40px

### Border Radius

- Default: `0px` (square, no rounding)
- Pill: `999px` (fully rounded)

---

## Code Patterns & Conventions

### 1. Composite Component Pattern (Single-File Architecture)

All composite components are single files with 4 sections:

```typescript
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// ============================================================================
// CONTEXT
// ============================================================================

type ContextValue = "option1" | "option2" | "option3";

interface ComponentContextType {
  value: ContextValue;
}

const ComponentContext = React.createContext<ComponentContextType | undefined>(undefined);

function useComponentContext(): ComponentContextType {
  const context = React.useContext(ComponentContext);
  if (!context) throw new Error("Must use within Component");
  return context;
}

// ============================================================================
// ROOT COMPONENT
// ============================================================================

interface ComponentProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: ContextValue;
}

const Component = React.forwardRef<HTMLDivElement, ComponentProps>(
  ({ className, value = "option1", children, ...props }, ref) => (
    <ComponentContext.Provider value={{ value }}>
      <div className={cn(["flex", className])} ref={ref} {...props}>
        {children}
      </div>
    </ComponentContext.Provider>
  )
);

Component.displayName = "Component";

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

const ComponentSub = React.forwardRef<HTMLDivElement, any>(
  ({ className, ...props }, ref) => {
    const { value } = useComponentContext();
    return <div className={cn(["font-mono", className])} ref={ref} {...props} />;
  }
);

ComponentSub.displayName = "ComponentSub";

// ============================================================================
// EXPORTS
// ============================================================================

export { Component, ComponentSub };
```

### 2. Tailwind CSS Array Directives

Always use arrays, never string concatenation:

```typescript
// ✅ CORRECT
className={cn(["flex", "gap-2", "px-4", "py-2"])}

// ❌ WRONG
className={cn("flex gap-2 px-4 py-2")}
className={`flex gap-2 ${customClass}`}
```

### 3. Canonical Tailwind Classes

Use shortest form:

- `shrink-0` not `flex-shrink-0`
- `grow-0` not `flex-grow-0`
- `basis-0` not `flex-basis-0`

### 4. Color Mapping (Never Template Literals)

```typescript
// ✅ CORRECT - Use object mapping
const colorClass = {
  "accent-red": "text-accent-red",
  "accent-amber": "text-accent-amber",
  "accent-green": "text-accent-green",
}[variant];

// ❌ WRONG - Template literals don't work with Tailwind
className={`text-${variant}`}
```

### 5. Component Structure

All components must:

- Use `"use client"` directive
- Implement `React.forwardRef`
- Extend native HTML attributes (`React.HTMLAttributes<HTML*>`)
- Have `displayName` for debugging
- Export as named exports only
- Use `cn()` for all className attributes

---

## Development Guidelines

### Adding a New Atomic Component

1. Create file: `src/components/ui/component-name.tsx`
2. Use CVA with array directives for variants
3. Implement `forwardRef` for ref handling
4. Add `displayName` for debugging
5. Export as named export only
6. Update `src/app/components/page.tsx` showcase

### Adding a New Composite Component

1. Create single file: `src/components/ui/component-name.tsx`
2. Follow the 4-section pattern (CONTEXT → ROOT → SUB-COMPONENTS → EXPORTS)
3. Use Context to propagate variant/type to sub-components
4. All sub-components in same file
5. Import all sub-components from single file

### Styling Guidelines

- Extract colors from Tailwind config tokens
- Keep border-radius square (0px) by default
- Use monospace font everywhere
- Support dark mode with `dark:` prefix
- Test all variant combinations

---

## Build & Deployment

```bash
# Development
npm run dev          # Start dev server on :3000

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Lint with Biomejs
npm run format       # Format code
npm run check        # Lint + format
```

### Build Output

- Next.js with Turbopack compiler
- Static generation for pages
- Optimized for production

---

## Key Decisions

1. **Single-File Composite Components**: All related code in one place for easier maintenance and to fix behavior issues
2. **Array Directives for Tailwind**: Better readability and diff clarity compared to string concatenation
3. **Context Pattern**: Enables flexible composition while propagating shared state through portals
4. **No Default Exports**: Consistent with ESM best practices
5. **Monospace Typography**: Appropriate for a code analysis tool

---

## Resources

- [Next.js 16 Documentation](https://nextjs.org/docs)
- [Tailwind CSS 4](https://tailwindcss.com)
- [React 19](https://react.dev)
- [Base-UI Components](https://base-ui.com)
- [CVA - Class Variance Authority](https://cva.style)

---

## Event Attribution

**Built during NLW Operator 2026** - Rocketseat's flagship event for learning full-stack web development. Learn more at [rocketseat.com.br](https://rocketseat.com.br)
