# Savrti 2.0 — App Assessment & Improvement Roadmap

> A comprehensive review of the current business logic, user flows, and the gaps that need to be addressed to make Savrti a complete, production-ready plant exchange platform.

---

## 1. What the App Is (Current State)

Savrti is a **community plant exchange platform** where users list plants they want to trade or give away, and other users submit exchange requests. The concept is solid — a local/community botanical swap marketplace.

**Tech Stack**
- Backend: Spring Boot 3.3, Java 17, Spring Security + JWT, PostgreSQL (prod) / H2 (dev), Swagger UI
- Frontend: React 19, TypeScript, Vite 6, React Router 7, Tailwind CSS v4, Framer Motion

**What currently works** (backend logic is the strongest part):
- Plant CRUD with pagination
- Request lifecycle: create → approve/reject → auto-reject competing requests
- BCrypt password hashing, JWT token generation
- Ownership enforcement on plant edits and request actions
- Global exception handling with correct HTTP status codes

---

## 2. Critical Issues (Blockers)

These issues make the app non-functional for real users right now.

---

### 2.1 Authentication Is Completely Bypassed

**Problem:** The entire auth system is built but disabled.

- `SecurityConfig` uses `anyRequest().permitAll()` — every endpoint is open to anyone without a token.
- The frontend hardcodes a single mock user: `id: 1`, name `"Guest User"`.
- All write operations append `?userId=1` as a query param instead of reading from the JWT principal.
- There is no login page, no register page, no token storage, no token being sent in `Authorization` headers.
- `JwtAuthFilter` is wired to the filter chain but `SecurityConfig` never enforces authentication, so it has no effect.

**Impact:** Multiple users cannot coexist. Anyone can act as any user by manipulating `?userId=`. All listings and requests belong to the same ghost user. The app cannot actually be used by real people.

**What needs to be done:**
1. Add `/login` and `/register` pages to the frontend with proper forms.
2. Store the JWT from the auth response (localStorage or `httpOnly` cookie).
3. Add the `Authorization: Bearer <token>` header to all API calls.
4. In `SecurityConfig`, replace `anyRequest().permitAll()` with proper rules — public routes for `GET /api/plants`, `/api/auth/**`, Swagger; authenticated routes for everything else.
5. In service layer, replace `getUserById(userId)` (from query param) with `securityUtils.getCurrentUser()` (from JWT principal) for all write operations.
6. Remove the `?userId=` query param and its `defaultValue = "1"` defaults from all controllers.

---

### 2.2 In-Memory H2 Database (Data Doesn't Persist)

**Problem:** The default config uses `jdbc:h2:mem:plantdb` with `ddl-auto: create-drop`. Every time the server restarts, all data is wiped.

**Impact:** The app looks like it works, but any plant you add or request you send disappears on restart.

**What needs to be done:**
- Switch the development config to a persistent database (PostgreSQL locally, or at minimum H2 file-based: `jdbc:h2:file:./plantdb`).
- The production `application-prod.yml` already correctly uses PostgreSQL — that's good, just needs to be connected.

---

### 2.3 No Image Support

**Problem:** Plants have no images. The detail page shows a giant leaf icon labeled "Specimen visual representation."

**Impact:** A plant exchange platform where you can't see what a plant looks like is fundamentally incomplete. This is probably the single biggest UX gap.

**What needs to be done:**
- Add an `imageUrl` field to the `Plant` entity (simplest approach: accept a URL string).
- Or add image upload to the backend (Spring `MultipartFile` → store on S3 / Cloudinary / local disk).
- Display the image in plant cards and the detail page.
- Show a thumbnail in request cards.

---

### 2.4 No Edit Functionality for Listings

**Problem:** `PlantDetail.tsx` shows "Edit capabilities coming soon" for plant owners. `MyListings.tsx` has an `Edit` icon imported (`import { Leaf, Plus, Edit, Trash2 }`) but it's never rendered in the JSX.

**Impact:** Users can create and delete listings but cannot correct mistakes or update availability status manually.

**What needs to be done:**
- Add an Edit Plant page (`/my-listings/:id/edit`) or an inline edit form.
- Wire up `PUT /api/plants/:id` (the backend endpoint already exists and works).
- Add the Edit button in the `MyListings` card (the icon is already imported).
- Allow owners to manually toggle `availabilityStatus` back to `AVAILABLE` if an approved trade falls through.

---

## 3. Business Logic Gaps

---

### 3.1 Exchange Is One-Sided (No Actual Trade Mechanic)

**Problem:** The current model is essentially a **giveaway**, not an exchange. A requester asks for a plant, the owner approves or rejects — but there is no mechanism for the requester to offer something in return.

**What's missing:**
- A "what am I offering?" field on the request (free text, or a link to one of the requester's own plants).
- The ability to browse a requester's own listings before deciding to approve.
- A `message` field on requests (the frontend `TradeRequest` type already has `message?: string`, but it's never used anywhere — backend `Request` entity and `RequestCreateDTO` don't have it).

**Suggested improvement:**
- Add `message` and optionally `offeredPlantId` (nullable FK to Plant) to `RequestCreateDTO` and the `Request` entity.
- Show the message and offered plant in the received-requests view so the owner has context.

---

### 3.2 No Way to Re-Open a Plant After an Approved Trade

**Problem:** When a request is approved, the plant is automatically set to `UNAVAILABLE` and all competing requests are rejected. But if the real-world trade falls through (no-show, changed mind), there's no way to revert the plant to `AVAILABLE`.

**What needs to be done:**
- Allow the plant owner to manually set `availabilityStatus` back to `AVAILABLE` (covered by the edit functionality fix above).
- Or add a "Cancel Trade" / "Mark as Available Again" action on the approved request.

---

### 3.3 No Request Message / Context

**Problem:** A request is just `{ plantId }`. The owner approving/rejecting has zero context about who wants the plant or why.

**What needs to be done:**
- Add a `message` field to `RequestCreateDTO` (the frontend type already anticipates this).
- Show the requester's message in the received-requests view.

---

### 3.4 UserType (ADMIN / MEMBER) Is Defined but Never Enforced

**Problem:** The `User` entity has a `UserType` enum (`ADMIN | MEMBER`), and `UserDetailsServiceImpl` grants `ROLE_ADMIN` or `ROLE_MEMBER` authorities — but `SecurityConfig` never uses those roles to protect any endpoint.

**What's missing:**
- Admin-only routes (e.g., `GET /api/users` lists all users — this should be admin-only).
- A way for admins to remove problematic listings or users.
- The frontend `UserType` type uses `'INDIVIDUAL'` (not matching the backend enum values of `ADMIN`/`MEMBER`) — this is a type mismatch.

---

### 3.5 Plant Owner Cannot See Requests for Their Own Plants from the Detail Page

**Problem:** On `PlantDetail.tsx`, if you are the owner, you see "Edit capabilities coming soon." There's no way to see pending requests for that specific plant from the detail view. You have to navigate to `/requests` and find it there.

**Suggested improvement:**
- Show a request count badge on the plant detail page for owners.
- Or show a list of pending requests directly on the plant detail page.

---

## 4. User Flow Gaps

---

### 4.1 No User Profile Page

There is no `/profile` page. Users cannot:
- View or edit their name / email / password.
- See a summary of their activity (plants listed, requests sent/received).
- View another user's public profile or their other listings.

---

### 4.2 No Search or Filter on Browse Page

**Problem:** `Browse.tsx` only fetches `GET /api/plants?status=AVAILABLE` with no search or filter capability. As listings grow, this becomes unusable.

**What's missing:**
- Text search by plant name or type.
- Filter by `condition` (GOOD / FAIR / POOR).
- Filter by plant type / category.
- Sort options (newest, alphabetical).
- Pagination controls (the backend returns a `Page<>` object with `totalPages` and `totalElements`, but the frontend ignores pagination metadata and just shows whatever comes back on the first page).

---

### 4.3 No Pagination UI

**Problem:** The backend correctly returns paginated responses for plants (`Page<PlantResponseDTO>` with `content`, `totalPages`, `totalElements`, `number`). The frontend extracts `data.content` but never renders "Next page" / "Previous page" controls.

**Impact:** Once there are more than 10 listings, users have no way to see them.

---

### 4.4 No Notification System

**Problem:** There is no way for a user to know that:
- Someone requested their plant.
- Their request was approved or rejected.

Users have to manually check the `/requests` page. For a community exchange app, this kills engagement.

**Suggested improvement (progressive):**
- Short-term: Show a badge/count of pending received requests in the nav header.
- Medium-term: In-app notification feed.
- Long-term: Email notifications (the backend has user emails but no email sending infrastructure).

---

### 4.5 Received Requests Load Is Inefficient

**Problem:** In `Requests.tsx`, to load "received" requests the frontend:
1. Fetches all plants for the current user.
2. Then fires a separate API call per plant to get its requests.

For a user with many listings this is a waterfall of N+1 HTTP requests. It's slow and unscalable.

**Fix on backend:** Add a `GET /api/requests?ownerId={userId}` endpoint that returns all requests across all plants owned by a user, in a single query. The `RequestRepository` can add:
```java
@Query("SELECT r FROM Request r WHERE r.plant.user.id = :ownerId")
List<Request> findByPlantOwnerId(@Param("ownerId") Long ownerId);
```

---

### 4.6 No Confirmation or Feedback After Approval/Rejection

**Problem:** When an owner approves or rejects a request in `Requests.tsx`, the button calls `handleStatusChange` and mutates local state silently. There's no:
- Success toast or confirmation message.
- Error message displayed inline (it uses `alert()` which is janky).
- Visual indication that other pending requests were auto-rejected.

---

### 4.7 No Way to Cancel a Sent Request

**Problem:** The backend `deleteRequest` endpoint exists (`DELETE /api/requests/:id`). The frontend `Requests.tsx` shows sent requests but has no "Cancel" button on them. Users who sent a request they no longer want are stuck.

---

## 5. Security Issues

---

### 5.1 `@CrossOrigin("*")` on All Controllers

**Problem:** Every controller has `@CrossOrigin("*")` which allows requests from any origin. This is fine for local dev but must be locked down to your actual frontend domain before going to production.

**Fix:** Remove the annotation from individual controllers and configure a single CORS policy in `SecurityConfig` or a `WebMvcConfigurer` that specifies the allowed origin(s).

---

### 5.2 All Endpoints Are Publicly Open

Already covered in 2.1, but worth re-emphasizing from a security angle: with `anyRequest().permitAll()` and no JWT enforcement:
- Anyone can list all users (`GET /api/users` returns every user's name and email).
- Anyone can delete any plant by guessing IDs.
- Anyone can approve or reject any request by knowing the request ID.
- The ownership checks in services only work if the caller provides the correct `?userId=` — but nothing stops them from providing any ID.

---

### 5.3 `UserController` Accepts Raw `User` Entity

**Problem:** `UserController.createUser` takes `@RequestBody User user` directly — a raw JPA entity, not a DTO. This means:
- The caller can set `userType: "ADMIN"` on themselves when creating an account via this endpoint (privilege escalation).
- Password is expected as plaintext in the request body — but `UserService.createUser` hashes it, so it works, but it's architecturally wrong to expose the entity directly.

**Fix:** Create a `UserCreateDTO` or reuse `RegisterRequest` for this endpoint.

---

### 5.4 JWT Secret Has a Weak Default

**Problem:** `app.jwt.secret` defaults to `savrti-plant-exchange-super-secret-key-2024` if `JWT_SECRET` env var isn't set. This default will inevitably end up in production.

**Fix:** Remove the default value and require the env var — the app should fail to start without it.

---

## 6. Technical Debt / Code Quality

---

### 6.1 `SecurityUtils.getCurrentUser()` Is Unused in Production Paths

`SecurityUtils` has a `getCurrentUser()` method that reads from the `SecurityContextHolder` — the correct way to get the authenticated user. But all service methods use `getUserById(userId)` where `userId` comes from the query param. `getCurrentUser()` is effectively dead code until auth is properly wired.

---

### 6.2 `application.yml` Has `ddl-auto: create-drop`

`create-drop` is dangerous outside a local throwaway environment — it drops and recreates all tables on every restart. Should be `validate` or `update` for any persistent environment.

---

### 6.3 Missing Input Validation on `RequestCreateDTO`

`RequestCreateDTO` only has `plantId`. There's no `@NotNull` on it, so a request with no `plantId` would hit the service and throw a NullPointerException rather than a clean 400 validation error.

---

### 6.4 N+1 Fetching on Plant and Request Entities

Both `Plant` and `Request` use `FetchType.EAGER` on their `ManyToOne` relations (User, Plant). When returning lists, this triggers additional SELECT queries per row. Consider using `@EntityGraph` or JPQL joins for list endpoints.

---

### 6.5 `PlantRepository` Has Duplicate Method Signatures

`PlantRepository` defines both `findByAvailabilityStatus(status, Pageable)` and `findByAvailabilityStatus(status)` (without Pageable). The non-pageable version is referenced in a comment in the context but not actually used — it should be removed to avoid confusion.

---

### 6.6 Frontend Type Mismatch: `UserType`

The backend enum is `ADMIN | MEMBER`. The frontend `AuthContext.tsx` hardcodes `userType: 'INDIVIDUAL'` for the mock user, which is not a valid backend value. When real auth is wired, this will cause silent type mismatches.

---

## 7. Missing Features for a Complete App

Below are features that are reasonable to expect in a working v1 but are entirely absent:

| Feature | Priority | Notes |
|---|---|---|
| Login / Register pages | **Critical** | Blocks all real usage |
| Image upload for plants | **High** | Core UX for a plant app |
| Edit plant listing | **High** | Backend exists, just needs frontend |
| Search & filter on Browse | **High** | Unusable as listing count grows |
| Pagination UI | **High** | Backend already paginated, just needs UI |
| User profile page | **Medium** | View/edit own info, see activity |
| Request message field | **Medium** | Context for approvals/rejections |
| Cancel sent request button | **Medium** | Backend endpoint exists, no UI |
| Notification badges in nav | **Medium** | Awareness of pending requests |
| Admin panel | **Low** | Moderation, user management |
| Email notifications | **Low** | Engagement driver |
| Location / proximity feature | **Low** | Makes "local exchange" concept real |

---

## 8. Recommended Fix Priority

**Phase 1 — Make it actually usable (Critical)**
1. Wire up auth: login/register pages → JWT storage → send token in headers → enforce in SecurityConfig → replace `?userId=` with `getCurrentUser()` in services.
2. Switch to a persistent database in dev.
3. Fix the `UserController` entity exposure and add `@NotNull` to `RequestCreateDTO`.

**Phase 2 — Core UX (High)**
4. Image support (start with URL field, upgrade to upload later).
5. Edit plant listing page.
6. Search and filter on Browse page.
7. Pagination controls in Browse page.
8. Cancel button for sent requests.

**Phase 3 — Quality of Life (Medium)**
9. Request message field.
10. Notification badge in nav for pending requests.
11. `GET /api/requests?ownerId=` endpoint (fix N+1 in Requests page).
12. Better error/success feedback (replace `alert()` with inline messages or toasts).

**Phase 4 — Production Hardening**
13. Lock down CORS to specific origin.
14. Enforce role-based access (`ROLE_ADMIN` for user management endpoints).
15. Remove JWT secret default value.
16. Switch `ddl-auto` to `validate` in production.
17. Address N+1 fetch patterns with `@EntityGraph`.
