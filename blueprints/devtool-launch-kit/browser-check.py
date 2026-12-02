#!/usr/bin/env python3
"""Browser acceptance checks for the multi-page developer-tool launch kit."""

from __future__ import annotations

import argparse
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, _format: str, *_args: object) -> None:
        return


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=None)
    args = parser.parse_args()

    handler = partial(QuietHandler, directory=str(ROOT))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{server.server_address[1]}/"

    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(headless=True)
            try:
                context = browser.new_context(viewport={"width": 1440, "height": 1000})
                context.add_init_script(
                    """(() => {
                      let copied = "";
                      Object.defineProperty(navigator, "clipboard", {
                        configurable: true,
                        value: { writeText: async value => { copied = value; } }
                      });
                      Object.defineProperty(window, "__getCopiedText", { value: () => copied });
                    })()"""
                )
                page = context.new_page()
                page_errors: list[str] = []
                external_requests: list[str] = []
                page.on("pageerror", lambda error: page_errors.append(str(error)))
                page.on(
                    "request",
                    lambda request: external_requests.append(request.url)
                    if "127.0.0.1" not in request.url and "localhost" not in request.url
                    else None,
                )

                page.goto(base, wait_until="domcontentloaded")
                assert page.title() == "Hookscope — Webhook visibility for developers"
                assert "Your webhooks" in page.locator("h1").inner_text()
                assert page.locator("[data-event]").count() == 3

                if args.output:
                    args.output.mkdir(parents=True, exist_ok=True)
                    page.screenshot(path=str(args.output / "devtool-home-desktop.png"), full_page=True)

                # Select an event and inspect its structured payload.
                page.locator('[data-event="evt_02"]').click()
                assert page.locator("#event-name").inner_text() == "customer.created"
                assert "cus_91QZ" in page.locator("#payload-json").inner_text()
                assert "ok" in page.locator("#event-status-pill").get_attribute("class")

                # Replay is explicitly simulated in the browser.
                page.locator('[data-event="evt_01"]').click()
                page.locator("#replay-event").click()
                assert "Replay simulated successfully" in page.locator("#event-status").inner_text()
                assert page.locator("#event-attempts").inner_text() == "4"
                assert "REPLAYED" in page.locator("#event-status-pill").inner_text()

                # Language tabs change the actual snippet; clipboard is stubbed.
                page.locator('[data-code="python"]').click()
                assert "import requests" in page.locator("#code-sample").inner_text()
                page.locator('[data-code="curl"]').click()
                assert "curl -X POST" in page.locator("#code-sample").inner_text()
                page.locator('[data-code="node"]').click()
                assert "fetch(" in page.locator("#code-sample").inner_text()
                page.locator('[data-copy="code-sample"]').click()
                assert "fetch(" in page.evaluate("window.__getCopiedText()")

                # Pricing switch updates sample values only.
                page.goto(base + "pricing.html", wait_until="domcontentloaded")
                assert "$19" in page.locator(".plan-card.featured .plan-price").inner_text()
                page.locator("#billing-toggle").check()
                assert "$15" in page.locator(".plan-card.featured .plan-price").inner_text()
                page.wait_for_function("document.querySelector('#billing-label')?.textContent.includes('Annual billing')", timeout=3000)
                billing_label = page.locator("#billing-label").text_content() or ""
                assert "annual billing" in billing_label.lower(), f"Expected annual label, got {billing_label!r}"

                # Quickstart copy controls and page navigation.
                page.goto(base + "docs/quickstart.html", wait_until="domcontentloaded")
                assert "first event" in page.locator("h1").inner_text().lower()
                page.locator('[data-copy="install-command"]').click()
                assert "npm install" in page.evaluate("window.__getCopiedText()")

                page.goto(base + "changelog.html", wait_until="domcontentloaded")
                assert "Changelog" in page.title()
                assert page.locator(".changelog-item").count() == 3

                # Responsive navigation and no horizontal overflow.
                page.goto(base, wait_until="domcontentloaded")
                page.set_viewport_size({"width": 390, "height": 844})
                if args.output:
                    page.screenshot(path=str(args.output / "devtool-home-mobile.png"), full_page=True)
                page.locator("#menu-toggle").click()
                assert page.locator("#menu-toggle").get_attribute("aria-expanded") == "true"
                assert "open" in page.locator(".main-nav").get_attribute("class")
                page.locator("#menu-toggle").click()
                assert page.locator("#menu-toggle").get_attribute("aria-expanded") == "false"
                overflow = page.evaluate("""() => [...document.querySelectorAll("body *")]
                  .filter(element => {
                    const rect = element.getBoundingClientRect();
                    return rect.width > 0 && (rect.left < -1 || rect.right > window.innerWidth + 1);
                  })
                  .slice(0, 12)
                  .map(element => ({ tag: element.tagName, className: String(element.className), text: (element.innerText || "").slice(0, 70), right: Math.round(element.getBoundingClientRect().right) }))""")
                assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"Horizontal overflow elements: {overflow}"

                assert not page_errors, f"Unexpected browser errors: {page_errors}"
                assert not external_requests, f"Unexpected external requests: {external_requests}"
                print(
                    f"Hookscope browser checks passed on Chromium {browser.version}: "
                    "four pages, event selection, payload, simulated replay, code tabs, clipboard, "
                    "pricing toggle, quickstart copy, changelog, mobile nav, no overflow, "
                    "no external requests and no page errors."
                )
            finally:
                browser.close()
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=2)


if __name__ == "__main__":
    main()
