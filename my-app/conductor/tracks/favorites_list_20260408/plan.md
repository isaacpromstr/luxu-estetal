# Implementation Plan: Favorites List Screen (Saved Homes)

## Phase 1: Database & Data Access Layer [checkpoint: 3f48f69]
1.  **[x] Task: Database Schema Update** [2d92e1b]
    - [ ] Create migration file for `favorites` table (id, user_id, property_id, created_at).
    - [ ] Setup RLS (Row Level Security) policies to ensure users only see their own favorites.
2.  **[x] Task: API Functions Implementation** [2acc99c]
    - [ ] Implement `fetchFavorites` in `lib/api.ts`.
    - [ ] Implement `addFavorite` and `removeFavorite` in `lib/api.ts`.
    - [ ] Write unit tests for these API functions.
3.  **[x] Task: Conductor - User Manual Verification 'Data Access Layer' (Protocol in workflow.md)** [3f48f69]

## Phase 2: State Management & Component Updates [checkpoint: 1566a99]
1.  **[x] Task: Custom Hook for Favorites** [a41a20d]
    - [ ] Create `hooks/useFavorites.ts` to manage fetching and toggling logic globally.
    - [ ] Write unit tests for the hook.
2.  **[x] Task: Update PropertyCard Component** [e5f1d93]
    - [ ] Add favorite heart toggle to `PropertyCard`.
    - [ ] Connect the heart toggle to `useFavorites` hook.
    - [ ] Ensure visual feedback (active/inactive state).
3.  **[x] Task: Conductor - User Manual Verification 'Favorites Interaction' (Protocol in workflow.md)** [1566a99]


## Phase 3: Saved Homes Page Development [checkpoint: 42b0d47]
1.  **[x] Task: Page Layout & Routing** [be52d69]
    - [ ] Create `app/saved/page.tsx` with authentication protection.
    - [ ] Implement the header and empty state according to PRD designs.
2.  **[x] Task: List/Grid Views & Controls** [36474a0]
    - [ ] Add toggle for Grid vs List view.
    - [ ] Implement filtering (Buy/Rent) and sorting.
    - [ ] Map favorite data to property listings.
3.  **[x] Task: Conductor - User Manual Verification 'Saved Homes UI' (Protocol in workflow.md)** [42b0d47]

## Phase 4: Integration & Polish [checkpoint: be2bedf]
1.  **[x] Task: Navigation Updates** [03a2c9b]
    - [ ] Update `Navbar` to link "Saved Homes" correctly to `/saved`.
    - [ ] Ensure consistent favorite state across the app.
2.  **[x] Task: Final QA & Cleanup** [779be36]
    - [ ] Verify responsive behavior on mobile.
    - [ ] Perform cross-browser testing for the Grid/List toggle.
3.  **[x] Task: Conductor - User Manual Verification 'Full Integration' (Protocol in workflow.md)** [be2bedf]
