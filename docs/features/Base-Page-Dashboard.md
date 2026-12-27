# Feature: Base Page and Dashboard

**Status:** done

## Why

Initial build of the page and application

## Acceptance criteria

- [x] When user navigates the page they reach the default page. This has 2 role to select from and a button to navigate to the dasbhoard page. There is a username assigned with the role that displays so which is picked is known.
- [x] Edge case: User can press login and global state recognizes the users role. 
- [x] When the user presses logout, the selected user is cleared and they return to the landing page.

## Out of scope

- Over adding unnecessary bloat or other flows to the application

## Tasks

Each one is small enough to review in one sitting and leaves the app working.

- [x] 1. Clean up base page to display the landing page.
- [x] 2. Use a clean layout/format for the application
- [x] 3. Add the role for two different users, one for submitting request other for approving
- [x] 4. Drop down for selecting and display on dashboard
- [x] 5. Add a logout button that returns the user to the landing page

## Decisions

- Usernames are "User" followed by the role ("User Submitter", "User Approver"): simple placeholders, no real accounts.
- Selected user is kept in memory only: a refresh clears it and returns to the landing page.
- User is selected only on the landing page: the dashboard displays the user but does not switch it.
- Plain CSS instead of a UI library: two small pages don't need the extra dependency.
- Session stores the whole user, not just the role: the name and role always stay together.
- Pressing login without picking a user shows a message and stays on the landing page.
- A route guard protects the dashboard: it runs before the page loads and future pages can reuse it.
- Logout is in the shared header, shown only when a user is selected: every future page gets it too.
