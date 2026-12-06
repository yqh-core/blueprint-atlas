#!/usr/bin/env python3
"""CSP-backed browser acceptance for the standalone JSON Workbench package."""

from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


class StaticHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; base-uri 'self'; object-src 'none'; "
            "script-src 'self'; style-src 'self'; img-src 'self' data:; "
            "font-src 'self'; connect-src 'self'; frame-src 'self'",
        )
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def log_message(self, format, *args):
        pass


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=None)
    args = parser.parse_args()
    if args.output:
        args.output.mkdir(parents=True, exist_ok=True)

    server = ThreadingHTTPServer(
        ("127.0.0.1", 0),
        partial(StaticHandler, directory=str(ROOT)),
    )
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{server.server_port}"

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            headless=True,
            args=["--no-sandbox", "--disable-dev-shm-usage"],
        )
        try:
            context = browser.new_context(
                viewport={"width": 1440, "height": 1000},
                permissions=[],
            )
            context.add_init_script(
                """(() => {
                    let copied = "";
                    Object.defineProperty(navigator, "clipboard", {
                      configurable: true,
                      value: { writeText: async value => { copied = value; } }
                    });
                    Object.defineProperty(window, "__getCopiedText", {
                      value: () => copied
                    });
                })()"""
            )
            page = context.new_page()
            page_errors: list[str] = []
            failed_responses: list[str] = []
            requests: list[str] = []
            page.on("pageerror", lambda error: page_errors.append(str(error)))
            page.on("request", lambda request: requests.append(request.url))
            page.on(
                "response",
                lambda response: failed_responses.append(
                    f"{response.status} {response.url}"
                ) if response.status >= 400 else None,
            )
            response = page.goto(base + "/index.html", wait_until="networkidle")
            assert response and response.status == 200
            assert page.title() == "JSON Workbench — Blueprint Atlas"
            assert page.get_by_role("heading", name="Make JSON make sense.").count() == 1
            assert page.locator("#source").count() == 1
            assert page.locator("#result").count() == 1
            assert page.locator('link[rel="stylesheet"][href="./styles.css"]').count() == 1
            assert page.locator('script[src="./app.js"]').count() == 1
            assert page.locator("body").evaluate(
                "el => getComputedStyle(el).backgroundColor"
            ) == "rgb(245, 242, 235)"
            editor_font = page.locator(".editor").evaluate(
                "el => getComputedStyle(el).fontFamily"
            ).lower()
            assert "monospace" in editor_font, "External stylesheet did not style the editor."
            assert page.locator("#sample").is_visible(), "External script did not initialize controls."

            # Sample and format nested JSON.
            page.get_by_role("button", name="Load sample").click()
            sample_text = page.locator("#result").inner_text()
            assert "Blueprint Atlas" in sample_text
            assert '"version"' in sample_text
            assert "JSON formatted successfully" in page.locator("#status").inner_text()

            # Format preserves JSON values and minify removes insignificant whitespace.
            source = '{"nested":{"items":[1,true,null]},"name":"Atlas"}'
            page.locator("#source").fill(source)
            page.get_by_role("button", name="Format JSON").click()
            formatted = page.locator("#result").inner_text()
            assert '"nested"' in formatted and '"name"' in formatted
            assert "\n" in formatted
            page.get_by_role("button", name="Minify").click()
            minified = page.locator("#result").inner_text()
            assert minified == '{"nested":{"items":[1,true,null]},"name":"Atlas"}'
            assert "\n" not in minified

            # Validate must not change the input.
            page.locator("#source").fill(source)
            page.get_by_role("button", name="Validate").click()
            assert page.locator("#result").inner_text() == "Valid JSON"
            assert page.locator("#source").input_value() == source

            # Invalid and empty input report actionable feedback without crashing.
            page.locator("#source").fill('{"broken": }')
            page.get_by_role("button", name="Format JSON").click()
            assert "bad" in page.locator("#status").get_attribute("class")
            assert page.locator("#result").inner_text() == "No result yet."
            page.locator("#source").fill("   ")
            page.get_by_role("button", name="Validate").click()
            assert "add json" in page.locator("#status").inner_text().lower()

            # Copy writes the actual result; clear resets both panes.
            page.locator("#source").fill('{"copy":true}')
            page.get_by_role("button", name="Format JSON").click()
            expected = page.locator("#result").inner_text()
            page.get_by_role("button", name="Copy result").click()
            assert page.evaluate("window.__getCopiedText()") == expected
            assert "copied" in page.locator("#status").inner_text().lower()
            page.get_by_role("button", name="Clear").click()
            assert page.locator("#source").input_value() == ""
            assert "Your formatted JSON" in page.locator("#result").inner_text()

            # Keyboard focus and narrow mobile layout.
            page.keyboard.press("Tab")
            assert page.evaluate("document.activeElement.tagName") in {"BUTTON", "TEXTAREA"}
            page.set_viewport_size({"width": 390, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            assert page.locator(".workspace").evaluate(
                "element => getComputedStyle(element).gridTemplateColumns.split(' ').length === 1"
            )

            if args.output:
                page.get_by_role("button", name="Load sample").click()
                page.get_by_role("button", name="Format JSON").click()
                page.set_viewport_size({"width": 1440, "height": 1000})
                page.screenshot(path=str(args.output / "json-workbench-desktop.png"))
                page.set_viewport_size({"width": 390, "height": 844})
                page.screenshot(path=str(args.output / "json-workbench-mobile.png"))

            external = [url for url in requests if not url.startswith(base + "/")]
            assert not external, f"Unexpected non-local network requests: {external}"
            assert not failed_responses, f"Unexpected failed HTTP responses: {failed_responses}"
            assert not page_errors, f"Unexpected browser errors: {page_errors}"
            print(
                "JSON Workbench CSP browser checks passed: external CSS/JS loaded under "
                "strict same-origin CSP; sample, format, minify, validate, invalid/empty "
                "input, clipboard, clear, keyboard focus, mobile layout, no external "
                "requests and no browser/HTTP errors."
            )
        finally:
            browser.close()
            server.shutdown()
            server.server_close()
            thread.join(timeout=2)


if __name__ == "__main__":
    main()
