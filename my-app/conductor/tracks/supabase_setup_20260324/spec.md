# Specification: Supabase Integration & Property Schema

## Overview
This track focuses on establishing the core data infrastructure for the LuxeEstate platform. It involves connecting the Next.js application to Supabase, configuring the database schema to support advanced property listings, and seeding the database with initial data derived from the design resources.

## Goals
- Connect Next.js to Supabase using the "App Framework" method.
- Implement a robust PostgreSQL schema for property listings.
- Support multi-image properties (min 5 images) using Supabase Storage.
- Include geolocation and flexible amenities data.
- Enable SEO-friendly navigation via unique SLUGs.
- Seed the database with mock data based on existing PRD resources.

## Functional Requirements

### 1. Database Schema (`properties` table)
| Column | Type | Description |
| --- | --- | --- |
| `id` | `uuid` | Primary key, auto-generated. |
| `created_at` | `timestamptz` | Record creation timestamp. |
| `updated_at` | `timestamptz` | Record update timestamp. |
| `title` | `text` | Property name/title. |
| `slug` | `text` | Unique identifier for SEO-friendly URLs. |
| `description` | `text` | Detailed property description. |
| `price` | `numeric` | Listed price or monthly rent. |
| `type` | `text` | Property category (House, Apartment, Villa, Penthouse). |
| `status` | `text` | Listing status (FOR SALE, FOR RENT). |
| `address` | `text` | Full street address. |
| `city` | `text` | City name. |
| `state` | `text` | State/Province name. |
| `latitude` | `numeric` | Geographic latitude for map placement. |
| `longitude` | `numeric` | Geographic longitude for map placement. |
| `beds` | `integer` | Number of bedrooms. |
| `baths` | `numeric` | Number of bathrooms (supports half-baths). |
| `sqft` | `numeric` | Property size in square meters/feet. |
| `images` | `text[]` | Array of paths to images in Supabase Storage. |
| `amenities` | `jsonb` | Flexible array of amenity strings (e.g., ["Pool", "Gym"]). |
| `featured` | `boolean` | Flag for highlighted listings. |

### 2. Supabase Storage
- Create a public bucket named `property-images`.
- Organise images by property ID or slug.
- Ensure each seeded property has at least 5 associated images.

### 3. Connection & Tools
- Utilize `.env.local` for Supabase credentials (URL, Service Role Key, etc.).
- Link Supabase CLI/MCP using the project's local configuration.
- Use `supabase-js` client for data fetching in Next.js.

### 4. Data Seeding
- Create a migration file that populates the `properties` table with at least 25 featured listings.
- Mock listings must use real-world-like data based on `prd/resources/`.

## Non-Functional Requirements
- **Performance:** Optimized queries for listing and detail views.
- **Scalability:** JSONB for amenities allows for future expansion without schema changes.
- **SEO:** Unique slugs are mandatory for all properties.

## Acceptance Criteria
- [ ] Next.js app successfully connects to Supabase.
- [ ] Database schema is applied via migrations.
- [ ] Supabase Storage bucket is created and accessible.
- [ ] Mock data is seeded with at least 5 images and geolocation for each property.
- [ ] A test script verifies that properties can be retrieved by slug.

## Out of Scope
- User authentication (to be handled in a separate track).
- Property management dashboard (WinUI 3 integration will come later).
- Real-time chat or visit scheduling logic (infrastructure only).
