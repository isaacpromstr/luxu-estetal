# GEMINI.md

## Project Overview
This workspace contains a dual-architecture project consisting of a **WinUI 3** application (the primary project) and a **Next.js 16** web application. Although the root directory is named `calculadora`, the WinUI 3 project is identified as `TODO` (see `TODO.csproj`). The project appears to be in its early stages, featuring a "Hello World" counter on the WinUI side and a modern Next.js 16/React 19 setup in the `my-app` subdirectory.

The `prd/` directory contains resources suggesting the project is intended to be a real estate or property management application, with design assets for property details, search filters, and management dashboards.

### Technologies
- **WinUI 3 Application:**
  - **Framework:** WinUI 3 (Windows App SDK 1.x)
  - **Runtime:** .NET 10.0
  - **Language:** C#
  - **UI:** XAML
  - **Dependencies:** `DotNetEnv`, `WebView2`, `Microsoft.WindowsAppSDK`
- **Next.js Application (`my-app/`):**
  - **Framework:** Next.js 16.1.7
  - **Library:** React 19.2.3
  - **Styling:** Tailwind CSS 4
  - **Language:** TypeScript

---

## Architecture

### WinUI 3 (`TODO`)
- **Entry Point:** `App.xaml.cs` handles the application lifecycle, environment loading via `Env.Load()`, and navigation to `MainPage`.
- **UI Layer:** Located in the `Views/` directory. `MainPage.xaml` defines the layout, and `MainPage.xaml.cs` contains the interaction logic.
- **Global Configuration:**
  - `Imports.cs`: Contains `global using` directives for project-wide namespace management (e.g., `TODO.Views`, `DotNetEnv`).
  - `App.xaml`: Defines application-wide resources, brushes (e.g., `PrimaryBrush`), and styles (e.g., `PrimaryAction`).
  - `TODO.csproj`: Manages dependencies and build configurations targeting Win10 19041+.

### Next.js (`my-app`)
- **Directory:** `my-app/`
- **Setup:** Standard Next.js 16 structure with `app/` router, `public/` assets, and Tailwind CSS 4.
- **Purpose:** Likely intended as a web-based component or a companion app to the WinUI desktop application.

---

## Building and Running

### WinUI 3 Application
Use the .NET CLI from the root directory:
- **Build:** `dotnet build`
- **Run:** `dotnet run`
- **Publish:** `dotnet publish -p:PublishProfile=win-x64.pubxml` (or `x86`, `arm64`)

### Next.js Application
Navigate to the `my-app/` directory:
- **Install Dependencies:** `npm install`
- **Run Development Server:** `npm run dev`
- **Build for Production:** `npm run build`
- **Lint:** `npm run lint`

---

## Development Conventions

- **Global Usings:** Use `Imports.cs` for common project-wide `using` statements.
- **Namespaces:** The root namespace for C# is `TODO`. UI components belong in the `TODO.Views` namespace.
- **Styles (WinUI):** Standardized brushes (`PrimaryBrush`, `WhiteBrush`) and styles (`PrimaryAction`, `MyLabel`) are defined in `App.xaml`. Use these to maintain visual consistency.
- **Environment Variables:** Managed via `.env` file and loaded using `DotNetEnv` in `App.xaml.cs`.
- **TypeScript & React:** `my-app` uses TypeScript and React 19. Follow modern Next.js 16 patterns (App Router, Server Components where applicable).

---

## Resources and PRD
The `prd/resources/` directory contains several folders indicating the feature set for a property management platform:
- `home_discover_screen`, `property_details_screen`, `search_filters_screen`
- `property_management_dashboard`, `admin_user_directory_cards`
- `favorites_list_screen`, `schedule_visit_screen`
- `user_profile_screen`, `social_login_and_registration`
- `add_edit_property_form`
