# Implementation Plan: Schedule a Viewing

## Phase 1: Database Schema & API Setup [checkpoint: b4b4f66]
- [x] **Task: Define and Create the `viewings` Table in Supabase** 4c5f27e
    - [x] Write a migration script for the `viewings` table.
    - [x] Columns: `id` (uuid), `property_id` (uuid), `user_id` (uuid), `scheduled_date` (date), `scheduled_time` (time), `message` (text), `status` (text, default: 'PENDING'), `created_at` (timestamp).
    - [x] Set up Row Level Security (RLS) policies to allow users to insert their own viewings and view their own.
- [x] **Task: Create API Helper for Creating Viewings** 4c5f27e
    - [x] Create a new API function in `lib/api.ts` to insert a viewing into the `viewings` table.
    - [x] Write unit tests in `__tests__/lib/api.test.ts` (or similar) to verify the insert functionality.
- [x] **Task: Conductor - User Manual Verification 'Phase 1: Database Schema & API Setup' (Protocol in workflow.md)**

## Phase 2: User Interface Implementation [checkpoint: b7696cd]
- [x] **Task: Create the Viewing Page Structure** b7696cd
    - [x] Create a new page `app/property/[id]/schedule/page.tsx`.
    - [x] Implement the layout based on `prd/resources/schedule_visit_screen/code.html`.
    - [x] Write a simple test to ensure the page renders.
- [x] **Task: Implement Date & Time Selection Components** b7696cd
    - [x] Integrate a calendar component (e.g., from `shadcn/ui`) for date selection.
    - [x] Create a time slot selection grid.
    - [x] Add the message text area.
    - [x] Write tests for the interactive components.
- [x] **Task: Add Navigation to the Schedule Page** b7696cd
    - [x] Add a "Schedule a Viewing" button to the Property Details page (`app/property/[id]/page.tsx`).
    - [x] Write tests to ensure the button navigates to the correct URL.
- [x] **Task: Conductor - User Manual Verification 'Phase 2: User Interface Implementation' (Protocol in workflow.md)** b7696cd

## Phase 3: Business Logic & Integration [checkpoint: 379cf44]
- [x] **Task: Implement Form Submission and Persistence** 379cf44
    - [x] Handle the form submission by calling the API helper from Phase 1.
    - [x] Implement validation (e.g., ensure date/time are selected) using `zod`.
    - [x] Write tests for the form submission and validation logic.
- [x] **Task: Implement Redirection to Dashboard** 379cf44
    - [x] After a successful booking, redirect the user to `/dashboard` (or where they can see their viewings).
    - [x] Show a success toast or alert.
    - [x] Write a test to verify the redirect.
- [x] **Task: Conductor - User Manual Verification 'Phase 3: Business Logic & Integration' (Protocol in workflow.md)** 379cf44
