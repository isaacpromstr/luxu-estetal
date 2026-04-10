# Specification: Schedule a Viewing

## Overview
The "Schedule a Viewing" feature enables home seekers to book in-person tours for properties they are interested in. This feature aims to bridge the gap between discovery and transaction by providing a direct way for users to engage with property agents.

## Functional Requirements
- **Entry Point:** A "Schedule a Viewing" button on the Property Details page.
- **Date Selection:** An interactive calendar allowing users to select an available date for the visit.
- **Time Selection:** A selection of available time slots for the chosen date.
- **Agent Message:** An optional text area for users to include special requests or questions for the agent.
- **Backend Persistence:** Store the scheduled viewing data in a `viewings` table in Supabase, linked to the user and the property.
- **Dashboard Integration:** Redirect the user to their dashboard after a successful booking to see their scheduled visits.

## Non-Functional Requirements
- **Responsive Design:** The scheduling interface must be fully responsive and work on mobile devices.
- **Real-time Feedback:** Use loading states and success/error notifications during the booking process.
- **Authentication:** Only authenticated users can schedule a viewing.

## Acceptance Criteria
- [x] Users can navigate to the "Schedule a Viewing" page/modal from a property detail page.
- [x] Users can select a valid future date and an available time slot.
- [x] Users can submit the form with or without an optional message.
- [x] Successful submission creates a record in the Supabase `viewings` table.
- [x] The user is redirected to their dashboard upon success.
- [x] Unauthorized users are prompted to log in before they can schedule a visit.

## Out of Scope
- **Agent Dashboard for Managing Viewings:** (This will be part of the Admin/Agent management track).
- **Email/SMS Notifications:** (Initial implementation will focus on dashboard visibility).
- **Calendar Integration (Google/Outlook):** (Future enhancement).
