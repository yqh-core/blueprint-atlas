# Build prompt — Appointment booking

Create an original service-booking experience that lets a guest select a service, choose a genuinely available date/time, enter contact details and receive an accurate confirmation.

## Core journey
1. Compare service type, duration, price and host details.
2. Select a date from the bookable window.
3. Display only slots returned by the availability source, in a clearly labelled time zone.
4. Collect the minimum guest information and validate it accessibly.
5. Revalidate availability server-side and create a booking atomically.
6. Show a confirmation with reference, time zone, location/meeting link and reschedule/cancel instructions.

## Production correctness
Use IANA time-zone identifiers and canonical UTC timestamps. Handle daylight-saving transitions, host/guest zone differences, booking buffers, minimum notice, duration, capacity, concurrent requests, expired holds and conflict responses. Never trust a client-side slot list or confirm a booking before server acceptance.

## Acceptance
Test service changes, date navigation, available/unavailable slots, required fields, invalid email, consent, server conflict, success confirmation, cancellation/reschedule boundary, keyboard operation and mobile layout. Mark sample availability clearly when no calendar backend is connected.
