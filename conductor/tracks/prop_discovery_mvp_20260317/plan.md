# Implementation Plan: Implement Property Discovery MVP (Web)

This plan outlines the steps to build the Property Discovery MVP for the web application, following TDD principles and leveraging `shadcn/ui` components.

## Phase 1: Foundation, Styling & Mock Data [checkpoint: 2eb50d0]
- [x] Task: Initialize `shadcn/ui` and install base components (a2418d7)
    - [ ] Run `npx shadcn@latest init` in the `my-app` directory.
    - [ ] Install necessary components: `button`, `input`, `badge`, `card`, `tabs`, `avatar`, `separator`, `dialog`, `label`.
- [x] Task: Set up testing environment and mock data (25 items) (4a88ef7)
    - [ ] Configure Vitest/Jest for the Next.js app.
    - [ ] Create a `mock-properties.ts` utility that generates/contains **at least 25 properties** following the `Property` interface in `spec.md`. Ensure varied types (House, Villa, etc.) and categories (Buy, Rent).
    - [ ] Implement a `useProperties` hook to retrieve and filter mock data.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Foundation & Mock Data' (Protocol in workflow.md) (2eb50d0)

## Phase 2: UI Shell & Global Components [checkpoint: c741388]
- [x] Task: Create Navigation Bar (TDD) (93f3676)
    - [ ] Implement logo, navigation links, and action icons.
- [x] Task: Create Hero & Search Section (TDD) (833db59)
    - [ ] Implement the centered headline with stylized "sanctuary".
    - [ ] Build the Search Bar with icon and "Search" button.
    - [ ] Implement Category Quick-Filter (Pills) for property types.
- [x] Task: Conductor - User Manual Verification 'Phase 2: UI Shell & Global Components' (Protocol in workflow.md) (c741388)

## Phase 3: Property Cards & Listing Grids [checkpoint: 97b729d]
- [x] Task: Implement Property Card components (TDD) (b53ed9c)
    - [ ] Create `FeaturedPropertyCard` for the "Featured Collections" section (large layout).
    - [ ] Create `PropertyCard` for the "New in Market" grid (standard layout).
    - [ ] Ensure `images[0]` is used for the cover.
- [x] Task: Implement Listing Sections (58e3bf6)
    - [ ] Build "Featured Collections" section with title, subtitle, and horizontal list.
    - [ ] Build "New in Market" section with price-first cards, sub-filtering tabs (All/Buy/Rent), and 4-column grid.
- [x] Task: Implement Pagination (TDD) (431189d)
    - [ ] Implement "Load more properties" button with loading state.
- [x] Task: Conductor - User Manual Verification 'Phase 3: Property Cards & Listing Grids' (Protocol in workflow.md) (97b729d)

## Phase 4: Advanced Filtering & Details [checkpoint: 0c6fcea]
- [x] Task: Implement Filter Modal (TDD) (edacfac)
    - [ ] Write tests for filtering logic (price, type, category).
    - [ ] Implement Filter UI using `Dialog`/`Sheet` from shadcn.
- [x] Task: Implement Property Details Page (TDD) (9a5016d)
    - [ ] Write tests for dynamic routing and data fetching.
    - [ ] Implement the Property Details view showing all images in a gallery format.
- [x] Task: Conductor - User Manual Verification 'Phase 4: Advanced Filtering & Details' (Protocol in workflow.md) (174ba72)
