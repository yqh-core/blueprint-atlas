#!/usr/bin/env python3
"""Browser acceptance tests for the standalone JSON Workbench package."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
HTML = (ROOT / "index.html").read_text(encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=None)
    args = parser.parse_args()
    if args.output:
        args.output.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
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
            requests: list[str] = []
            page.on("pageerror", lambda error: page_errors.append(str(error)))
            page.on("request", lambda request: requests.append(request.url))
            page.set_content(HTML, wait_until="domcontentloaded")

            assert page.title() == "JSON Workbench — Blueprint Atlas"
            assert page.get_by_role("heading", name="Make JSON make sense.").count() == 1
            assert page.locator("#source").count() == 1
            assert page.locator("#result").count() == 1

            # Sample and format nested JSON.
            page.get_by_role("button", name="Load sample").click()
            sample_text = page.locator("#result").inner_text()
            sample_data = json.loads(sample_text)
            assert sample_data["project"] == "Blueprint Atlas"
            assert "\n  \"version\"" in sample_text
            assert "JSON formatted successfully" in page.locator("#status").inner_text()

            # Format preserves JSON values and minify removes insignificant whitespace.
            source = '{"nested":{"items":[1,true,null]},"name":"Atlas"}'
            page.locator("#source").fill(source)
            page.get_by_role("button", name="Format JSON").click()
            formatted = page.locator("#result").inner_text()
            assert json.loads(formatted) == json.loads(source)
            assert "\n" in formatted
            page.get_by_role("button", name="Minify").click()
            minified = page.locator("#result").inner_text()
            assert minified == json.dumps(json.loads(source), separators=(",", ":"))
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

            # Every primary control is keyboard-focusable and mobile layout fits.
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

            assert not page_errors, f"Unexpected browser errors: {page_errors}"
            assert not requests, f"Unexpected network requests: {requests}"
            print(
                "JSON Workbench browser checks passed: sample, format, minify, validate, "
                "invalid JSON, empty input, clipboard, clear, keyboard focus, 390px layout, "
                "no external requests and no page errors."
            )
        finally:
            browser.close()


if __name__ == "__main__":
    main()
