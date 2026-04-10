# Product Guide: Real Estate Platform

## Initial Concept
A dual-architecture real estate platform comprising a **WinUI 3** desktop application for administrative and property management tasks, and a **Next.js 16** web application for property discovery and user engagement.

## Vision
To provide a seamless property management and discovery experience across desktop and web, catering to both home seekers and property managers.

## Target Audience
- **Home Seekers:** Individuals looking for properties to buy or rent, focused on property search, favorites, and scheduling visits.
- **Property Managers:** Professionals responsible for managing property listings, user directories, and viewing analytics.

## Core Features
- **Discovery & Listing:** A functional Web MVP with a powerful property search engine, advanced filters (price, type, beds), and comprehensive property detail screens with image galleries and inquiry forms.
- **User Experience:** Personalized user profiles, a comprehensive **Favorites List (Saved Homes)** with filtering and view toggles, and an integrated system for scheduling property visits.
- **Authentication & Registration:**
    - **Social Login:** Secure sign-in using Google and GitHub via Supabase Auth.
    - **Automatic Profiling:** Seamless user registration with automatic profile creation upon first login.
- **Property Management:**
 A dedicated dashboard for property owners to view and manage their own listings, including:
    - **Creation & Modification:** A comprehensive single-page form for adding and editing properties with validation.
    - **Integrated Storage:** Direct integration with Supabase Storage for multiple image uploads and URL management.
    - **Quick Actions:** Easy access to edit and delete actions directly from the owner dashboard.
- **Roles & Account Management:**
    - **Granular Role System:** Multi-tier access control including Owner, Administrator, Agent, Broker, Repairman, and Viewer roles.
    - **Admin User Directory:** A centralized dashboard for platform owners and admins to oversee all registered users, monitor performance metrics (sales, listings), and manage account statuses.
    - **Account Suspension:** Robust safety system allowing administrators to temporarily suspend user access, providing a dedicated support channel for appeals.
    - **Owner-Exclusive Actions:** Critical operations like administrative role assignments and global system overrides are reserved for the platform owner.
- **Dual-Interface Management:**
    - **Web-First (Next.js):** The primary user-facing platform for searching and interacting with listings.
    - **Desktop (WinUI 3):** An administrative tool for property managers to handle backend data and system configurations.

## Architecture & Deployment
- **Web App:** Next.js 16 with React 19, TypeScript, and Tailwind CSS 4.
- **Desktop App:** WinUI 3 with .NET 10.0 and C#, utilizing WebView2 for potential web-content integration.
- **Backend:** Supabase (PostgreSQL, Storage) for centralized data management across platforms.
