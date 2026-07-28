# Critical Issues — Blockers for Real Usage

These issues make the app non-functional for real users. They must be resolved before anything else.

---

## Issue 1: Authentication Is Completely Bypassed

### What's wrong

The entire auth system is built but disabled.

- `SecurityConfig` uses `anyRequest().permitAll()` — every endpoint is open to anyone without a token.
- The frontend hardcodes a single mock user: `id: 1`, name `"Guest User"` in `AuthContext.tsx`.
- All write operations append `?userId=1` as a query param instead of reading from the JWT principal.
- There is no login page, no register page, no token storage, no token being sent in `Authorization` headers.
- `JwtAuthFilter` is wired to the filter chain but never has any effect because security is fully open.

### Impact

Multiple users cannot coexist. Anyone can act as any user by passing `?userId=<anyId>`. All listings and requests belong to the same ghost user. The app cannot be used by real people.

### Fix

1. Add `/login` and `/register` pages to the frontend with proper forms.
2. Store the JWT from the auth response in `localStorage`.
3. Add `Authorization: Bearer <token>` header to all API calls in `apiFetch`.
4. In `SecurityConfig`, replace `anyRequest().permitAll()` with:
   ```java
   .requestMatchers(PUBLIC_URLS).permitAll()
   .requestMatchers(HttpMethod.GET, "/api/plants", "/api/plants/**").permitAll()
   .anyRequest().authenticated()
   ```
   And add `.addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)`.
5. In service layer, replace `getUserById(userId)` (query param) with `securityUtils.getCurrentUser()` (JWT principal) for all write operations.
6. Remove `?userId=` query params and `defaultValue = "1"` defaults from all controllers.

---

## Issue 2: In-Memory Database — Data Doesn't Persist

### What's wrong

Default config uses `jdbc:h2:mem:plantdb` with `ddl-auto: create-drop`. Every server restart wipes all data.

### Fix

Change `application.yml` for dev:
```yaml
datasource:
  url: jdbc:h2:file:./data/plantdb
jpa:
  hibernate:
    ddl-auto: update
```

The production `application-prod.yml` already correctly uses PostgreSQL.

---

## Issue 3: No Image Support

### What's wrong

Plants have no images. The detail page shows a giant leaf icon labeled "Specimen visual representation." A plant exchange platform where you can't see the plant is fundamentally incomplete.

### Fix

**Short term** — add `imageUrl` string field to `Plant` entity, `PlantRequestDTO`, and `PlantResponseDTO`. Display in plant cards and detail page.

**Long term** — add file upload (`MultipartFile` → Cloudinary / S3).

---

## Issue 4: No Edit Functionality for Listings

### What's wrong

`PlantDetail.tsx` shows "Edit capabilities coming soon." `MyListings.tsx` imports the `Edit` icon but never renders it. Users cannot correct mistakes or update availability.

### Fix

- Add `/my-listings/:id/edit` route → new `EditPlant.tsx` page (copy `AddPlant.tsx`, pre-populate from `GET /api/plants/:id`).
- Wire the existing `PUT /api/plants/:id` backend endpoint.
- Render the Edit button in `MyListings.tsx` cards.
