# Security Specification for Namma-Mela

## 1. Data Invariants
- A seat can only be booked if it is currently 'available'.
- A user can only book a seat if they provide their UID as 'bookedBy'.
- Comments must have a valid userId matching the authenticated user.
- Timestamps (createdAt, updatedAt) must be strictly validated using `request.time`.
- Plays are read-only for public users.

## 2. The "Dirty Dozen" Payloads
These payloads are designed to test the security rules and must be rejected.

| ID | Collection | Action | Payload | Reason for Rejection |
|---|---|---|---|---|
| P1 | seats | create | `{"row": "A", "number": 1, "status": "booked", "updatedAt": "request.time"}` | Cannot create a booked seat initially. |
| P2 | seats | update | `{"status": "booked", "bookedBy": "malicious_user", "updatedAt": "request.time"}` | Missing required fields for update or invalid state transition if not available. |
| P3 | seats | update | `{"status": "available", "updatedAt": "request.time"}` | Trying to unbook a seat without authorization (if logic only allows owner). |
| P4 | comments | create | `{"userName": "Attacker", "text": "Hacked", "createdAt": "2020-01-01T00:00:00Z"}` | Invalid timestamp (must be server time). |
| P5 | comments | create | `{"userId": "wrong_uid", "userName": "Attacker", "text": "Hacked", "createdAt": "request.time"}` | userId does not match request.auth.uid. |
| P6 | comments | update | `{"text": "Edited"}` | Comments are immutable. |
| P7 | plays | create | `{"name": "New Play"}` | Public users cannot create plays. |
| P8 | plays | delete | N/A | Public users cannot delete plays. |
| P9 | seats | update | `{"status": "booked", "bookedBy": "user123", "updatedAt": "request.time", "extraField": "junk"}` | Shadow field injection (strict key check). |
| P10 | seats | update | `{"status": "booked", "bookedBy": "user123", "updatedAt": "2026-05-15T17:31:14Z"}` | Invalid timestamp (must be server time). |
| P11 | comments | create | `{"userId": "u1", "userName": "U1", "text": "A" * 10000, "createdAt": "request.time"}` | Text size exceeds limit. |
| P12 | any | write | N/A | Default deny catch-all for unknown collections. |

## 3. Test Runner (Conceptual)
The `firestore.rules.test.ts` would verify these payloads against the rules.
