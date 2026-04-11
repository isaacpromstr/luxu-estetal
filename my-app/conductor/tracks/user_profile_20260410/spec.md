# Specification: User Profile Screen

## Overview
Implement a comprehensive User Profile screen within the existing Next.js application. This screen will serve as a central hub for users to manage their personal information, account settings, and saved property favorites.

## Functional Requirements
- **Basic Profile Editing:** Users can update their display name, email address (with verification), and bio.
- **Avatar Upload:** Support for uploading, cropping, and displaying user profile pictures.
- **Account Settings:** Provide links and UI for managing passwords, notification preferences, and privacy settings.
- **Favorite Properties List:** Integrated view showing properties the user has marked as favorites, with navigation to property details.
- **Dashboard Integration:** Ensure the UI is consistent with the property management dashboard's design system.

## Non-Functional Requirements
- **Responsive Design:** Mobile-first approach, fully responsive across desktop, tablet, and mobile.
- **Performance:** Fast loading of profile data and images, with appropriate skeleton states.
- **Security:** Ensure only the authenticated user can view and edit their own profile.

## Storage Strategy
- **Auth Metadata:** User profile information (name, bio, avatar URL) will be stored in the `auth.users` metadata via Supabase for simplicity in this track.

## Acceptance Criteria
1. User can successfully navigate to the Profile screen from the Navbar/Dashboard.
2. Changes to profile fields are saved and persist across sessions.
3. Profile pictures can be uploaded and displayed correctly.
4. Favorites list accurately reflects properties marked by the user.
5. The UI matches the existing design system.

## Out of Scope
- Integration with third-party social media profiles beyond basic auth.
- Complex user-to-user messaging from the profile.
