# Specification: Implement Property Details Screen

## Overview
Implement the "Property Details Screen" based on the provided design assets (`code.html` and `screen.png`). This screen serves as the detailed view for a specific property listing, providing potential buyers/renters with comprehensive information including images, agent details, location, and amenities.

## Functional Requirements

### 1. Data Fetching & State
- **Source:** Fetch property data from a real API endpoint (e.g., Supabase/Next.js API route).
- **Loading State:** Display a skeleton loader or spinner while data is being fetched.
- **Error State:** Display a user-friendly error message if the property cannot be found or the API fails.

### 2. UI Components
- **Image Gallery:**
  - comprehensive main image display.
  - "View All Photos" button (can be a placeholder action for MVP).
  - Horizontal scrollable strip of thumbnail images.
- **Property Information:**
  - Display price, address, and key statistics (Beds, Baths, SqFt, Garage).
  - "About this home" text section with a "Read more" toggle for long descriptions.
- **Agent Info & Actions:**
  - Display agent avatar, name, and "Top Rated Agent" badge.
  - Action buttons: "Schedule Visit" and "Contact Agent".
  - Contact icons: Chat and Call.
- **Amenities:**
  - Grid layout displaying available amenities (e.g., Smart Home, Pool, Heating).
- **Map View:**
  - Embed a Google Maps (or similar) view showing the property location.
  - Include a "View on Map" button.

### 3. Routing
- **URL Structure:** Use Next.js dynamic routing: `/property/[id]`.
- **Navigation:** Ensure the page correctly reads the `id` parameter from the URL to fetch the corresponding property data.

## Non-Functional Requirements
- **Responsive Design:** Ensure the layout adapts seamlessly to mobile, tablet, and desktop screens (using Tailwind CSS).
- **Performance:** Optimize image loading (use Next.js `<Image>` component).
- **Accessibility:** Ensure all interactive elements are keyboard accessible and have proper ARIA labels.

## Out of Scope
- **Mortgage Calculator:** The "Estimated Payment" section will be static or omitted for this MVP.
- **Real-time Chat/Call:** The contact buttons will be mock actions or `mailto:`/`tel:` links.
