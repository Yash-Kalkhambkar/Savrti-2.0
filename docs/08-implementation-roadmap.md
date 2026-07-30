# Implementation Roadmap

Ordered phases to turn Savrti into a complete, production-ready app.

---

## Phase 1 — Make It Actually Usable (Critical)

**Goal:** Real users can sign up, log in, and use the app. Data persists.

### Backend tasks

- [ ] `SecurityConfig`: replace `anyRequest().permitAll()` with authenticated routes; add `jwtAuthFilter` before `UsernamePasswordAuthenticationFilter`
- [ ] Remove `@RequestParam Long userId` + `defaultValue = "1"` from all controllers
- [ ] Replace `securityUtils.getUserById(userId)` with `securityUtils.getCurrentUser()` in `PlantService` and `RequestService`
- [ ] Add null check to `SecurityUtils.getCurrentUser()` to prevent NPE
- [ ] Fix `UserController` to accept `RegisterRequest` / `UserUpdateDTO` instead of raw `User` entity
- [ ] Add `@NotNull` to `RequestCreateDTO.plantId`
- [ ] Change `application.yml` to use H2 file-based db and `ddl-auto: update`
- [ ] Remove default JWT secret fallback value

### Frontend tasks

- [ ] Create `LoginPage.tsx` with email/password form → `POST /api/auth/login`
- [ ] Create `RegisterPage.tsx` with name/email/password form → `POST /api/auth/register`
- [ ] Add `/login` and `/register` routes in `App.tsx`
- [ ] On auth success: store `token` and `user` in `localStorage`
- [ ] Update `AuthContext` to read real user from `localStorage`; expose `login()` and `logout()` methods
- [ ] Update `apiFetch` in `lib/api.ts`: add `Authorization: Bearer <token>` header; remove `?userId=` param injection; remove `MOCK_USER_ID`
- [ ] Add protected route wrapper — redirect to `/login` if not authenticated
- [ ] Show Login/Register in nav when not authenticated; show Logout when authenticated

**Estimated effort:** 3–4 days

---

## Phase 2 — Core UX (High Impact)

**Goal:** The app is usable and discoverable with real content.

### Backend tasks

- [ ] Add `imageUrl: String` field to `Plant` entity, `PlantRequestDTO`, `PlantResponseDTO`
- [ ] Add `GET /api/requests?ownerId={userId}` endpoint (eliminates N+1 on Requests page)
- [ ] Add search/filter query to `PlantRepository` and corresponding `PlantController` params

### Frontend tasks

- [ ] Plant cards and detail page display `imageUrl` (with leaf icon fallback)
- [ ] `AddPlant.tsx`: add image URL input field
- [ ] Create `EditPlant.tsx` → route `/my-listings/:id/edit`, wired to `PUT /api/plants/:id`
- [ ] Render Edit button in `MyListings.tsx` cards (icon already imported)
- [ ] `PlantDetail.tsx` owner view: replace "coming soon" with Edit button
- [ ] Add search input and condition filter to `Browse.tsx`
- [ ] Add pagination controls to `Browse.tsx` (read `data.totalPages`, render Prev/Next)
- [ ] Fix `Requests.tsx` to use `GET /api/requests?ownerId=` instead of per-plant loop
- [ ] Add Cancel button for PENDING sent requests in `Requests.tsx`

**Estimated effort:** 3–5 days

---

## Phase 3 — Quality of Life (Medium)

**Goal:** The app feels complete and polished.

### Backend tasks

- [ ] Add `message: String` field to `Request` entity and `RequestCreateDTO`
- [ ] Add a `UserResponseDTO`-based profile endpoint or ensure `GET /api/users/:id` is accessible to authenticated users for public profiles

### Frontend tasks

- [ ] Add message textarea to request form in `PlantDetail.tsx`
- [ ] Show requester message in received request cards in `Requests.tsx`
- [ ] Add notification badge on Requests nav link (count of pending received requests)
- [ ] Replace all `alert()` calls with inline error/success banners
- [ ] Create `/profile` page — view/edit own name, email, password
- [ ] Show toast / success message after approve, reject, cancel actions

**Estimated effort:** 2–3 days

---

## Phase 4 — Production Hardening

**Goal:** The app is safe to run in production.

### Tasks

- [ ] Lock CORS to specific origin (remove `@CrossOrigin("*")` from all controllers)
- [ ] Enforce role-based access: admin-only on `GET /api/users`, `DELETE /api/users/:id`
- [ ] Add Flyway database migration tool; write initial migration script
- [ ] Add structured logging to services (SLF4J)
- [ ] Address EAGER fetch N+1 patterns with `@EntityGraph` on list queries
- [ ] Set `ddl-auto: validate` in production (rely on Flyway for schema)
- [ ] Fix frontend `UserType` type to match backend enum values (`ADMIN | MEMBER`)
- [ ] Load test pagination endpoints

**Estimated effort:** 2–3 days

---

## Summary Timeline

| Phase | Focus | Effort |
|---|---|---|
| 1 | Authentication + persistent DB | 3–4 days |
| 2 | Images, edit, search, pagination | 3–5 days |
| 3 | Polish + UX feedback | 2–3 days |
| 4 | Production hardening | 2–3 days |
| **Total** | | **~10–15 days** |
