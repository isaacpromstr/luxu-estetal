# Implementation Plan: Admin User Directory & Management

## Phase 1: Database and Security Infrastructure [checkpoint: p1_db_rls]
1.  **[x] Task: Database Schema Update**
    - [x] Create `user_roles` enum type.
    - [x] Add `role` column to `profiles` table.
    - [x] Add `status` column (active/suspended) to `profiles` table.
    - [x] Add `total_sales` and `properties_sold` columns (or setup view).
2.  **[x] Task: RLS Policies for Admin Panel**
    - [x] Define policies for `profiles` table allowing admins to view all data.
    - [x] Restrict role updates in `profiles` to authorized users only.

## Phase 2: User List and Search Logic [checkpoint: p2_ui_logic]
1.  **[x] Task: Backend logic for user fetching**
    - [x] Create API or server action to fetch users with filters (search by name/ID).
    - [x] Group users by role categories.
2.  **[x] Task: Admin User Panel Component**
    - [x] Build UI with 4 sections for grouped user display.
    - [x] Integrate global search filter.

## Phase 3: Role Management and Suspensions [checkpoint: p3_mgmt]
1.  **[x] Task: User Detail and Role Update Dialog**
    - [x] Design dialog for viewing user stats and role assignment.
    - [x] Implement role update logic (Owner-only for some, restricted for admins).
2.  **[x] Task: Suspension Logic**
    - [x] Logic to mark/unmark users as suspended.

## Phase 4: Suspension Experience and Middleware [checkpoint: p4_suspension]
1.  **[x] Task: Redirect Middleware for Suspended Users**
    - [x] Setup middleware to detect suspended status and redirect to `/suspended`.
2.  **[x] Task: Suspended Account Page**
    - [x] Build `/suspended` page with support button for `negrazo22220@gmail.com`.

## Phase 5: Verification and Final Checks [checkpoint: final]
1.  **[x] Task: Conductor - User Manual Verification 'Admin User Panel' (Protocol in workflow.md)**
