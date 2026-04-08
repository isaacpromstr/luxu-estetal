# Specification: Add/Edit Property Form (Track)

## 1. Overview
This track involves creating a centralized "Add/Edit Property Form" for the real estate platform. The form will serve as the primary tool for property owners to create new listings or update existing ones. It will be integrated with Supabase for data persistence and image storage.

## 2. Functional Requirements
- **Creation & Modification:** Support both creating new properties and editing existing ones (pre-populating the form in edit mode).
- **Comprehensive Fields:** Include fields for Basic Info (Title, Price, Area, Description), Location (Address, City, Coordinates), Categorization (Type, Category), and Features (Beds, Baths, Amenities).
- **Amenities Selection:** Provide a checkbox/multi-select list for amenities: Gym, Pool, Spa, Parking, Backyard, Play Area, Smart Home, High-Speed Internet, Heating, AC, and Security System.
- **Image Upload:** Support multiple image uploads, saving them to a dedicated bucket in Supabase Storage and storing the URLs in the database.
- **Client-side Validation:** Ensure all required fields are filled correctly before form submission.
- **Single-page Layout:** A streamlined, single-page form with clear sections for better user experience.

## 3. Non-Functional Requirements
- **Consistency:** Align with the Tailwind CSS 4 styling and shadcn/ui components used in the rest of the application.
- **Responsiveness:** Ensure the form is fully functional and readable on mobile devices.
- **Performance:** Optimize image upload and form submission for speed and reliability.
- **Authentication:** Restrict access to the form to authenticated property owners.

## 4. Acceptance Criteria
- [ ] Users can navigate to the "Add Property" page.
- [ ] Submitting a valid form creates a new property in the `properties` table.
- [ ] Navigating to `/property/[id]/edit` pre-populates the form for modification.
- [ ] Image uploads successfully store files and URLs.
- [ ] Form displays appropriate error messages for invalid input.
- [ ] Amenities are correctly saved and displayed.

## 5. Out of Scope
- Advanced property analytics.
- Real-time collaborative editing.
- Integration with third-party listing services.
