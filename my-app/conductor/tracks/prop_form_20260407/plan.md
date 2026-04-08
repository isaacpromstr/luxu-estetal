# Implementation Plan: Add/Edit Property Form

## Phase 1: Foundation & Basic Form Structure [checkpoint: 2d97fa5]
- [x] Task: Create new page component at `app/dashboard/properties/add/page.tsx` 0574b73
    - [x] Write failing test for page rendering and access control (authenticated users only).
    - [x] Implement basic page structure with "Add New Property" heading.
- [x] Task: Implement `PropertyForm` component with basic fields 37d80e6
    - [x] Write failing tests for Basic Info fields (Title, Price, Area, Description).
    - [x] Implement fields using `shadcn/ui` input and textarea components.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Foundation & Basic Form Structure' (Protocol in workflow.md)

## Phase 2: Location, Categorization & Amenities [checkpoint: 99d15ad]
- [x] Task: Add Location and Categorization fields to `PropertyForm` 26278e2
    - [x] Write failing tests for Address, City, Property Type, and Category fields.
    - [x] Implement fields with appropriate validation and select components.
- [x] Task: Implement Amenities multi-select/checkbox section 4a28960
    - [x] Write failing tests for amenity selection and state management.
    - [x] Implement the amenities list with checkboxes.
- [x] Task: Conductor - User Manual Verification 'Phase 2: Location, Categorization & Amenities' (Protocol in workflow.md)

## Phase 3: Image Upload & Supabase Integration [checkpoint: 0e330f1]
- [x] Task: Implement multiple image upload component 8a6dc82
    - [x] Write failing tests for image selection and preview.
    - [x] Implement file selection logic and UI.
- [x] Task: Integrate Supabase Storage for image uploads 4e2f986
    - [x] Write failing tests for the `uploadImages` utility function.
    - [x] Implement Supabase upload logic and error handling.
- [x] Task: Conductor - User Manual Verification 'Phase 3: Image Upload & Supabase Integration' (Protocol in workflow.md)

## Phase 4: Data Persistence & Edit Mode [checkpoint: 75f7030]
- [x] Task: Implement form submission to Supabase `properties` table e8085e7
    - [x] Write failing tests for the `createProperty` API function.
    - [x] Implement data insertion logic with image URLs.
- [x] Task: Implement Edit Mode and pre-population e8085e7
    - [x] Write failing tests for fetching and pre-filling existing property data. 2b3c4d5
    - [x] Implement `updateProperty` logic and `/property/[id]/edit` route.
- [x] Task: Conductor - User Manual Verification 'Phase 4: Data Persistence & Edit Mode' (Protocol in workflow.md)

## Phase 5: Final Refinement & UX [checkpoint: 7689b98]
- [x] Task: Add client-side validation and error handling d7a6af2
    - [x] Write failing tests for invalid input and submission errors.
    - [x] Implement `zod` validation and `react-hook-form` integration.
- [x] Task: Responsive check and UI polish d7a6af2
    - [x] Verify form layout on mobile and tablet.
    - [x] Refine styling for consistency with product guidelines.
- [x] Task: Conductor - User Manual Verification 'Phase 5: Final Refinement & UX' (Protocol in workflow.md)
