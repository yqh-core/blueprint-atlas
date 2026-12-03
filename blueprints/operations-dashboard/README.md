# Northstar Operations Dashboard

A decision-oriented admin dashboard starter for engineering and operations teams. It demonstrates how to scan service health, interpret performance trends, triage incidents and export operational records.

## Run locally
From this folder run `python -m http.server 8080` and open `http://127.0.0.1:8080`.

## Included workflows
- Operations overview with availability, p95 latency, open incidents and request volume.
- Time-range selector that updates the sample KPI and traffic chart.
- Service-health summary and recent activity feed.
- Searchable incident tables with severity and status filters.
- Incident detail drawer with local acknowledgement state and timeline.
- Report views and CSV export for incidents, activity and performance.
- Command palette (Ctrl/Cmd+K), light/dark theme and responsive mobile navigation.

## Data and security boundaries
All metrics, services, incidents, users and activity are deterministic fictional sample data. There is no authentication, RBAC, database, monitoring integration, alert delivery, API, audit log or server-side mutation. Acknowledgements and preferences exist only in the current browser session. Do not treat the sample status as a real service-health signal.

## Before production
Connect authenticated server-side data adapters, define metric semantics and time zones, enforce tenant isolation and role-based permissions on the server, add audit logging and alert ownership, validate exports, and implement loading, stale-data and service-error states against real APIs.
