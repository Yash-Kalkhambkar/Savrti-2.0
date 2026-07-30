# Savrti 2.0 — Quick Wins Checklist

Concrete, copy-pasteable fixes ordered by impact. Refer to `app-assessment.md` for full context on each item.

---

## 🔴 Phase 1 — Critical (Do First)

### 1. Enforce Authentication in SecurityConfig

Replace the open `anyRequest().permitAll()` in `SecurityConfig.java`:

```java
.authorizeHttpRequests(auth -> auth
    .requestMatchers(PUBLIC_URLS).permitAll()
    .requestMatchers(HttpMethod.GET, "/api/plants", "/api/plants/**").permitAll()
    .anyRequest().authenticated()
)
.addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class)
```

### 2. Remove `?userId=` from Controllers, Use JWT Principal

In `PlantController`, `RequestController` — delete the `@RequestParam Long userId` parameters and `defaultValue = "1"`. In services, replace `securityUtils.getUserById(userId)` with `securityUtils.getCurrentUser()` for all write operations.

### 3. Add Login / Register Pages to Frontend

- Create `/login` and `/register` routes.
- On success, store the JWT: `localStorage.setItem('token', authResponse.token)`.
- Update `AuthContext` to read the real user from the token (decode JWT payload or store the `user` object alongside the token).
- Update `apiFetch` in `lib/api.ts` to send the token:

```ts
const token = localStorage.getItem('token');
if (token) headers.set('Authorization', `Bearer ${token}`);
```

- Remove the `MOCK_USER_ID` constant and the `?userId=` param injection from `apiFetch`.

### 4. Switch Dev Database to Persistent

In `application.yml`, change:
```yaml
datasource:
  url: jdbc:h2:file:./data/plantdb   # was: jdbc:h2:mem:plantdb
jpa:
  hibernate:
    ddl-auto: update                   # was: create-drop
```

### 5. Fix `UserController` — Use DTO, Not Entity

Replace `@RequestBody User user` in `UserController.createUser` and `.updateUser` with a proper DTO (reuse `RegisterRequest` for create). This prevents callers from self-assigning `ADMIN` role.

### 6. Add `@NotNull` to `RequestCreateDTO.plantId`

```java
@NotNull(message = "Plant ID is required")
private Long plantId;
```

---

## 🟡 Phase 2 — High Impact UX

### 7. Add Image URL Field to Plant

**Backend** — add to `Plant` entity:
```java
private String imageUrl;
```
Add `imageUrl` to `PlantRequestDTO` and `PlantResponseDTO`. Run migration.

**Frontend** — show in plant cards and detail page. Use the URL in an `<img>` tag with a fallback to the current leaf icon.

### 8. Wire Up Edit Plant

The `PUT /api/plants/:id` endpoint already works. Just needs a frontend form:
- Add route `/my-listings/:id/edit` pointing to a new `EditPlant.tsx` page (copy `AddPlant.tsx`, pre-populate form fields from a `GET /api/plants/:id` call).
- Render the Edit button (already imported in `MyListings.tsx` but not used) and navigate to the edit route.

### 9. Add Search/Filter to Browse Page

**Frontend** — add filter bar above the plant grid:
- Text input → debounced, appended as `?search=` query param.
- Condition dropdown → appended as `?condition=GOOD|FAIR|POOR`.

**Backend** — add to `PlantRepository`:
```java
@Query("SELECT p FROM Plant p WHERE p.availabilityStatus = :status AND " +
       "(:search IS NULL OR LOWER(p.title) LIKE LOWER(CONCAT('%', :search, '%')) " +
       "OR LOWER(p.plantType) LIKE LOWER(CONCAT('%', :search, '%')))")
Page<Plant> findByFilters(@Param("status") AvailabilityStatus status,
                          @Param("search") String search,
                          Pageable pageable);
```

### 10. Add Pagination Controls to Browse Page

The backend already sends `totalPages` and `number` in the `Page` response. In `Browse.tsx`:
- Track `currentPage` state.
- Read `data.totalPages` from the response.
- Render Previous/Next buttons that update `currentPage` and re-fetch with `?page={currentPage}`.

### 11. Add Cancel Button for Sent Requests

In `Requests.tsx`, for `activeTab === 'sent'` requests with status `PENDING`, add a Cancel button:
```ts
await apiFetch(`/requests/${req.id}`, { method: 'DELETE' });
setSentRequests(prev => prev.filter(r => r.id !== req.id));
```

---

## 🟢 Phase 3 — Polish

### 12. Fix the N+1 on Received Requests

Add to `RequestRepository.java`:
```java
@Query("SELECT r FROM Request r WHERE r.plant.user.id = :ownerId")
List<Request> findByPlantOwnerId(@Param("ownerId") Long ownerId);
```

Add to `RequestService`:
```java
public List<RequestResponseDTO> getRequestsByPlantOwner(Long ownerId) {
    return requestRepository.findByPlantOwnerId(ownerId)
        .stream().map(RequestResponseDTO::new).toList();
}
```

Add to `RequestController`:
```java
if (ownerId != null) return requestService.getRequestsByPlantOwner(ownerId);
```

Then in `Requests.tsx`, replace the plant-loop with a single call:
```ts
const receivedData: any = await apiFetch(`/requests?ownerId=${user?.id}`);
```

### 13. Add `message` Field to Requests

**Backend** — add `private String message;` to `Request` entity and `RequestCreateDTO`.

**Frontend** — add a "Message to owner" textarea to `PlantDetail.tsx` request form. Show the message in received request cards in `Requests.tsx`.

### 14. Add Notification Badge in Nav

After loading requests, count `receivedRequests.filter(r => r.requestStatus === 'PENDING').length` and show a red badge on the Requests nav link if > 0.

### 15. Replace `alert()` with Inline Feedback

In `Requests.tsx` and `MyListings.tsx`, replace `alert(err.message)` with a local `errorMessage` state displayed as an inline error banner.

---

## 🔵 Phase 4 — Production Hardening

### 16. Lock Down CORS

Remove `@CrossOrigin("*")` from all controllers. Add to `SecurityConfig`:
```java
.cors(cors -> cors.configurationSource(request -> {
    var config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("https://your-frontend-domain.com"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE"));
    config.setAllowedHeaders(List.of("*"));
    return config;
}))
```

### 17. Require JWT Secret via Env Var

In `application.yml`, remove the default fallback:
```yaml
app:
  jwt:
    secret: ${JWT_SECRET}   # no default — app fails to start without it
```

### 18. Fix Frontend `UserType` Mismatch

In `types.ts`, change:
```ts
export type UserType = 'ADMIN' | 'MEMBER';
```
And update `AuthContext.tsx` mock user to use `'MEMBER'` instead of `'INDIVIDUAL'`.
