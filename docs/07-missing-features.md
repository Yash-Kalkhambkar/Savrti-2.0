# Missing Features for a Complete v1

Features that are absent but reasonable to expect in a working, useful plant exchange app.

---

## Feature List

| # | Feature | Priority | Backend Status | Frontend Status |
|---|---|---|---|---|
| 1 | Login / Register pages | Critical | ✅ Done | ❌ Missing |
| 2 | JWT sent in API requests | Critical | ✅ Done | ❌ Missing |
| 3 | Auth enforced in SecurityConfig | Critical | ⚠️ Built, disabled | — |
| 4 | Plant images | High | ❌ Missing | ❌ Missing |
| 5 | Edit plant listing | High | ✅ Done | ❌ Missing UI |
| 6 | Search & filter on Browse | High | ❌ Missing | ❌ Missing |
| 7 | Pagination UI on Browse | High | ✅ Done | ❌ Missing UI |
| 8 | Cancel sent request button | Medium | ✅ Done | ❌ Missing UI |
| 9 | Request message field | Medium | ❌ Missing | ⚠️ Type defined |
| 10 | User profile page | Medium | Partial (GET /api/users/:id) | ❌ Missing |
| 11 | Notification badge in nav | Medium | ❌ Missing | ❌ Missing |
| 12 | `GET /api/requests?ownerId=` | Medium | ❌ Missing | — |
| 13 | Inline error/success feedback | Medium | — | ⚠️ Uses alert() |
| 14 | Admin panel / moderation | Low | ⚠️ Roles defined | ❌ Missing |
| 15 | Email notifications | Low | ❌ Missing | ❌ Missing |
| 16 | Location / proximity | Low | ❌ Missing | ❌ Missing |
| 17 | Database migration (Flyway) | Medium | ❌ Missing | — |
| 18 | Offered plant on request | Low | ❌ Missing | ❌ Missing |

---

## Detailed Notes

### 1–3: Authentication
See `02-critical-issues.md` and `05-security-issues.md`. This is the top priority.

### 4: Plant Images
The biggest UX gap. Seeing the plant is fundamental to deciding whether to request it.
- Start with an `imageUrl` string field (user pastes a URL).
- Later upgrade to file upload via `MultipartFile` → Cloudinary or S3.

### 5: Edit Plant
The backend (`PUT /api/plants/:id`) works and is tested. Frontend just needs a form page. The Edit icon is even already imported in `MyListings.tsx` — just never rendered.

### 6–7: Search, Filter & Pagination
The Browse page is the core discovery surface. Without search and pagination it degrades rapidly as listings grow.

### 8: Cancel Sent Request
`DELETE /api/requests/:id` works. One button needed in the frontend.

### 9: Request Message
The frontend `TradeRequest` type already anticipates `message?: string`. Adding the field to the backend is a small migration.

### 11: Notification Badge
A dot or count badge on the "Requests" nav link showing pending received requests. Low implementation cost, high engagement value.

### 14: Admin Panel
`UserType.ADMIN` is defined, `ROLE_ADMIN` is granted by `UserDetailsServiceImpl`, but no endpoints enforce it and there is no admin UI. Minimum viable admin: list all users, delete a listing, ban a user.

### 16: Location / Proximity
The core value proposition of a *local* plant exchange is that you can actually meet someone nearby. Without location data, "local" is meaningless. Future consideration: add `city` / `postcode` to the `User` entity and filter Browse by proximity.
