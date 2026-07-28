# Savrti 2.0 — Project Overview

## What the App Is

Savrti is a **community plant exchange platform** where users list plants they want to trade or give away, and other users submit exchange requests. The concept is a local/community botanical swap marketplace.

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 3.3, Java 17 |
| Security | Spring Security + JWT (jjwt 0.12.6) |
| Database | H2 (dev) / PostgreSQL (prod) |
| API Docs | Swagger UI / SpringDoc OpenAPI |
| Frontend | React 19, TypeScript, Vite 6 |
| Routing | React Router 7 |
| Styling | Tailwind CSS v4, Framer Motion |
| Icons | Lucide React |

## Data Model

```
User (1) ──── (*) Plant        [owner]
User (1) ──── (*) Request      [requester]
Plant (1) ─── (*) Request
```

### User
- `id`, `name`, `email` (unique), `password` (BCrypt), `userType` (ADMIN | MEMBER)
- `createdAt`, `updatedAt`

### Plant
- `id`, `title`, `plantType`, `description`
- `condition` → GOOD | FAIR | POOR
- `availabilityStatus` → AVAILABLE | UNAVAILABLE
- `user` (owner FK)

### Request
- `id`, `plant` FK, `requester` FK
- `requestStatus` → PENDING | APPROVED | REJECTED
- `createdAt`, `updatedAt`

## Current Working Features

- Plant CRUD with pagination (Spring `Page<T>`)
- Request lifecycle: create → approve/reject → auto-reject competing requests on approval
- BCrypt password hashing and JWT token generation/validation
- Ownership enforcement on plant edits and request status changes
- Global exception handler mapping to correct HTTP status codes (400/401/403/404/409/422)
- Swagger UI at `/swagger-ui.html`
- Production deployment config for PostgreSQL on Render
