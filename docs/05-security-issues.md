# Security Issues

---

## Issue 1: All Endpoints Are Publicly Open

`SecurityConfig` has `anyRequest().permitAll()`. With no JWT enforcement:

- Anyone can list all users (`GET /api/users` returns every user's name and email).
- Anyone can delete any plant by guessing IDs.
- Anyone can approve or reject any request by knowing the request ID.
- Ownership checks in services only work if the caller provides the correct `?userId=` — nothing stops them from providing any ID.

**Fix:** See `02-critical-issues.md` — enforce auth in `SecurityConfig` and move user resolution to JWT principal.

---

## Issue 2: `@CrossOrigin("*")` on All Controllers

Every controller has `@CrossOrigin("*")` which allows requests from any origin. This must be locked down before production.

**Fix:** Remove the annotation from all controllers. Add a single CORS config in `SecurityConfig`:

```java
.cors(cors -> cors.configurationSource(request -> {
    var config = new CorsConfiguration();
    config.setAllowedOrigins(List.of("https://your-frontend-domain.com"));
    config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE"));
    config.setAllowedHeaders(List.of("*"));
    config.setAllowCredentials(true);
    return config;
}))
```

---

## Issue 3: `UserController` Accepts Raw Entity (Privilege Escalation)

`UserController.createUser` takes `@RequestBody User user`. Any caller can include `"userType": "ADMIN"` in the request body and self-escalate to admin.

**Fix:** Use a DTO. Reuse `RegisterRequest` for create (which doesn't expose `userType` — users always register as `MEMBER`).

---

## Issue 4: Weak JWT Secret Default

`application.yml`:
```yaml
app:
  jwt:
    secret: ${JWT_SECRET:savrti-plant-exchange-super-secret-key-2024}
```

The fallback default will end up in production if the env var isn't set. This makes JWTs forgeable by anyone who reads the source code.

**Fix:** Remove the default — require the env var:
```yaml
app:
  jwt:
    secret: ${JWT_SECRET}
```
The app will fail to start if `JWT_SECRET` is not provided, which is the correct behavior.

---

## Issue 5: Frontend `UserType` Mismatch

Backend enum values: `ADMIN | MEMBER`

`AuthContext.tsx` hardcodes:
```ts
userType: 'INDIVIDUAL'  // not a valid backend value
```

`types.ts` defines `userType` as `string` with no constraint. When real auth is wired, this will cause silent type mismatches.

**Fix in `types.ts`:**
```ts
export type UserType = 'ADMIN' | 'MEMBER';

export interface User {
  id: number;
  name: string;
  email: string;
  userType: UserType;
}
```

---

## Issue 6: `SecurityUtils.getCurrentUser()` Is Dead Code

`SecurityUtils` has a `getCurrentUser()` method that reads from `SecurityContextHolder` — the correct way to resolve the authenticated user. However, all service methods use `getUserById(userId)` from the query param instead. `getCurrentUser()` is never called.

This will be fixed naturally when auth is properly enforced and query params are removed.
