# User Flow Gaps

Issues with how real users would interact with the app day-to-day.

---

## Gap 1: No User Profile Page

There is no `/profile` route. Users cannot:
- View or edit their name, email, or password.
- See a summary of activity (plants listed, requests sent/received).
- View another user's public profile or their other listings.

### Suggested routes

- `GET /profile` — own profile with edit form
- `GET /users/:id` — public profile showing their listings

---

## Gap 2: No Search or Filter on Browse Page

`Browse.tsx` only fetches `GET /api/plants?status=AVAILABLE` with no search or filter. As listings grow this becomes unusable.

### Missing controls

- Text search by plant name or type
- Filter by condition (GOOD / FAIR / POOR)
- Filter by plant type / category
- Sort options (newest, alphabetical)

### Backend fix

Add a filtered query to `PlantRepository`:

```java
@Query("SELECT p FROM Plant p WHERE " +
       "(:status IS NULL OR p.availabilityStatus = :status) AND " +
       "(:condition IS NULL OR p.condition = :condition) AND " +
       "(:search IS NULL OR LOWER(p.title) LIKE LOWER(CONCAT('%',:search,'%')) " +
       "OR LOWER(p.plantType) LIKE LOWER(CONCAT('%',:search,'%')))")
Page<Plant> findByFilters(
    @Param("status") AvailabilityStatus status,
    @Param("condition") Condition condition,
    @Param("search") String search,
    Pageable pageable);
```

Add corresponding `@RequestParam` to `PlantController.getPlants()` and a new service method.

---

## Gap 3: No Pagination UI

The backend returns `Page<PlantResponseDTO>` with `totalPages`, `totalElements`, and `number`. The frontend extracts `data.content` but ignores pagination metadata entirely — there are no Next/Previous controls.

Once there are more than 10 listings, users have no way to see them.

### Fix

In `Browse.tsx`:
```tsx
const [currentPage, setCurrentPage] = useState(0);
// pass &page={currentPage} to apiFetch
// read data.totalPages
// render Prev / Next buttons
```

---

## Gap 4: No Notification System

There is no way for a user to know that someone requested their plant, or that their own request was approved or rejected. Users must manually check `/requests`.

### Progressive fix

- **Short term**: Show a badge/dot on the Requests nav link when there are pending received requests.
- **Medium term**: In-app notification feed.
- **Long term**: Email notifications (emails are stored, no sending infrastructure yet).

---

## Gap 5: Received Requests Load Is an N+1 Waterfall

In `Requests.tsx`, loading "received" requests:
1. Fetches all plants for current user (`GET /api/plants?userId=X`)
2. Then fires a separate `GET /api/requests?plantId=Y` per plant

For a user with 20 listings this fires 21 HTTP requests sequentially.

### Fix

Add a single endpoint `GET /api/requests?ownerId={userId}` backed by:

```java
// RequestRepository
@Query("SELECT r FROM Request r WHERE r.plant.user.id = :ownerId")
List<Request> findByPlantOwnerId(@Param("ownerId") Long ownerId);
```

Then `Requests.tsx` makes one call instead of N+1.

---

## Gap 6: No Cancel Button for Sent Requests

`DELETE /api/requests/:id` exists on the backend. The frontend `Requests.tsx` shows sent requests but has no Cancel button. Users who submitted a request they no longer want are stuck.

### Fix (one-liner in `Requests.tsx`)

```tsx
{activeTab === 'sent' && req.requestStatus === 'PENDING' && (
  <button onClick={() => cancelRequest(req.id)}>Cancel</button>
)}
```

```ts
const cancelRequest = async (id: number) => {
  await apiFetch(`/requests/${id}`, { method: 'DELETE' });
  setSentRequests(prev => prev.filter(r => r.id !== id));
};
```

---

## Gap 7: No Inline Feedback After Approve/Reject

When an owner approves or rejects a request, the app uses `alert()` for errors and gives no success confirmation. There's also no indication that other pending requests were auto-rejected.

### Fix

Replace `alert(err.message)` with a local `errorMessage` state rendered as an inline banner. Show a success message after status changes.
