# Business Logic Gaps

Issues with the core domain logic that make the app incomplete or misleading.

---

## Gap 1: Exchange Is One-Sided (No Actual Trade Mechanic)

### Problem

The current model is essentially a **giveaway**, not an exchange. A requester asks for a plant, the owner approves or rejects — but there is no mechanism for the requester to offer something in return.

### What's missing

- A "what am I offering?" field on the request.
- The ability for the owner to browse the requester's own listings before deciding.
- A `message` field on requests (the frontend `TradeRequest` type already has `message?: string` but it's never used — the backend `Request` entity and `RequestCreateDTO` don't have it at all).

### Fix

Add `message` (String) and optionally `offeredPlantId` (nullable FK to `Plant`) to `RequestCreateDTO` and the `Request` entity:

```java
// RequestCreateDTO
private String message;
private Long offeredPlantId; // optional

// Request entity
private String message;

@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "offered_plant_id")
private Plant offeredPlant; // nullable
```

Show the message and offered plant in the received-requests view.

---

## Gap 2: No Way to Re-Open a Plant After an Approved Trade Falls Through

### Problem

When a request is approved, the plant is automatically set to `UNAVAILABLE` and all other pending requests are rejected. If the real-world trade falls through, there's no way to revert.

### Fix

Allow the plant owner to manually set `availabilityStatus` back to `AVAILABLE`. This is covered by the edit listing fix, or add a dedicated "Mark as Available Again" action on the approved request card.

---

## Gap 3: `UserType` (ADMIN / MEMBER) Is Defined but Never Enforced

### Problem

- `User` entity has `UserType` enum (`ADMIN | MEMBER`).
- `UserDetailsServiceImpl` grants `ROLE_ADMIN` or `ROLE_MEMBER` authorities.
- `SecurityConfig` never uses those roles to protect any endpoint.

### Current risk

`GET /api/users` lists all users including emails — this should be admin-only. `POST /api/users` (via `UserController`) accepts a raw `User` entity, meaning any caller can set `userType: "ADMIN"` on themselves.

### Fix

After auth is enforced:
```java
.requestMatchers("/api/users/**").hasRole("ADMIN")
.requestMatchers(HttpMethod.GET, "/api/plants", "/api/plants/**").permitAll()
.anyRequest().authenticated()
```

---

## Gap 4: `UserController` Exposes Raw Entity

### Problem

`UserController.createUser` takes `@RequestBody User user` — a raw JPA entity. This is a privilege escalation vector (anyone can self-assign ADMIN) and a security anti-pattern.

### Fix

Replace with a DTO. Reuse `RegisterRequest` for create, create a `UserUpdateDTO` for updates.

---

## Gap 5: Missing `@NotNull` on `RequestCreateDTO.plantId`

A request body with no `plantId` will reach the service and throw a `NullPointerException` rather than a clean 400 validation error.

```java
@NotNull(message = "Plant ID is required")
private Long plantId;
```
