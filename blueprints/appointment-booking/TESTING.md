# Automated acceptance

Run `python browser-check.py --output /tmp/appointment-booking-evidence` after installing Playwright 1.56.0 and Chromium.

Coverage: service selection updates duration/fee; date selection updates available slots; unavailable slots are disabled; slot selection updates summary; required name/email/consent validation; successful local request preview; explicit no-calendar/no-email boundary; reset flow; desktop/mobile screenshots; 390px horizontal overflow; no external requests or browser page errors.

This validates the local demo only, not calendar conflict handling, real booking creation, payment, email delivery or time-zone correctness across DST.
