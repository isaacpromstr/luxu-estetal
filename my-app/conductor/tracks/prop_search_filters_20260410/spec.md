# Track: Functional Property Search Filters

## Overview
Functional integration of the property search filters located on the home page. The existing UI (Hero search, category buttons, and FilterModal) will be adapted to dynamically filter the property list displayed in `PropertyListing`.

## Functional Requirements
- **Global Filter State**: Implement a `FilterContext` to manage search queries, property categories, and modal filters across the Home page.
- **Real-time Updates**: Sync all UI elements (search input, categories, modal) with the property listing, applying filters in real-time with a debounced effect.
- **Filter Categories**:
    - **Standard**: Price Range, Bedrooms, Property Type (House, Apartment, etc.).
    - **Advanced**: School Districts (proximity/rating), Transit Scores, Specific Amenities (Pool, Gym, Parking, etc.), and Building Age/Status (Year built, Renovated).
- **Integration**: Update `useProperties` hook and `PropertyListing` component to handle active filters.

## Non-Functional Requirements
- **Performance**: Use debounced state updates to prevent excessive re-renders or API calls during filter interaction.
- **Maintainability**: Centralize filtering logic to ensure consistency between different UI entry points.

## Acceptance Criteria
- [ ] Changing any filter in the Modal immediately (after debounce) filters the property grid.
- [ ] Selecting a category button (e.g., 'Villa') in the Hero section filters the grid.
- [ ] Typing in the Search bar filters the results by location/address.
- [ ] Resetting filters restores the full property list.
- [ ] The Modal includes new sections for Advanced Filters (Schools, Transit, Amenities, Age).

## Out of Scope
- Server-side filtering (filtering will be done client-side for now).
- Persistent filters in URL/localStorage (unless requested later).
