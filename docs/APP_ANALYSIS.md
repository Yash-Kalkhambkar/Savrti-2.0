# Savrti Plant Exchange — App Analysis & Fix Plan

## What the App Is

A community plant exchange platform. Users list plants they're willing to trade, others browse and send trade requests, and the owner approves or rejects them. When approved, the plant is automatically marked unavailable and all competing requests are rejected.

---

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, react-router-dom v7, lucide-react, framer-motion |
| Backend | Spring Boot 3.3, Java 21, Spring Data JPA, Spring Security + JWT |
| Database | PostgreSQL (via Supabase, configured in `.env`) |
| Auth | JWT (built, but currently bypassed — all endpoints are public) |

---

## Current State

### What Works
- Browse page loads all AVAILABLE plants from the API
- Plant detail page shows full info and sends trade requests
- Add Plant form creates a new listing
- My Listings shows your plants with delete
- Requests page shows received/sent requests with approve/reject on received PENDING ones
- Backend enforces all business rules (ownership checks, duplicate request prevention, auto-reject on approval, availability flip)
- Mobile bottom nav, sticky header, footer

### What Doesn't Work / Is Missing

#### Critical (breaks core userflow)
1. **Auth is fully mocked** — hardcoded userId=1 everywhere. Any real user is always "Guest User". Register/login endpoints exist on the backend but are completely unused on the frontend.
2. **Edit Plant has no UI** — backend `PUT /api/plants/{id}` exists and enforces ownership, but the frontend just says "coming soon."
3. **Cancel Request has no UI** — backend `DELETE /api/requests/{id}` exists (requester only), but the Sent tab is read-only.
4. **Availability status cannot be toggled** — if you approve a trade but later want to re-list the plant, there's no way to set it back to AVAILABLE.

#### UX Issues
5. **No feedback on duplicate requests** — if you already have a PENDING request for a plant and try again, the backend throws a `BusinessRuleException` but the frontend just shows a generic error.
6. **My Listings doesn't separate AVAILABLE vs UNAVAILABLE** — the status badge is there but no filter exists.
7. **Requests page fetches incoming requests by looping over each plant** — if you have many plants, this fires N+1 API calls. Fine for local use, but worth noting.
8. **No pagination UI** — the API returns paginated responses (`content`, `totalPages`, etc.) but the frontend ignores pagination metadata and only shows page 1 (10 items).
9. **Browse page has no search or filter** — you can't filter by plant type, condition, or name.
10. **Request card in Requests page** shows requester name for received and plant owner for sent, but doesn't show the plant name prominently enough.

#### Minor / Inconsistencies
11. **UserType mismatch** — frontend `types.ts` uses `INDIVIDUAL`, backend `AuthService` registers users as `MEMBER`. The `UserType` enum has both values (`INDIVIDUAL`, `MEMBER`) so it's valid, just inconsistent.
12. **No image support** — Plant entity has no image field. All plant cards use a placeholder leaf icon.
13. **No empty state on Browse when backend is down** — shows "Loading plants..." indefinitely if the backend isn't reachable.
14. **`/design-tokens` route exists** in App.tsx pointing to a `DesignTokenTest` page — leftover debug page, should be removed before any real use.

---

## Business Logic (Backend) — Full Rules

### Plants
- `GET /api/plants` — all plants (paginated, sorted by createdAt DESC)
- `GET /api/plants?status=AVAILABLE` — only available plants
- `GET /api/plants?userId={id}` — plants owned by a specific user
- `POST /api/plants?userId={id}` — create plant, requires userId
- `PUT /api/plants/{id}?userId={id}` — update plant, **owner only**
- `DELETE /api/plants/{id}?userId={id}` — delete plant, **owner only**, cascades to all requests

### Requests
- `POST /api/requests?userId={id}` — create request. Rules:
  - Plant must be `AVAILABLE`
  - Cannot request your own plant
  - Cannot have more than one `PENDING` request for the same plant
- `PATCH /api/requests/{id}/status?userId={id}` — approve or reject. Rules:
  - **Plant owner only**
  - Request must be `PENDING`
  - If `APPROVED`: plant → `UNAVAILABLE`, all other `PENDING` requests for same plant → `REJECTED` (atomic transaction)
- `DELETE /api/requests/{id}?userId={id}` — cancel request, **requester only**

### Auth (built but bypassed)
- `POST /api/auth/register` — registers user, returns JWT token + user info
- `POST /api/auth/login` — authenticates, returns JWT token + user info
- JWT filter exists (`JwtAuthFilter`) but the `SecurityConfig` currently sets `.anyRequest().permitAll()` so the filter is never enforced

---

## Fix Plan (Priority Order)

### P0 — Must fix for the app to be usable as a real product

| # | What | Where | Notes |
|---|---|---|---|
| 1 | Real authentication | Frontend + Backend | Add Login/Register pages, store JWT in localStorage, pass `Authorization: Bearer` header. Update `SecurityConfig` to protect mutating endpoints. Replace mock userId with token-derived userId. |
| 2 | Edit Plant UI | Frontend (`MyListings.tsx` or new `EditPlant.tsx`) | Form pre-populated with current values, calls `PUT /api/plants/{id}`. |
| 3 | Cancel Request | Frontend (`Requests.tsx` Sent tab) | Add a "Cancel" button on PENDING sent requests, calls `DELETE /api/requests/{id}`. |
| 4 | Re-list plant (toggle availability) | Frontend (`MyListings.tsx`) + possibly Backend | After a trade is approved, owner should be able to set plant back to AVAILABLE. Could be a toggle button calling `PUT /api/plants/{id}` with updated status. |

### P1 — Improves usability significantly

| # | What | Where |
|---|---|---|
| 5 | Better error messages | `PlantDetail.tsx` — catch 409/business rule errors and show specific messages like "You already requested this plant" |
| 6 | Search/filter on Browse | `Browse.tsx` — add text search and condition/type filter |
| 7 | Pagination UI | `Browse.tsx` — add next/prev controls using the `totalPages` from API response |
| 8 | Fix N+1 on Requests page | `Requests.tsx` — ideally add a backend endpoint `GET /api/requests?ownerId={id}` to return all incoming requests for a user's plants in one query |

### P2 — Nice to have

| # | What |
|---|---|
| 9 | Remove `/design-tokens` route from App.tsx |
| 10 | Add timeout/error state to Browse when backend is unreachable |
| 11 | Plant images (would require backend entity change + file upload) |
| 12 | Normalize UserType to `MEMBER` consistently |

---

## Data Flow Diagram

```
User
 │
 ├── Browse (/)
 │    └── GET /api/plants?status=AVAILABLE
 │
 ├── Plant Detail (/plant/:id)
 │    ├── GET /api/plants/{id}
 │    └── POST /api/requests  [if not owner, plant is AVAILABLE]
 │
 ├── Add Plant (/add-plant)
 │    └── POST /api/plants
 │
 ├── My Listings (/my-listings)
 │    ├── GET /api/plants?userId={me}
 │    ├── DELETE /api/plants/{id}
 │    └── [missing] PUT /api/plants/{id}
 │
 └── Requests (/requests)
      ├── GET /api/requests?requesterId={me}       ← Sent tab
      ├── GET /api/plants?userId={me}              ← to find my plant IDs
      ├── GET /api/requests?plantId={each plant}   ← Received tab (N+1)
      ├── PATCH /api/requests/{id}/status          ← Approve/Reject
      └── [missing] DELETE /api/requests/{id}      ← Cancel sent request
```

---

## File Map (Frontend)

```
src/
├── App.tsx                  — Router, all routes
├── types.ts                 — TypeScript interfaces (User, Plant, TradeRequest)
├── lib/
│   └── api.ts               — apiFetch wrapper, mock userId, base URL
├── components/
│   ├── AuthContext.tsx       — Auth state (currently mock, needs real JWT logic)
│   ├── Layout.tsx            — Header, nav, footer, mobile bottom nav
│   ├── TextInput.tsx         — Reusable input
│   ├── TextArea.tsx          — Reusable textarea
│   ├── Select.tsx            — Reusable select
│   └── PrimaryPillButton.tsx — Reusable button
└── pages/
    ├── Browse.tsx            — Plant listing grid
    ├── PlantDetail.tsx       — Single plant + request button
    ├── AddPlant.tsx          — Create plant form
    ├── MyListings.tsx        — Owner's plants with delete
    ├── Requests.tsx          — Received/sent requests with approve/reject
    └── DesignTokenTest.tsx   — Debug page (remove)
```

## File Map (Backend)

```
src/main/java/com/savrti/plantexchange/
├── config/
│   ├── SecurityConfig.java   — JWT filter chain (auth bypassed, all permitAll)
│   ├── JpaConfig.java        — Auditing config
│   └── OpenApiConfig.java    — Swagger
├── controller/
│   ├── AuthController.java   — /api/auth/register, /api/auth/login
│   ├── PlantController.java  — /api/plants CRUD
│   ├── RequestController.java— /api/requests CRUD
│   ├── UserController.java   — /api/users
│   └── HealthController.java — /api/health
├── service/
│   ├── AuthService.java      — Register/login + JWT generation
│   ├── PlantService.java     — Plant CRUD + ownership checks
│   └── RequestService.java   — Request lifecycle + business rules
├── entity/
│   ├── User.java             — id, name, email, password, userType
│   ├── Plant.java            — id, title, plantType, description, condition, availabilityStatus, user
│   ├── Request.java          — id, plant, requester, requestStatus
│   ├── Condition.java        — GOOD, FAIR, POOR
│   ├── AvailabilityStatus.java — AVAILABLE, UNAVAILABLE
│   ├── RequestStatus.java    — PENDING, APPROVED, REJECTED
│   └── UserType.java         — INDIVIDUAL, MEMBER
├── dto/                      — Request/response DTOs for all entities
├── repository/               — JPA repositories (Plant, Request, User)
├── security/                 — JwtUtils, JwtAuthFilter, UserDetailsServiceImpl, SecurityUtils
└── exception/                — GlobalExceptionHandler, custom exceptions
```

---

## Environment

**Backend** (`Savrti-backend/.env`)
- `SPRING_DATASOURCE_URL` — Supabase PostgreSQL connection string
- `JWT_SECRET` — secret for signing tokens
- Runs on port `8080`

**Frontend** (`savrti-frontend/.env.local`)
- `VITE_API_BASE_URL` — defaults to `http://localhost:8080/api`
- Runs on port `3000`
