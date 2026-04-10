# Technology Stack: Real Estate Platform

## Desktop Application (WinUI 3)
- **Framework:** WinUI 3 (Windows App SDK 1.x)
- **Runtime:** .NET 10.0
- **Language:** C#
- **UI:** XAML (Extensible Application Markup Language)
- **State Management:** MVVM (Model-View-ViewModel) pattern recommended.
- **Key Dependencies:**
    - `Microsoft.WindowsAppSDK`: Core WinUI 3 functionality.
    - `Microsoft.Web.WebView2`: For rendering web content within the desktop app.
    - `DotNetEnv`: To manage environment variables via `.env` file.

## Web Application (Next.js)
- **Framework:** Next.js 16.1.7 (App Router)
- **Library:** React 19.2.3
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 4.x
- **UI Components:**
    - `shadcn/ui`: A collection of reusable components built with Tailwind CSS and Radix UI.
    - `lucide-react`: Modern icon library for React applications.
    - **Form Management & Validation:**
        - `react-hook-form`: Performance-oriented and extensible forms.
        - `zod`: TypeScript-first schema declaration and validation.
- **Data & Infrastructure:**
    - **Supabase:** Backend-as-a-Service providing PostgreSQL database, authentication, and storage.
    - **Supabase Auth:** OAuth integration (Google, GitHub) with PKCE flow.
    - **Supabase JS Client:** For data fetching and real-time updates.
- **Authorization & RLS:**
    - **Advanced Row Level Security (RLS):** Policies enforced based on user email (Owner) and assigned roles (`admin`, `agent`, etc.) to protect profile data and property management actions.
    - **Role-Based Access Control (RBAC):** Hierarchical permission model implemented across both client-side components and Supabase database policies.
    - **Real-time Status Monitoring:** Integrated account status checks to restrict access for suspended users globally.
- **Architecture:** Server-side rendering (SSR) and Client-side components.
    - **Auth Callbacks:** Server-side Route Handlers for secure session exchange.
    - **Global State:** React Context API for cross-component state synchronization (e.g., Favorites).
