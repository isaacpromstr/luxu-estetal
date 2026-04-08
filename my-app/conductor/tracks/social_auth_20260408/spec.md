# Specification: Social Login and Registration (Track)

## 1. Overview
This track implements social authentication using Google and GitHub via Supabase Auth. It will provide a dedicated login page and ensure persistent user sessions. Upon first login, user profiles will be automatically created in the database.

## 2. Functional Requirements
- **Authentication Providers:** Enable Google and GitHub OAuth providers in Supabase.
- **Login Page:** Create a new route `/login` with options to sign in with Google or GitHub.
- **Session Persistence:** Utilize Supabase's built-in session management to keep users logged in across browser restarts on the same device.
- **Auto-Registration:** On the first successful login, automatically create or update a record in a `profiles` table with:
    - `id` (references `auth.users.id`)
    - `full_name` (from provider metadata)
    - `avatar_url` (from provider metadata)
    - `email` (from provider metadata)
- **Redirection:** After successful authentication, redirect users to the Home page (`/`).
- **Profile Integration:** Ensure the existing "Profile" section in the Navbar/Header detects the authenticated state and shows either "Sign In" or the user's avatar/name.

## 3. Non-Functional Requirements
- **Security:** Ensure RLS (Row Level Security) is configured for the `profiles` table so users can only read/edit their own data.
- **UX:** Provide clear feedback (loading states) during the OAuth redirect flow.
- **Responsive Design:** The login page must be fully responsive.

## 4. Acceptance Criteria
- [ ] Users can click a "Sign In" button in the Profile section and be taken to the `/login` page.
- [ ] Clicking "Google" or "GitHub" buttons successfully initiates the OAuth flow.
- [ ] Users are redirected back to the app and then to the Home page after login.
- [ ] A new record is created in the `profiles` table for new users.
- [ ] Returning users on the same device are automatically recognized as authenticated.
- [ ] Users can log out, which clears the session and returns them to an unauthenticated state.

## 5. Out of Scope
- Email/Password traditional registration.
- Multi-factor authentication (MFA).
- Advanced profile editing (beyond auto-creation).
