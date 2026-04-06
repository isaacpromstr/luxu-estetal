# Specification: Property Management Dashboard (Track)

## 1. Overview
This track involves creating a new section in the application where property owners can view and manage their own listings. This dashboard will provide a centralized view of all properties the user currently has for sale, allowing for quick management actions.

## 2. Functional Requirements
- **My Listings View:** A dedicated page (e.g., `/dashboard/properties`) displaying the user's properties.
- **Filtering Logic:** Properties must be retrieved from the existing `properties` Supabase table, filtered by the current user's ID (to be determined by the authentication system).
- **Property Management Cards:** A card-based list layout showing property details (price, location, stats) similar to the discovery view, but enhanced with management actions.
- **Edit Property Action:** A primary button/link on each card to navigate to an edit form for that specific property.
- **Responsive Design:** The dashboard must be fully responsive, maintaining consistency with the existing property card design across mobile and desktop.

## 3. Non-Functional Requirements
- **Authentication Dependency:** Access to this dashboard requires the user to be logged in.
- **Performance:** Fast loading of the listings using efficient Supabase queries.
- **UI Consistency:** Alignment with the project's Tailwind 4 styling and component library (shadcn/ui).

## 4. Acceptance Criteria
- [ ] New navigation item "My Properties" added to the Navbar.
- [ ] Navigation to the new page displays a list of properties owned by the user.
- [ ] Each property card displays the "Edit" action.
- [ ] Empty state handled correctly (e.g., "You don't have any properties for sale yet").
- [ ] Layout matches the provided reference (screen.png) as closely as possible within the current UI framework.

## 5. Out of Scope
- Initial property creation flow (handled by a separate "Add Property" form).
- Advanced analytics or visit scheduling within this specific view (focus is on management).
- Advanced sorting/filtering beyond simple owner-based retrieval.
