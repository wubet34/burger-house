# Requirements Document

## Introduction

This feature integrates Supabase as the backend data source for the Burger House café website, replacing all hardcoded demo data in `src/data/content.js` with live data fetched from a Supabase database. It also adds a protected admin page where authenticated administrators can create, edit, and delete menu items (products). The existing React 19 + Vite + Tailwind CSS v4 + react-router-dom v7 stack is preserved, and the multi-language support (English, Amharic, Oromo, Tigrinya) via `LanguageContext` remains fully intact.

## Glossary

- **Admin**: An authenticated Supabase user with the `admin` role who can manage menu items.
- **Admin_Panel**: The protected `/admin` route and its associated UI components.
- **Auth_Guard**: A React component that checks for a valid Supabase session and redirects unauthenticated users to the login page.
- **Menu_Item**: A product record stored in the Supabase `menu_items` table with fields: `id`, `name`, `description`, `price`, `category`, `image`, `is_preview`, `created_at`, `updated_at`.
- **Menu_Service**: The module responsible for all Supabase CRUD operations on `menu_items`.
- **Supabase_Client**: The initialized `@supabase/supabase-js` client configured with the project URL and anon key.
- **Login_Page**: The `/admin/login` route where admins enter their credentials.
- **Category**: A fixed classification for menu items — one of `Burgers`, `Sides`, or `Drinks`.
- **Preview_Item**: A `Menu_Item` where `is_preview = true`, shown in the homepage popular-items section.

---

## Requirements

### Requirement 1: Supabase Client Setup

**User Story:** As a developer, I want a centralized Supabase client instance, so that all parts of the application use the same authenticated connection.

#### Acceptance Criteria

1. THE `Supabase_Client` SHALL be initialized using environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. IF `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` is missing at build time, THEN THE application SHALL fail to start and display a descriptive error message in the browser console.
3. THE `Supabase_Client` SHALL be exported as a singleton from a dedicated module (`src/lib/supabase.js`).
4. THE application SHALL read Supabase credentials exclusively from environment variables and SHALL NOT embed credentials as string literals in source code.

---

### Requirement 2: Menu Items Data from Supabase

**User Story:** As a visitor, I want the menu page to display live menu items fetched from the database, so that I always see the most current offerings.

#### Acceptance Criteria

1. WHEN the Menu page mounts, THE `Menu_Service` SHALL fetch all `Menu_Item` records from Supabase ordered by `category` then `created_at` ascending.
2. WHILE menu items are being fetched, THE Menu page SHALL display a loading skeleton or spinner in place of the item grid.
3. IF the Supabase fetch returns an error, THEN THE Menu page SHALL display a user-facing error message and SHALL NOT render an empty or broken grid.
4. WHEN the fetch completes successfully, THE Menu page SHALL render all returned `Menu_Item` records grouped by `Category`.
5. THE Menu page SHALL NOT import data from `src/data/content.js` for menu items or categories.
6. THE `Menu_Service` SHALL derive the list of active categories dynamically from the fetched `Menu_Item` records rather than from a hardcoded list.

---

### Requirement 3: Homepage Preview Items from Supabase

**User Story:** As a visitor, I want the homepage popular-items section to display live featured items, so that the homepage reflects the admin's current selections.

#### Acceptance Criteria

1. WHEN the Index page mounts, THE `Menu_Service` SHALL fetch all `Menu_Item` records where `is_preview = true` from Supabase.
2. WHILE preview items are being fetched, THE Index page SHALL display a loading skeleton or spinner in place of the preview grid.
3. IF the Supabase fetch returns an error, THEN THE Index page SHALL display a user-facing fallback message in the preview section.
4. WHEN the fetch completes successfully, THE Index page SHALL render the returned preview items in the popular-items section.
5. THE Index page SHALL NOT import `previewItems` from `src/data/content.js`.

---

### Requirement 4: Admin Authentication

**User Story:** As an admin, I want to log in with my email and password, so that I can securely access the admin panel.

#### Acceptance Criteria

1. THE Login_Page SHALL provide an email input field and a password input field.
2. WHEN an admin submits valid credentials, THE `Supabase_Client` SHALL sign the user in via `signInWithPassword` and THE application SHALL redirect the admin to `/admin`.
3. IF the admin submits invalid credentials, THEN THE Login_Page SHALL display a descriptive error message without navigating away.
4. WHILE the sign-in request is in progress, THE Login_Page SHALL disable the submit button to prevent duplicate submissions.
5. THE Login_Page SHALL be accessible at the `/admin/login` route without authentication.
6. WHEN an authenticated admin navigates to `/admin/login`, THE application SHALL redirect them to `/admin` without displaying the login form.

---

### Requirement 5: Protected Admin Route

**User Story:** As an admin, I want unauthenticated users to be blocked from accessing the admin panel, so that only authorized personnel can manage menu items.

#### Acceptance Criteria

1. THE `Auth_Guard` SHALL check for a valid Supabase session before rendering any admin route.
2. WHEN an unauthenticated user navigates to `/admin` or any sub-route, THE `Auth_Guard` SHALL redirect the user to `/admin/login`.
3. WHILE the session check is in progress, THE `Auth_Guard` SHALL display a loading indicator and SHALL NOT render the protected page content.
4. WHEN a valid session is detected, THE `Auth_Guard` SHALL render the requested admin page.
5. THE `Auth_Guard` SHALL re-evaluate the session state whenever the Supabase `onAuthStateChange` event fires.

---

### Requirement 6: Admin Panel — View Menu Items

**User Story:** As an admin, I want to see all menu items in a table or list, so that I can understand what is currently in the database.

#### Acceptance Criteria

1. WHEN the `Admin_Panel` mounts, THE `Menu_Service` SHALL fetch all `Menu_Item` records from Supabase.
2. WHILE menu items are loading, THE `Admin_Panel` SHALL display a loading indicator.
3. IF the fetch returns an error, THEN THE `Admin_Panel` SHALL display an error message with a retry option.
4. WHEN the fetch succeeds, THE `Admin_Panel` SHALL display each `Menu_Item` with its name, category, price, `is_preview` status, and action buttons for edit and delete.
5. THE `Admin_Panel` SHALL provide a clearly labeled button to create a new menu item.
6. THE `Admin_Panel` SHALL display an admin-specific header and a logout button.

---

### Requirement 7: Admin Panel — Create Menu Item

**User Story:** As an admin, I want to add a new menu item, so that new products appear on the website.

#### Acceptance Criteria

1. WHEN the admin clicks the create button, THE `Admin_Panel` SHALL display a form with fields for `name`, `description`, `price`, `category`, `image` URL, and `is_preview` toggle.
2. THE form `category` field SHALL restrict input to the values `Burgers`, `Sides`, and `Drinks`.
3. THE form `price` field SHALL accept only numeric values greater than 0.
4. WHEN the admin submits the form with all required fields filled, THE `Menu_Service` SHALL insert a new `Menu_Item` record into Supabase.
5. WHEN the insert succeeds, THE `Admin_Panel` SHALL display a success notification and refresh the item list.
6. IF the insert fails, THEN THE `Admin_Panel` SHALL display a descriptive error notification and SHALL NOT navigate away from the form.
7. THE form SHALL require `name`, `description`, `price`, and `category` before submission is permitted.

---

### Requirement 8: Admin Panel — Edit Menu Item

**User Story:** As an admin, I want to edit an existing menu item, so that I can correct or update product information.

#### Acceptance Criteria

1. WHEN the admin clicks the edit button for a `Menu_Item`, THE `Admin_Panel` SHALL display the same form as creation, pre-populated with the item's current values.
2. WHEN the admin submits the edit form, THE `Menu_Service` SHALL update the matching `Menu_Item` record in Supabase using the item's `id`.
3. WHEN the update succeeds, THE `Admin_Panel` SHALL display a success notification and refresh the item list.
4. IF the update fails, THEN THE `Admin_Panel` SHALL display a descriptive error notification and SHALL keep the form open with the current values intact.
5. THE edit form SHALL apply the same validation rules as the create form.

---

### Requirement 9: Admin Panel — Delete Menu Item

**User Story:** As an admin, I want to delete a menu item, so that discontinued products are removed from the website.

#### Acceptance Criteria

1. WHEN the admin clicks the delete button for a `Menu_Item`, THE `Admin_Panel` SHALL display a confirmation dialog before proceeding.
2. WHEN the admin confirms deletion, THE `Menu_Service` SHALL delete the matching `Menu_Item` record from Supabase using the item's `id`.
3. WHEN the deletion succeeds, THE `Admin_Panel` SHALL display a success notification and remove the item from the displayed list.
4. IF the deletion fails, THEN THE `Admin_Panel` SHALL display a descriptive error notification and SHALL NOT remove the item from the list.
5. WHEN the admin cancels the confirmation dialog, THE `Admin_Panel` SHALL take no action and close the dialog.

---

### Requirement 10: Admin Logout

**User Story:** As an admin, I want to log out, so that my session is terminated and the admin panel is secured.

#### Acceptance Criteria

1. WHEN the admin clicks the logout button, THE `Supabase_Client` SHALL call `signOut`.
2. WHEN sign-out succeeds, THE application SHALL redirect the user to `/admin/login`.
3. IF sign-out fails, THEN THE `Admin_Panel` SHALL display a descriptive error notification.
4. AFTER logout, WHEN the user navigates to any `/admin` route, THE `Auth_Guard` SHALL redirect the user to `/admin/login`.

---

### Requirement 11: Navbar Admin Link

**User Story:** As an admin, I want an accessible link to the admin panel in the navigation, so that I can reach the admin area without manually entering the URL.

#### Acceptance Criteria

1. THE `Navbar` SHALL include a link to `/admin` that is visible to all users.
2. WHEN an unauthenticated user clicks the admin link, THE `Auth_Guard` SHALL redirect the user to `/admin/login`.

---

### Requirement 12: Static Content Preservation

**User Story:** As a developer, I want non-menu static data (locations, social links, features, stats, team, values) to remain in `src/data/content.js`, so that the migration scope stays focused and the rest of the site is unaffected.

#### Acceptance Criteria

1. THE application SHALL continue to read `locations`, `socialLinks`, `features`, `stats`, `team`, and `values` from `src/data/content.js`.
2. THE `src/data/content.js` file SHALL be updated to remove the `menuItems`, `previewItems`, and `categories` exports after migration.
3. WHEN the `menuItems`, `previewItems`, or `categories` exports are removed from `src/data/content.js`, THE application SHALL NOT have any remaining imports of those exports from that file.
