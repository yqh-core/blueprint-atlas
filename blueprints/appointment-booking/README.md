# Stillpoint Studio — Appointment Booking

A responsive appointment-booking flow for a small consulting or service business.

## Run locally
From this directory run `python -m http.server 8080`, then open `http://127.0.0.1:8080`.

## Included
- Three service types with duration and fee details.
- Date selection and sample available time slots.
- Browser-local time-zone label.
- Guest name, email and optional context fields.
- Required consent and validation.
- Session summary and local confirmation preview.
- Responsive layout and keyboard-accessible controls.

## Important boundary
Availability is deterministic sample data. The confirmation is only a local preview: no appointment is created, no calendar is checked, no email is sent and no payment is collected. The date/time selection uses the visitor's browser local time zone; it is not a time-zone conversion or conflict-safe reservation.

## Before production
Connect a calendar availability API, store canonical UTC instants plus IANA time-zone identifiers, revalidate slot availability on the server at submission, hold/lock slots atomically, send transactional confirmations and reminders, implement cancellation/reschedule tokens, and add rate limiting, privacy controls and payment handling if required.
