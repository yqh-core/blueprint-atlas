#!/usr/bin/env python3
"""Chromium acceptance for the responsive, buyer-first comparison workspace."""
import json
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"

class CSPStaticHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'")
        super().end_headers()

    def log_message(self, format, *args):
        pass

def main() -> None:
    assert (DIST / "compare" / "index.html").is_file()
    assert (DIST / "compare" / "comparison.js").is_file()
    assert (DIST / "compare" / "comparison.json").is_file()
    comparison_data = json.loads((DIST / "compare" / "comparison.json").read_text(encoding="utf-8"))
    expected_package_ids = [str(item["id"]) for item in comparison_data.get("packages", [])]
    assert len(expected_package_ids) == 11, "Comparison must be based on all eleven runnable packages."
    assert len(expected_package_ids) == len(set(expected_package_ids)), "Comparison package IDs must be unique."

    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(CSPStaticHandler, directory=str(DIST)))
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = "http://127.0.0.1:" + str(server.server_port)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        try:
            page = browser.new_page(viewport={"width": 1440, "height": 1000})
            errors, requests = [], []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
            page.on("request", lambda request: requests.append(request.url))
            response = page.goto(base + "/compare/", wait_until="networkidle")
            assert response and response.status == 200
            assert "script-src 'self'" in response.headers.get("content-security-policy", "")
            assert "11" in page.locator(".compare-count").inner_text()
            choices = page.locator("input[data-kit]")
            assert choices.count() == 11
            assert choices.evaluate_all("items => items.map(item => item.dataset.kit)") == expected_package_ids
            assert choices.evaluate_all("items => items.filter(item => item.checked).length") == 0
            assert page.locator("#compare-empty").is_visible(), "No unrelated packages should be preselected."
            assert page.locator("#compare-selection-status").inner_text().startswith("Select two products")
            assert "Select at least two" in page.locator("#compare-difference-status").inner_text()

            # Two-product comparison: summary content and 18 grounded decision factors.
            choices.nth(0).check()
            choices.nth(1).check()
            assert page.locator("input[data-kit]:checked").count() == 2
            assert page.locator("#compare-table tbody tr[data-dimension]").count() == 18
            assert page.locator("#compare-table tbody td[data-product]").count() == 36
            assert page.locator("#compare-table tbody td[data-factor]").count() == 36
            assert page.locator("#compare-summary-grid .compare-summary-card").count() == 2
            assert page.locator(".compare-delivery-profile dt").count() == 18
            for label in [
                "Declared package dependencies",
                "External buyer prerequisites",
                "Production handoff",
                "Ongoing operator ownership",
                "Data handling",
                "Evidence status",
                "Usage rights",
            ]:
                assert page.locator(".compare-delivery-profile dt").filter(has_text=label).count() == 2, label
            assert page.locator(".compare-summary-outcome").count() == 2
            assert page.locator(".compare-summary-artifacts").count() == 2
            assert page.locator(".compare-summary-drivers").count() == 2
            assert page.locator(".compare-summary-handoff").count() == 2
            assert page.locator(".compare-summary-links a").count() == 6
            assert page.locator(".compare-summary-drivers summary").first.inner_text().endswith("external integration cost drivers")
            page.locator(".compare-summary-drivers summary").first.click()
            assert page.locator(".compare-summary-drivers[open] li").count() > 0
            page.locator(".compare-summary-handoff summary").first.click()
            assert page.locator(".compare-summary-handoff[open] li").count() > 0
            assert page.locator(".compare-kit-option label a").count() == 0
            assert page.locator("a.compare-kit-demo").count() == 11

            # Some differences must be countable and reversible.
            diff = page.locator("#compare-differences-only")
            diff.check()
            visible_rows = page.locator("#compare-table tbody tr[data-dimension]:visible").count()
            assert 0 < visible_rows <= 18
            assert page.locator("#compare-difference-status").inner_text().startswith("Showing ")
            diff.uncheck()
            assert page.locator("#compare-table tbody tr[data-dimension]:visible").count() == 18

            # A third genuine alternative can be added; a fourth is rejected.
            choices.nth(2).check()
            assert page.locator("input[data-kit]:checked").count() == 3
            assert page.locator("#compare-table tbody td[data-product]").count() == 54
            choices.nth(3).check()
            assert page.locator("input[data-kit]:checked").count() == 3
            assert not choices.nth(3).is_checked()
            assert page.locator("#compare-selection-status").inner_text().startswith("You can compare up to three")

            # Clear the selections and check the mobile comparison at 390px.
            for choice in page.locator("input[data-kit]:checked").all():
                choice.uncheck()
            assert page.locator("#compare-empty").is_visible()
            assert page.locator("#compare-table-wrap").is_hidden()
            assert page.locator("#compare-summary-grid").is_hidden()
            page.set_viewport_size({"width": 390, "height": 844})
            choices.nth(0).check()
            choices.nth(1).check()
            assert page.locator("#compare-table tbody td[data-product]").count() == 36
            first_cell = page.locator("#compare-table tbody tr[data-dimension] td").first
            assert first_cell.evaluate("(el) => getComputedStyle(el).display") == "grid"
            assert first_cell.get_attribute("data-product")
            assert first_cell.get_attribute("data-factor")
            assert first_cell.get_attribute("aria-label")
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "Comparison page must not overflow horizontally at 390px."
            assert page.locator("#compare-summary-links a").count() == 6

            # The actual renderer must handle zero differences with an accessible empty state.
            page.unroute("**/compare/comparison.json")
            identical = json.loads(json.dumps(comparison_data))
            for row in identical["matrix"]:
                common_value = next((entry["value"] for entry in row["values"]), "Not documented")
                for entry in row["values"]:
                    entry["value"] = common_value
            page.route("**/compare/comparison.json", lambda route: route.fulfill(status=200, content_type="application/json", body=json.dumps(identical)))
            page.reload(wait_until="networkidle")
            choices = page.locator("input[data-kit]")
            choices.nth(0).check()
            choices.nth(1).check()
            page.locator("#compare-differences-only").check()
            assert "0 of 18" in page.locator("#compare-difference-status").inner_text()
            assert page.locator(".compare-zero-differences").is_visible()

            # The all-different case must report all eighteen rows without a stale count.
            page.unroute("**/compare/comparison.json")
            distinct = json.loads(json.dumps(comparison_data))
            for row in distinct["matrix"]:
                for entry in row["values"]:
                    entry["value"] = entry["value"] + " — " + entry["id"]
            page.route("**/compare/comparison.json", lambda route: route.fulfill(status=200, content_type="application/json", body=json.dumps(distinct)))
            page.reload(wait_until="networkidle")
            choices = page.locator("input[data-kit]")
            choices.nth(0).focus()
            choices.nth(0).press("Space")
            choices.nth(1).focus()
            choices.nth(1).press("Space")
            assert page.locator("input[data-kit]:checked").count() == 2
            page.locator("#compare-differences-only").check()
            assert "18 of 18" in page.locator("#compare-difference-status").inner_text()
            assert page.locator("#compare-table tbody tr[data-dimension]:visible").count() == 18

            assert all(url.startswith(base) for url in requests), "Unexpected third-party request during comparison rendering."
            assert not errors, "; ".join(errors)
        finally:
            browser.close()
            server.shutdown()
            server.server_close()
            thread.join(timeout=2)

if __name__ == "__main__":
    main()
