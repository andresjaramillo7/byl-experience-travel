# AGENTS.md

Guidelines for AI agents operating in the landing page project:

B&L Hunter Douglas CDMX

---

## Project Overview

High-end commercial landing page (CDMX only).

Single-location business.
No multi-site routing.
No geolocation-based switching.

Priorities:
- Performance-first architecture
- Strong local SEO (Ciudad de México)
- Premium minimal UI
- Clean and scalable structure

---

## Commands

bun dev
bun run lint
bun run build
bun run start
bun run validate-seo

# When tests are added:
bun test

All builds must pass lint + validate-seo before merge.

---

## Core Architecture Rules

- Server Components by default.
- Use `"use client"` only when strictly required:
  - Forms
  - Event handlers
  - Browser-only APIs
- Never move SEO-critical logic into Client Components.
- No Vercel-only or Edge-only APIs.
- Must run in Node server mode.

Reason:
SEO and performance depend on minimal client-side JS.

---

## Project Structure

src/
- app/
- components/ui/
- components/layout/
- components/sections/
- components/forms/
- config/
- lib/seo/
- lib/storage/
- lib/validations/

Main page:
src/app/page.tsx

---

## Business Configuration

All business data must live in:

src/config/site.ts

Never hardcode:
- Business name
- Address
- Phone
- Email
- Service areas
- SEO keywords

---

## Code Standards

- TypeScript strict mode
- No `any`
- Use double quotes
- Explicit return types for exported functions
- Use `z.infer<typeof schema>` for Zod-derived types

### Import Order

1. Node built-ins
2. External packages
3. Internal aliases (`@/`)
4. Relative imports

---

## UI Philosophy (Premium Minimal)

Clean, editorial restraint:

- One H1 per page
- Clear vertical spacing
- Short, high-impact copy
- No heavy animation libraries
- No background videos
- Subtle CSS transitions only
- Max two CTAs per section

### Tailwind Usage

- Prefer consistent spacing scale
- Avoid arbitrary values unless necessary
- Keep class lists readable
- Do not use inline styles unless required

---

## SEO Rules (Critical)

- Single H1
- Semantic HTML
- Server-rendered metadata only
- JSON-LD generated via lib/seo
- No client-side SEO injection
- Locale: es_MX
- Include LocalBusiness schema (CDMX focus)

Always run:
bun run validate-seo

---

## API & Forms

Client:
- react-hook-form + zod
- Honeypot anti-spam

Server:
- Always re-validate request body
- Return structured JSON responses
- Never expose raw error messages
- Persist only through lib/storage
- No direct third-party calls from components

---

## Performance Rules

- Minimize `"use client"`
- Avoid unnecessary dependencies
- Avoid large animation frameworks
- Optimize images
- Prevent layout shift

Landing must feel instant.

---

## Before Commit

1. bun run lint
2. bun run build
3. bun run validate-seo
4. No hardcoded business data
5. Metadata renders server-side
6. LocalBusiness JSON-LD is valid

---

If unsure, clarify before implementing.
Always check config before assuming business data.