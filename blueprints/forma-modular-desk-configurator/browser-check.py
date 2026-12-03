#!/usr/bin/env python3
"""Self-contained Chromium acceptance for the FORMA Modular Desk Configurator package."""
from __future__ import annotations

import argparse
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


class QuietHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, *_args):
        pass


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=Path("/tmp/forma-configurator-evidence"))
    parser.add_argument("--no-screenshots", action="store_true")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)

    server = ThreadingHTTPServer(("127.0.0.1", 0), QuietHandler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base_url = f"http://127.0.0.1:{server.server_port}"
    errors: list[str] = []
    requests: list[str] = []

    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            context = browser.new_context(viewport={"width": 1440, "height": 1000}, accept_downloads=True)
            page = context.new_page()
            page.add_init_script("""
                Object.defineProperty(navigator, "clipboard", {
                    configurable: true,
                    value: { writeText: async text => { window.__copiedText = text; } }
                });
            """)
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.on("request", lambda request: requests.append(request.url))
            response = page.goto(base_url + "/", wait_until="domcontentloaded", timeout=10000)
            assert response and response.status == 200, "Configurator did not load"
            assert page.title() == "FORMA Modular Desk Configurator"
            assert page.locator("main h1").count() == 1
            for control in ["material", "width", "depth", "frame-type", "frame-finish"]:
                assert page.locator(f'label[for="{control}"]').count() == 1, f"Missing label for {control}"
            assert page.locator("#price-total").inner_text().strip() == "$450.00"
            assert page.locator("#accessory-monitor-arm").is_disabled()
            assert page.locator("#accessory-drawer").is_disabled()

            if not args.no_screenshots:
                page.screenshot(path=args.output / "forma-configurator-desktop.png", full_page=True)

            initial_path = page.locator("#tabletop-surface").get_attribute("d")
            page.locator("#width").select_option("160")
            assert page.locator("#validation").get_attribute("data-state") == "invalid"
            assert "requires a reinforced" in page.locator("#validation").inner_text()
            assert page.locator("#price-total").inner_text() == "Resolve choices"
            assert page.locator("#frame-type").locator('option[value="standard"]').is_disabled()
            page.locator("#frame-type").select_option("reinforced")
            page.locator("#depth").select_option("70")
            page.locator("#material").select_option("walnut")
            page.locator("#frame-finish").select_option("graphite")
            page.locator("#accessory-cable-tray").check()
            page.locator("#accessory-monitor-arm").check()
            page.locator("#accessory-drawer").check()
            assert page.locator("#validation").get_attribute("data-state") == "valid"
            assert page.locator("#price-total").inner_text() == "$1,065.00"
            assert page.locator("#tabletop-surface").get_attribute("fill") == "#6b4939"
            assert page.locator("#tabletop-surface").get_attribute("d") != initial_path
            assert page.locator("#monitor-arm-visual").evaluate("el => getComputedStyle(el).display") == "block"
            assert page.locator("#configuration-reference").inner_text() == "FORMA-160-70-WAL-RF-GR-CTMADR"

            page.locator("#save-config").click()
            assert page.locator(".saved-card").count() == 1
            page.locator("#width").select_option("140")
            page.locator("#depth").select_option("60")
            page.locator("#material").select_option("oak")
            page.locator("#frame-type").select_option("standard")
            page.locator("#frame-finish").select_option("matte-black")
            page.locator("#accessory-cable-tray").uncheck()
            page.locator("#accessory-monitor-arm").uncheck()
            page.locator("#accessory-drawer").uncheck()
            assert page.locator("#validation").get_attribute("data-state") == "valid"
            page.locator("#save-config").click()
            assert page.locator(".saved-card").count() == 2
            assert not page.locator("#comparison-table").is_hidden()
            assert page.locator("#comparison-table tbody tr[data-different='true']").count() >= 1
            assert page.locator("#save-config").is_disabled()

            page.locator("#copy-json").click()
            page.wait_for_function("window.__copiedText !== undefined")
            assert "forma-modular-desk-configurator" in page.evaluate("window.__copiedText")
            with page.expect_download(timeout=10000) as json_info:
                page.locator("#export-json").click()
            assert json_info.value.suggested_filename.endswith(".json")
            with page.expect_download(timeout=10000) as text_info:
                page.locator("#export-summary").click()
            assert text_info.value.suggested_filename.endswith(".txt")

            page.locator("#reset-config").click()
            assert page.locator("#width").input_value() == "120"
            assert page.locator(".saved-card").count() == 2
            page.locator("#material").focus()
            page.keyboard.press("Tab")
            assert page.evaluate("document.activeElement.id") == "width", "Keyboard focus order is not usable"

            page.set_viewport_size({"width": 390, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "Horizontal overflow at 390px"
            if not args.no_screenshots:
                page.screenshot(path=args.output / "forma-configurator-mobile.png", full_page=True)
            assert not [url for url in requests if not url.startswith(base_url) and not url.startswith("blob:")], "Unexpected remote runtime request"
            assert not errors, "Browser page errors: " + "; ".join(errors)
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=2)

    print("FORMA configurator Chromium acceptance passed: rules, pricing, live preview, local compare, exports, keyboard, mobile and no remote runtime requests.")


if __name__ == "__main__":
    main()
