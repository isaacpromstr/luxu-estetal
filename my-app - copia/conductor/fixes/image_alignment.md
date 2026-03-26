# Plan: Align UI with Reference Image

This plan aims to fix the visual discrepancies between the current implementation and the reference image `prd/resources/home_discover_screen/screen.png`.

## 1. Theme and Colors
- Update `--primary` color in `globals.css` to a teal/dark green matching the "Search" button in the image.
- **Color Target:** Approximately `#0D685C` (Teal).
- OKLCH: `oklch(0.435 0.101 174.45)`

## 2. Navbar Refinement
- Ensure "Buy" link has a solid teal underline.
- Check font weights and spacing to match the clean look of the image.

## 3. Hero Section Refinement
- Update "sanctuary" underline to be a solid line with a slight offset, matching the image.
- Adjust Search Bar: Ensure the "Search" button has the new teal background and correct rounding.
- Quick filters: Ensure "All" pill has the correct dark background and others have subtle borders.

## 4. Property Card Refinement (Standard/New in Market)
- **Layout Change:**
    - Badge "FOR SALE" / "FOR RENT" should be positioned at the bottom left or top left of the image (Image shows bottom left for "New in Market").
    - Price should be prominently displayed *above* the property title.
    - Price font size should be increased and bold.
    - Title and Location should be slightly smaller/secondary to the price.
    - Ensure icons (Bed, Bath, Area) match the Lucide icons and spacing in the image.
- **Heart Icon:** Ensure it's inside a white circular button on the top right of the image.

## 5. Featured Property Card Refinement
- Ensure the layout is a clean 2-column grid.
- Price should be on the right side of the card content area.
- Title and Location on the left.
- Badge "EXCLUSIVE" / "NEW ARRIVAL" on the top left of the image.

## 6. Verification
- Run `npm run build` to ensure no regressions.
- Visual check (manual) against the image.

## Tasks
- [x] Update `globals.css` with new teal primary color.
- [x] Update `components/Navbar.tsx` styling.
- [x] Update `components/Hero.tsx` styling.
- [x] Update `components/PropertyCard.tsx` (both `PropertyCard` and `FeaturedPropertyCard`).
- [x] Update `components/PropertyListing.tsx` if needed for spacing/layout.
