# Security Specification for AgriZenith Firestore Database

## Data Invariants

1. **User Collection (`/users/{userId}`)**:
   - `userId` must equal `request.auth.uid`.
   - `email` must equal `request.auth.token.email`.
   - `name` must be a string <= 100 chars.
   - Profile documents cannot be deleted or modified by non-owners.

2. **Predictions Collection (`/predictions/{predictionId}`)**:
   - `userId` must strictly equal `request.auth.uid`.
   - `plant_name` must be a string <= 100 chars.
   - `disease_name` must be a string <= 150 chars.
   - `confidence` must be a number between 0 and 100.
   - `severity` must be one of ['Low', 'Medium', 'High', 'None'].
   - `input_method` must be one of ['UPLOAD', 'CAMERA'].
   - `notes` if present must be a string <= 1000 chars.
   - `createdAt` must be server timestamp or valid string.
   - Only the creator (`userId == request.auth.uid`) can read, update, or delete their prediction records.

---

## The "Dirty Dozen" Payloads (Red Team Test Cases)

1. **Unauthenticated Write**: Creating a user record with `auth = null`. (Expect: PERMISSION_DENIED)
2. **Identity Spoofing**: User A attempting to create a prediction with `userId = "userB_uid"`. (Expect: PERMISSION_DENIED)
3. **Ghost Field Injection**: Adding an unapproved field `isAdmin: true` to a `/users/{userId}` payload. (Expect: PERMISSION_DENIED)
4. **Invalid Type Poisoning**: Setting `confidence` to `"99.5%"` (string) instead of a number. (Expect: PERMISSION_DENIED)
5. **Junk ID Poisoning**: Document ID containing 500 characters or special injection characters like `<script>`. (Expect: PERMISSION_DENIED)
6. **Oversized String Attack**: Submitting a `notes` string longer than 1000 characters. (Expect: PERMISSION_DENIED)
7. **Cross-User Data Read**: User A attempting to fetch User B's prediction records via query or direct document `get`. (Expect: PERMISSION_DENIED)
8. **Immutability Mutation**: Updating a prediction record and changing the original `userId` or `id`. (Expect: PERMISSION_DENIED)
9. **Invalid Enum Attack**: Submitting `severity: "Catastrophic"` which is not in the allowed list. (Expect: PERMISSION_DENIED)
10. **Blanket List Scraping**: Attempting a `list` query across `/predictions` without filtering by `userId == request.auth.uid`. (Expect: PERMISSION_DENIED)
11. **User B Delete Attack**: User B attempting to execute `deleteDoc` on User A's prediction record. (Expect: PERMISSION_DENIED)
12. **Unverified Email Access**: Write attempt when `request.auth.token.email_verified` is false (where verified email is required). (Expect: PERMISSION_DENIED)

---

## Test Runner Specification (`firestore.rules.test.ts`)

```typescript
import { assertFails, assertSucceeds, initializeTestEnvironment } from '@firebase/rules-unit-testing';

describe('AgriZenith Firestore Security Rules', () => {
  it('prevents unauthenticated user writes', async () => {
    // Test code asserting permission denied
  });

  it('prevents identity spoofing in prediction records', async () => {
    // Test code asserting userId mismatch is rejected
  });

  it('allows owner to read and create valid predictions', async () => {
    // Test code asserting valid payload succeeds
  });
});
```
