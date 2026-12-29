# GitHub Copilot Instructions

## Project Context

- This repository hosts a personal portfolio built with Astro.
- The portfolio presents Lefteris Evangelinos, a Software Consultant & Engineer focused on agentic development, and a published fantasy author.
- Positioning: judgment, not generation. Enterprise delivery is the foundation, agentic development the current focus; architecture and business decisions stay human.
- Featured projects, in emphasis order:
  - **OmniSSH** - Privacy-first desktop SSH workspace (Tauri v2, Rust, React). An actively developed fork of anySCP: say "develop and ship".
  - **Leaf & Feather** - Editorial platform for the Greek editorial community, five apps in one TypeScript monorepo.
  - **Aura Budget** - Shared household budget app. Independent product, never presented as part of Leaf & Feather.
  - **MgTeam** - Team and project workspace.
  - **Trash Bash** - Four-player real-time arena game with an authoritative server.
  - **Token Optimizer** - MCP tooling, framed as an experiment. Low emphasis.
  - **Ouride** - Earlier carpooling product. Short, legacy entry.
- Content rules: never name clients or projects Lefteris does not own; keep release-pipeline and token-count details out of public copy; lead with outcomes and lessons.
- The timeline page chronicles professional milestones, literary publications, and educational background from early years in Volos, Greece through present day.

## Coding Style Expectations

- Prefer concise, well-structured sections when generating page content.
- Use clear headings, short paragraphs, and bullet lists to summarise features or architecture.
- Default to ASCII characters and avoid emoji unless already present in the surrounding file.

## Technical Emphasis

- When suggesting code, lean on modern backend best practices including NestJS modular architecture, TypeScript strict mode, dependency injection patterns, and comprehensive error handling.
- For NestJS projects, emphasize decorator-based routing, guard patterns for authentication, middleware layers for cross-cutting concerns, structured logging with Pino, Prometheus metrics, and Swagger/OpenAPI documentation.
- For Express 4 projects, respect conventions around Sequelize for MySQL access, JWT authentication, Socket.IO messaging, and supporting services such as Firebase Cloud Messaging, Redis, and node-schedule.
- Respect the layered architecture: routers → controllers → services → data access helpers → utilities.
- Call out multi-language support (English/Greek), notification flows, and scheduled maintenance jobs when relevant.
- For Vue 3 projects, emphasize TypeScript best practices, Pinia state management, Vite tooling, and modern Sass module patterns.
- For the Python scripts collection, keep descriptions practical and reference automation, data cleanup, and CLI ergonomics.

## Documentation Tone

- Keep explanations high-level enough for a portfolio audience while still sounding authoritative.
- Highlight outcomes and impact instead of exhaustive implementation detail.
