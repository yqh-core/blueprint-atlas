from pathlib import Path
import argparse
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--output", type=Path, default=Path("/tmp/operations-dashboard-evidence"))
args = parser.parse_args()
args.output.mkdir(parents=True, exist_ok=True)
root = Path(__file__).resolve().parent

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
    page = browser.new_page(viewport={"width": 1440, "height": 1000})
    page_errors = []
    external_requests = []
    page.on("pageerror", lambda error: page_errors.append(str(error)))
    page.on("request", lambda request: external_requests.append(request.url)
            if not request.url.startswith(("file://", "data:")) else None)

    page.goto((root / "index.html").as_uri(), wait_until="domcontentloaded")
    page.screenshot(path=str(args.output / "operations-dashboard-preview-desktop.png"), full_page=False)
    assert page.locator("#metrics .metric-card").count() == 4, "overview should show four KPI cards"
    assert page.locator("#incident-rows tr").count() == 6, "overview should show six sample incidents"
    assert page.locator("#service-list .health-pill.degraded").inner_text() == "Degraded", "degraded service must not be styled as operational"

    page.locator("#range").select_option("7")
    assert page.locator("#availability").inner_text() == "99.97%", "range selector should update KPI values"
    page.locator("#incident-search").fill("billing")
    assert page.locator("#incident-rows tr").count() == 1, "incident search should narrow the table"
    page.locator("#incident-search").fill("")
    page.locator("#severity-filter").select_option("critical")
    assert "No incidents" in page.locator("#incident-rows").inner_text(), "empty filter state should be explained"
    page.locator("#severity-filter").select_option("all")

    first_incident = page.locator("#incident-rows [data-incident]").first
    first_incident.focus()
    page.keyboard.press("Enter")
    assert page.locator("#incident-drawer").get_attribute("aria-hidden") == "false", "Enter should open incident details"
    assert page.locator("#incident-drawer").get_attribute("role") == "dialog", "incident detail should expose dialog semantics"
    page.locator("#acknowledge").click()
    assert page.locator("#acknowledge").inner_text() == "Acknowledged", "local acknowledgement should update"
    page.keyboard.press("Escape")
    assert page.locator("#incident-drawer").get_attribute("aria-hidden") == "true", "Escape should close incident details"
    assert page.evaluate("document.activeElement.dataset.incident") == "INC-2048", "focus should return to the incident row"

    page.locator("#command-open").click()
    page.locator("#command-input").fill("reports")
    assert page.locator("#command-results button:not([hidden])").count() == 1, "command palette should filter actions"
    page.locator("#command-results [data-command='reports']").click()
    assert page.locator("#view-reports").is_visible(), "command palette should navigate to reports"
    page.locator("#theme-toggle").click()
    assert page.locator("body").get_attribute("data-theme") == "dark", "theme toggle should switch to dark mode"
    page.locator("#export-report").click()
    assert page.locator("#toast").inner_text() == "CSV export prepared", "report export should provide feedback"
    page.locator("#profile").click()
    assert page.locator("#view-settings").is_visible(), "profile action should open workspace settings"
    page.screenshot(path=str(args.output / "operations-dashboard-desktop.png"), full_page=True)

    mobile = browser.new_page(viewport={"width": 390, "height": 844})
    mobile.goto((root / "index.html").as_uri(), wait_until="domcontentloaded")
    mobile.screenshot(path=str(args.output / "operations-dashboard-preview-mobile.png"), full_page=False)
    mobile.locator("#mobile-menu").click()
    assert "open" in mobile.locator("#sidebar").get_attribute("class"), "mobile menu should open the sidebar"
    mobile.locator("#mobile-scrim").click()
    assert "open" not in mobile.locator("#sidebar").get_attribute("class"), "mobile scrim should close the sidebar"
    assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "mobile layout must not overflow horizontally"
    mobile.screenshot(path=str(args.output / "operations-dashboard-mobile.png"), full_page=True)

    assert not page_errors, f"uncaught browser errors: {page_errors}"
    assert not external_requests, f"unexpected external requests: {external_requests}"
    browser.close()

print("Operations dashboard Chromium acceptance passed: metrics, filters, keyboard incident drilldown, focus return, acknowledgement, command palette, theme, CSV export, profile navigation and mobile layout.")
