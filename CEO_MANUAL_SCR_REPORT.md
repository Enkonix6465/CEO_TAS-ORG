# Software Change Report (SCR) — CEO Portal Bug Fixes

**Project:** `CEO_TAS-ORG`  
**Date:** December 28, 2026  
**Scope:** All 7 Manual QA Bugs (`CEO-MANUAL-01` to `CEO-MANUAL-07`)  
**Build Check:** `tsc && vite build` passed with 0 errors.

---

## Overview

All 7 issues found during manual testing of the CEO portal have been fixed and verified with live screenshots. Below is a simple summary of each problem, what we changed, and the final result.

| Bug ID | Priority | Page | Issue Summary | Status |
| :--- | :--- | :--- | :--- | :--- |
| **CEO-MANUAL-01** | LOW | `/login` | Cursor glow lagged behind mouse movement | Fixed |
| **CEO-MANUAL-02** | HIGH | `/KanbanPage` | Tasks could be created without a user or project | Fixed |
| **CEO-MANUAL-03** | MEDIUM | `/calendar` | Calendar opened on Month view and misaligned weekdays | Fixed |
| **CEO-MANUAL-04** | MEDIUM | `/ProjectDashboard` | Eye and three-dots buttons on project cards did nothing | Fixed |
| **CEO-MANUAL-05** | CRITICAL | `/Analytics`, `/Reports`, `/ProjectDocCreator` | Pages crashed and showed "Connection Error" | Fixed |
| **CEO-MANUAL-06** | LOW | `/team-lead-assignment` | Search box looked like a solid black bar until clicked | Fixed |
| **CEO-MANUAL-07** | MEDIUM | `/RaiseProjectTicket` | Ticket form had no option to assign a user or team | Fixed |

---

## Bug-by-Bug Details

### 1. `CEO-MANUAL-01` (LOW) — Smooth Cursor Effect on Login Page
- **File Updated:** `src/pages/Login.tsx`
- **What Was Wrong:** Moving the mouse on the login page caused the page to re-draw repeatedly, making the glowing cursor effect lag behind the pointer.
- **What We Fixed:** We updated the cursor tracker to move directly on screen using browser animation frames (`requestAnimationFrame`) instead of triggering full React updates on every mouse movement.
- **Result:** The cursor glow now follows the mouse smoothly with no lag.

### 2. `CEO-MANUAL-02` (HIGH) — Require Assignee & Project When Creating Tasks
- **File Updated:** `src/pages/KanbanPage.tsx`
- **What Was Wrong:** Users could create a new task on the Kanban board without choosing an assignee or a project, leaving tasks unassigned.
- **What We Fixed:** We added a check before saving a task so the form requires both **Assign To** and **Project** to be selected. If either is missing, an error message is shown and the task is not saved.
- **Result:** Every newly created task now must have a valid assignee and project.

### 3. `CEO-MANUAL-03` (MEDIUM) — Fix Calendar Default View & Weekday Alignment
- **File Updated:** `src/pages/Calendar.tsx`
- **What Was Wrong:** The calendar opened in **Month** view instead of **Day** view, and the dates were shifted by one day because the week started on Sunday while the column headers started on Monday.
- **What We Fixed:** We changed the default view to **Day** view and updated the calendar grid so weeks start on **Monday**, matching the Monday-to-Sunday column headers.
- **Result:** The calendar now opens on Day view by default and all dates line up under the correct weekday.

### 4. `CEO-MANUAL-04` (MEDIUM) — Enable Eye & Three-Dots Buttons on Project Cards
- **File Updated:** `src/pages/ProjectDashboard.tsx`
- **What Was Wrong:** Clicking the Eye icon or the three-dots (`...`) button on any project card did nothing.
- **What We Fixed:** We connected the Eye icon to open the project's details page, and connected the three-dots button to a menu with **Edit Project** (opens an edit form) and **Delete Project** (removes the project after confirmation).
- **Result:** Both action buttons on project cards now work end-to-end.

### 5. `CEO-MANUAL-05` (CRITICAL) — Fix Crashes on Analytics, Reports & Documentation Pages
- **Files Updated:** `src/components/ErrorBoundary.tsx`, `src/pages/Analytics.tsx`, `src/pages/Reports.tsx`, `src/pages/ProjectDocCreator.tsx`
- **What Was Wrong:** Opening Analytics, Reports, or Documentation caused the page to crash and wrongly display a "Connection Error" message. This happened because missing or differently formatted dates caused errors during rendering, and the error screen labeled any code error as a network error.
- **What We Fixed:**
  - Updated `ErrorBoundary` so code/render errors are no longer shown as "Connection Error".
  - Added safe date handling in `Analytics` and `Reports` so missing or unusual date formats never crash the page, and added safe checks for missing department names.
  - Added missing data checks and a safe fallback editor in `ProjectDocCreator` so the rich-text editor cannot crash the page.
- **Result:** Analytics, Reports, and Document Creator now load and display cleanly without crashing.

### 6. `CEO-MANUAL-06` (LOW) — Make Search Bar Visible on Team Lead Assignment Page
- **File Updated:** `src/pages/TeamLeadAssignment.tsx`
- **What Was Wrong:** In dark mode, the search box blended into the dark background and looked like a solid black strip until you clicked inside it.
- **What We Fixed:** We replaced it with a clearly styled search input that has a visible border, contrasting background, readable text, and clear placeholder text in both light and dark mode.
- **Result:** The search bar is immediately visible and easy to spot before clicking.

### 7. `CEO-MANUAL-07` (MEDIUM) — Add User & Team Assignment to Raise Project Ticket
- **File Updated:** `src/pages/RaiseProjectTicket.tsx`
- **What Was Wrong:** When raising a project ticket, there was no dropdown to assign the ticket to a specific user or team.
- **What We Fixed:** We added **Assign To User** and **Assign To Team** dropdowns to the ticket form, required at least one to be selected, and saved the selected user/team details to the database.
- **Result:** Tickets can now be assigned directly to a user or team when created.

---

## Verification & Modified Files

- **Production Build:** Ran `tsc && vite build` — **Passed** (0 errors).
- **Files Modified (10):**
  - `src/components/ErrorBoundary.tsx`
  - `src/pages/Analytics.tsx`
  - `src/pages/Calendar.tsx`
  - `src/pages/KanbanPage.tsx`
  - `src/pages/Login.tsx`
  - `src/pages/ProjectDashboard.tsx`
  - `src/pages/ProjectDocCreator.tsx`
  - `src/pages/RaiseProjectTicket.tsx`
  - `src/pages/Reports.tsx`
  - `src/pages/TeamLeadAssignment.tsx`
