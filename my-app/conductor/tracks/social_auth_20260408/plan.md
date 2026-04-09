# Implementation Plan: Social Login and Registration

## Phase 1: Supabase Configuration & Database Setup
- [x] Task: Create `profiles` table and configure RLS (0a3c175)
    - [ ] Write migration to create `profiles` table (id, full_name, avatar_url, email).
    - [ ] Set up RLS policies for owner-only access (select/update).
    - [ ] Create a Supabase function and trigger to automatically create a profile when a new user signs up via Auth.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Supabase Configuration & Database Setup' (Protocol in workflow.md)

## Phase 2: Login UI & OAuth Integration [checkpoint: 83329ba]
- [x] Task: Create `/login` page with Google and GitHub buttons (da45627)
    - [ ] Write failing test for login page rendering and provider buttons.
    - [ ] Implement UI using `shadcn/ui` buttons and social icons.
- [x] Task: Implement OAuth redirect logic (806c17e)
    - [ ] Write failing test for calling `signInWithOAuth` on button click.
    - [ ] Implement logic to handle redirects and session persistence in the client.
- [x] Task: Conductor - User Manual Verification 'Phase 2: Login UI & OAuth Integration' (Protocol in workflow.md)

## Phase 3: Profile Section Integration & Registration Logic [checkpoint: 0ff0397]
- [x] Task: Update Navbar/Profile section to show Auth state (bc461a8)
    - [ ] Write failing test for switching between "Sign In" button and User Avatar based on session.
    - [ ] Implement session listener in `Navbar` to update UI automatically.
- [x] Task: Implement registration/sync logic on callback (d4b7820)
    - [ ] Write failing test for ensuring profile data is synchronized after login.
    - [ ] Verify that the trigger created in Phase 1 correctly populates the `profiles` table.
- [x] Task: Conductor - User Manual Verification 'Phase 3: Profile Section Integration & Registration Logic' (Protocol in workflow.md)

## Phase 4: Final Polish & UX [checkpoint: c34f38c]
- [x] Task: Implement Logout functionality (2e6139f)
    - [ ] Write failing test for the logout action and redirection.
    - [ ] Implement `signOut` and redirect user to Home page.
- [x] Task: Add loading states and error handling (1113148)
    - [ ] Implement visual feedback (skeletons or spinners) during the auth transition.
    - [ ] Verify form responsiveness and UX on mobile devices.
- [x] Task: Conductor - User Manual Verification 'Phase 4: Final Polish & UX' (Protocol in workflow.md)
