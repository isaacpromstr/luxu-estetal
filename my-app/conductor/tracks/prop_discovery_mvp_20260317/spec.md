# Specification: Implement Property Discovery MVP (Web)

## Overview
This track focuses on building the core property discovery features for the Next.js web application. It aims to deliver a functional MVP where users can search for properties, apply filters, and view property details, following the design provided in `prd/resources/home_discover_screen/screen.png`.

## Objectives
- Implement a responsive search interface with category quick-filters.
- Provide advanced filtering options (price, location, property type).
- Create a detailed property view page supporting multiple images.
- Ensure high test coverage and mobile responsiveness.
- Deliver a visually polished UI using `shadcn/ui` and Tailwind CSS 4.

## UI Layout Sections
Based on the design analysis, the home discovery screen includes:
- **Navigation Bar**: Brand logo ("LuxeEstate"), navigation links ("Buy", "Rent", "Sell", "Saved Homes"), and user actions (Search, Notifications, Profile).
- **Hero & Global Search**: Centered headline ("Find your sanctuary."), search bar with magnifying glass icon and "Search" button, category quick-filters (Pills: "All", "House", "Apartment", "Villa", "Penthouse"), and an advanced "Filters" trigger button.
- **Featured Collections**: Section for high-priority properties with a 2-column large horizontal card layout. Includes a section subtitle and a "View all" link.
- **New in Market**: Grid-based section (4-column layout) for recent listings with sub-filtering tabs (All/Buy/Rent). Includes a section subtitle.
- **Pagination**: "Load more properties" centered button at the bottom.

## Functional Requirements
- **Search Bar:** Users can search for properties by location or keywords.
- **Category Quick-Filters:** Instant filtering by property type (House, Apartment, etc.).
- **Filters:** Advanced filtering by price range, number of bedrooms/bathrooms, and property type via a modal/sidebar.
- **Property Listing:** Display a grid of property cards with:
    - Cover image (first image from the `images` array).
    - Status badges (e.g., "EXCLUSIVE", "NEW ARRIVAL", "FOR SALE", "FOR RENT").
    - Price, title, location, and key stats (beds, baths, area).
    - Favorite (heart) icon toggle.
- **Property Details:** A dedicated page for each property showing full details, all images from the `images` array, and a contact form placeholder.
- **Mock Data Generation:** Generate a minimum of **25 properties** with realistic data to validate filtering and pagination.

## Technical Requirements
- **Frontend:** Next.js 16 (App Router), React 19, TypeScript.
- **Styling:** Tailwind CSS 4 & `shadcn/ui`.
- **Testing:** Vitest or Jest for unit/integration tests (aiming for >80% coverage).
- **Data Model**:
    ```typescript
    interface Property {
      id: string;
      title: string;
      location: string;
      price: number;
      priceDisplay: string; // e.g., "$5,250,000" or "$3,200/mo"
      type: 'House' | 'Apartment' | 'Villa' | 'Penthouse';
      category: 'Buy' | 'Rent';
      beds: number;
      baths: number;
      area: number; // in sqft or m2
      images: string[]; // At least 3-5 images per property
      badges: string[]; // ["EXCLUSIVE", "NEW ARRIVAL", etc.]
      isFavorite: boolean;
    }
    ```

## Acceptance Criteria
- Users can successfully search and filter properties by category and type.
- The UI strictly follows the sections identified in the design.
- Property cards correctly display the first image as cover.
- Pagination "Load more" correctly loads additional properties from the 25+ mock items.
- All new components have unit tests with >80% coverage.
- The interface is fully responsive on mobile devices.
