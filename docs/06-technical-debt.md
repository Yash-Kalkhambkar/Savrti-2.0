# Technical Debt & Code Quality

---

## TD-1: `ddl-auto: create-drop` in Dev Config

`application.yml` uses `create-drop` which drops and recreates all tables on every restart. This is only safe for one-shot local testing.

**Fix:**
```yaml
jpa:
  hibernate:
    ddl-auto: update  # dev
    # ddl-auto: validate  # prod (use Flyway/Liquibase for migrations)
```

---

## TD-2: N+1 Query Risk on Plant and Request Lists

Both `Plant` and `Request` use `FetchType.EAGER` on their `@ManyToOne` relations. When loading a list of plants or requests, Hibernate issues an additional `SELECT` per row to fetch the related `User`.

For small datasets this is invisible. For production lists this becomes a bottleneck.

**Fix:** Use `@EntityGraph` or JPQL joins on the repository methods used for list endpoints:

```java
@EntityGraph(attributePaths = {"user"})
Page<Plant> findAll(Pageable pageable);
```

---

## TD-3: `RequestCreateDTO` Has No Validation

```java
public class RequestCreateDTO {
    private Long plantId; // no @NotNull
}
```

A POST with `{}` body will throw `NullPointerException` in the service instead of a clean 400.

**Fix:**
```java
@NotNull(message = "Plant ID is required")
private Long plantId;
```

---

## TD-4: `UserController` Uses Raw Entity for Request/Response

`POST /api/users` and `PUT /api/users/:id` take `@RequestBody User user` — a raw JPA entity. Beyond the security issue (see `05-security-issues.md`), this exposes internal fields and bypasses validation DTOs.

**Fix:** Create `UserCreateDTO` and `UserUpdateDTO`, or reuse existing `RegisterRequest`.

---

## TD-5: Duplicate `findByAvailabilityStatus` in `PlantRepository`

`PlantRepository` has two overloads:
- `findByAvailabilityStatus(status, Pageable)` → `Page<Plant>` (used)
- `findByAvailabilityStatus(status)` → `List<Plant>` (unused / dead code)

Remove the non-pageable version to avoid confusion.

---

## TD-6: `SecurityUtils.getCurrentUser()` Null Pointer Risk

```java
Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
```

`getAuthentication()` can return `null` if there's no security context (e.g., anonymous request). This would throw a `NullPointerException`.

**Fix:**
```java
Authentication auth = SecurityContextHolder.getContext().getAuthentication();
if (auth == null || !auth.isAuthenticated()) {
    throw new ForbiddenException("Not authenticated");
}
Object principal = auth.getPrincipal();
```

---

## TD-7: No Database Migration Tool

The project has no Flyway or Liquibase. Schema is managed entirely by `ddl-auto`. In production with `update`, schema diffs are applied automatically — this is fragile and can cause data loss on column renames.

**Recommended:** Add Flyway. Start with an initial migration script that captures the current schema.

```xml
<!-- pom.xml -->
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-core</artifactId>
</dependency>
```

---

## TD-8: No Logging Strategy

Services have no structured logging. When something fails in production, there's no audit trail.

**Fix:** Add `private static final Logger log = LoggerFactory.getLogger(ClassName.class);` to services and log key business events (request created, request approved/rejected, plant deleted).
