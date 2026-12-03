# Build prompt — Operations analytics dashboard

Build an original, responsive authenticated admin workspace for operations and engineering teams. This is an in-product control surface, not a marketing landing page.

## Primary operator journey
1. Open an overview and understand current service health.
2. Compare metric trends over a defined time range.
3. Identify an incident or degraded service.
4. Drill into impact, ownership and event timeline.
5. Acknowledge or assign work with an auditable server-side mutation.
6. Filter operational records and export a scoped report.

## Interface requirements
Use a persistent desktop sidebar, compact top bar, clear workspace identity, dense-but-legible KPI cards, trend charts with definitions, service status, searchable/filterable tables, useful empty states and a mobile off-canvas navigation pattern. Use status labels and icons in addition to color. Preserve table context when opening record details.

## Data and architecture
Separate typed domain records from presentation. Keep metrics, incidents, service health and activity behind data adapters. Define units, aggregation windows, timezone, freshness and comparison baselines. Never treat browser-side state as authoritative for access control or incident mutation.

## Production requirements
Implement authentication, tenant isolation, RBAC, server-side validation, audit trail, pagination, export permissions, stale/error/loading states, alert routing and monitoring-source adapters. Document data retention and sensitive fields.

## Acceptance
Test date range updates, table search/filter/sort, record details, acknowledgement state, CSV export, command palette, theme switch, keyboard navigation and responsive overflow. Clearly separate deterministic demo data from live operational evidence.
