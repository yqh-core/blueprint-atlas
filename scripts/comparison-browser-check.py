#!/usr/bin/env python3
"""Chromium acceptance for the CSP-safe buyer comparison workspace."""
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
    assert expected_package_ids, "Comparison package inventory must not be empty."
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
            choices = page.locator("input[data-kit]")
            assert choices.count() == len(expected_package_ids)
            assert choices.evaluate_all("items => items.map(item => item.dataset.kit)") == expected_package_ids
            assert page.locator("input[data-kit]:checked").count() == 3
            assert page.locator("#compare-table tbody tr[data-dimension]").count() == 18
            assert page.locator("#compare-table tbody tr[data-dimension=\"integration-cost-drivers\"] td[data-product]").count() == 3
            assert page.locator("#compare-summary-grid .compare-summary-card").count() == 3
            assert page.locator(".compare-delivery-profile").count() == 3
            assert page.locator(".compare-delivery-profile dt").count() == 24
            assert page.locator(".compare-delivery-profile dt").filter(has_text="Package dependencies").count() == 3
            assert page.locator(".compare-delivery-profile dt").filter(has_text="Buyer prerequisites").count() == 3
            assert page.locator(".compare-delivery-profile dt").filter(has_text="Production integration").count() == 3
            assert page.locator(".compare-delivery-profile dt").filter(has_text="Ongoing ownership").count() == 3
            assert page.locator(".compare-delivery-profile dt").filter(has_text="Data handling").count() == 3
            assert page.locator(".compare-delivery-profile dt").filter(has_text="Evidence status").count() == 3
            assert page.locator(".compare-delivery-profile dt").filter(has_text="Usage rights").count() == 3
            assert page.locator(".compare-summary-handoff").count() == 3
            assert page.locator(".compare-summary-handoff summary").first.inner_text().endswith("production integration tasks")
            page.locator(".compare-summary-handoff summary").first.click()
            assert page.locator(".compare-summary-handoff[open] li").count() > 0
            assert page.locator(".compare-kit-option label a").count() == 0
            assert page.locator("a.compare-kit-demo").count() == len(expected_package_ids)
            assert page.locator("#compare-table tbody td[data-product]").count() == 54
            diff = page.locator("#compare-differences-only")
            all_rows = page.locator("#compare-table tbody tr[data-dimension]").count()
            diff.check()
            visible_rows = page.locator("#compare-table tbody tr[data-dimension]:visible").count()
            assert 0 < visible_rows < all_rows
            diff.uncheck()
            assert page.locator("#compare-table tbody tr[data-dimension]:visible").count() == all_rows
            choices.nth(0).uncheck()
            choices.nth(3).check()
            assert page.locator("input[data-kit]:checked").count() == 3
            assert page.locator("#compare-table thead th").count() == 4
            rejected = choices.nth(4)
            assert not rejected.is_checked()
            rejected.click()
            assert not rejected.is_checked()
            assert page.locator("input[data-kit]:checked").count() == 3
            page.locator("input[data-kit]:checked").nth(0).uncheck()
            page.locator("input[data-kit]:checked").nth(0).uncheck()
            assert page.locator("#compare-empty").is_visible()
            assert page.locator("#compare-table-wrap").is_hidden()
            assert page.locator("#compare-summary-grid").is_hidden()
            page.set_viewport_size({"width": 390, "height": 844})
            choices.nth(0).check()
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            assert page.locator("#compare-table tbody td").first.evaluate("(el) => getComputedStyle(el).display") == "grid"
            assert page.locator("#compare-table tbody td").first.get_attribute("data-product")
            assert all(url.startswith(base) for url in requests)
            assert not errors, "; ".join(errors)
        finally:
            browser.close()
            server.shutdown()
            server.server_close()
            thread.join(timeout=2)

if __name__ == "__main__":
    main()
