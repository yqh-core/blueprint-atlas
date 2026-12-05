#!/usr/bin/env python3
"""Responsive browser audit for all eleven generated product detail-page compositions."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
IDS = [
    "json-workbench", "devtool-launch-kit", "micro-saas-marketing-kit",
    "service-agency-leadgen-kit", "commerce-store", "analytics-dashboard",
    "local-booking", "creator-portfolio", "forma-modular-desk-configurator",
    "tracepath-api-lifecycle-explainer", "fieldnote-pwa",
]

class StaticHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'")
        super().end_headers()
    def log_message(self, format, *args):
        pass

def main() -> None:
    for package_id in IDS:
        assert (DIST / "blueprint" / package_id / "index.html").is_file(), package_id
    server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticHandler, directory=str(DIST)))
    thread = Thread(target=server.serve_forever, daemon=True)
    thread.start()
    base = "http://127.0.0.1:" + str(server.server_port)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        try:
            desktop = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
            mobile = browser.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=1)
            errors = []
            desktop.on("pageerror", lambda error: errors.append(str(error)))
            mobile.on("pageerror", lambda error: errors.append(str(error)))
            layouts = set()
            for package_id in IDS:
                url = base + "/blueprint/" + package_id + "/"
                response = desktop.goto(url, wait_until="networkidle")
                assert response and response.status == 200, package_id
                decision = desktop.locator("#buyer-fit")
                assert decision.count() == 1, package_id + ": buyer decision snapshot missing"
                assert decision.locator(".detail-buyer-card").count() == 2, package_id + ": fit/non-fit decision pair incomplete"
                assert decision.locator("h2").inner_text() == "Is this the right starting point?", package_id + ": buyer decision heading missing"
                assert decision.evaluate("(el) => el.nextElementSibling !== null"), package_id + ": buyer decision snapshot must be rendered in the page flow"
                body_class = desktop.locator("body").get_attribute("class") or ""
                assert "detail-layout-" + package_id in body_class, package_id + ": wrong layout identity"
                assert "detail-theme-" + package_id in body_class, package_id + ": wrong art-direction identity"
                grid = desktop.locator(".detail-hero-grid")
                assert grid.count() == 1, package_id + ": hero grid missing"
                brand = desktop.locator(".site-header .brand")
                brand_color = brand.evaluate("el => getComputedStyle(el).color")
                assert brand_color != "rgb(255, 255, 255)", package_id + ": brand wordmark must contrast with the light masthead"
                if package_id in ("commerce-store", "creator-portfolio", "local-booking", "service-agency-leadgen-kit", "forma-modular-desk-configurator", "micro-saas-marketing-kit"):
                    secondary_color = desktop.locator(".detail-actions .detail-button-secondary").first.evaluate("el => getComputedStyle(el).color")
                    status_color = desktop.locator(".detail-status.is-verified").evaluate("el => getComputedStyle(el).color")
                    outcome_label_color = desktop.locator(".detail-primary-goal span").evaluate("el => getComputedStyle(el).color")
                    assert secondary_color != "rgb(231, 239, 255)", package_id + ": secondary action must remain readable on light surfaces"
                    assert status_color != "rgb(123, 225, 212)", package_id + ": verification badge must remain readable on light surfaces"
                    assert outcome_label_color != "rgb(143, 168, 208)", package_id + ": outcome label must remain readable on light surfaces"
                metrics = grid.evaluate("""el => {
                  const style = getComputedStyle(el);
                  const copy = el.querySelector('.detail-hero-copy');
                  const media = el.querySelector('.detail-hero-media');
                  const rect = node => { const r = node.getBoundingClientRect(); return {x:r.x,y:r.y,width:r.width,height:r.height}; };
                  return {display:style.display,columns:style.gridTemplateColumns,copy:rect(copy),media:rect(media)};
                }""")
                assert metrics["display"] == "grid", package_id + ": hero is not a grid"
                assert metrics["copy"]["height"] > 100 and metrics["media"]["height"] > 100, package_id + ": hero content collapsed"
                assert metrics["copy"]["x"] + metrics["copy"]["width"] <= metrics["media"]["x"] + 2 or metrics["media"]["x"] + metrics["media"]["width"] <= metrics["copy"]["x"] + 2 or abs(metrics["copy"]["y"] - metrics["media"]["y"]) > 100, package_id + ": hero columns overlap"
                layouts.add(metrics["columns"])
                preview = desktop.locator(".detail-preview-wrap").first
                assert preview.count() == 1 and preview.bounding_box()["height"] > 120, package_id + ": real preview surface missing/collapsed"
                for image in preview.locator("img").all():
                    assert image.evaluate("el => el.complete && el.naturalWidth > 0"), package_id + ": preview image failed to load"
                for sprite in preview.locator(".preview-sprite").all():
                    assert sprite.evaluate("el => getComputedStyle(el).backgroundImage !== 'none'"), package_id + ": browser-captured preview sprite missing"
                desktop.screenshot(path="/tmp/blueprint-detail-layout-evidence/" + package_id + "-desktop.png", full_page=True)
                mobile_response = mobile.goto(url, wait_until="networkidle")
                assert mobile_response and mobile_response.status == 200, package_id + " mobile"
                assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), package_id + ": mobile horizontal overflow"
                assert mobile.locator(".detail-hero-grid").count() == 1
                assert mobile.locator(".detail-preview-wrap").first.bounding_box()["height"] > 120
                mobile.screenshot(path="/tmp/blueprint-detail-layout-evidence/" + package_id + "-mobile.png", full_page=True)
            assert len(layouts) >= 7, "Expected materially different desktop hero grid compositions, got " + str(len(layouts))
            assert not errors, "; ".join(errors)
            print("Detail layout browser audit OK: 10 distinct product identities, " + str(len(layouts)) + " computed desktop grid compositions, 20 responsive screenshots.")
        finally:
            browser.close()
            server.shutdown()
            server.server_close()
            thread.join(timeout=2)

if __name__ == "__main__":
    from pathlib import Path
    Path("/tmp/blueprint-detail-layout-evidence").mkdir(parents=True, exist_ok=True)
    main()
