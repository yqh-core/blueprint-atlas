#!/usr/bin/env python3
"""Responsive browser audit for runnable product detail routes generated from the catalogue."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
IDS = sorted(
    route_dir.name
    for route_dir in (DIST / "blueprint").iterdir()
    if route_dir.is_dir()
    and (route_dir / "index.html").is_file()
    and "detail-theme-" in (route_dir / "index.html").read_text(encoding="utf-8")
    and "detail-preview" in (route_dir / "index.html").read_text(encoding="utf-8")
)

class StaticHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'self'")
        super().end_headers()
    def log_message(self, format, *args):
        pass


def assert_readable_content(page, package_id: str, viewport_name: str) -> None:
    selectors = [
        ".detail-hero-copy h1",
        ".detail-lede",
        ".detail-section-heading h2",
        ".detail-section-heading>p",
        ".detail-section>p",
        ".detail-section>ol",
        ".detail-buyer-decision-heading h2",
        ".detail-buyer-decision-heading p",
        ".detail-buyer-card p",
        ".detail-primary-goal strong",
        ".detail-facts strong",
        ".detail-callout p",
        ".detail-requirements p",
        ".detail-page-map li strong",
        ".detail-quick-start-heading h2",
        ".detail-quick-start-heading p",
        ".detail-quick-start-heading > span",
        ".detail-quick-start-step p",
        ".detail-quick-start-step strong",
        ".detail-prompt-evidence .detail-section-heading>p",
        ".detail-prompt-evidence .detail-section-heading > span",
        ".detail-prompt summary",
        ".detail-prompt-evidence-grid dt",
        ".detail-prompt-evidence-grid dd",
        ".detail-prompt-evidence-note",
        ".detail-prompt-hash",
        ".detail-handoff-list p",
        ".detail-decision-path-heading h2",
        ".detail-decision-path-heading p",
        ".detail-decision-path-heading > span",
        ".detail-decision-stage h3",
        ".detail-decision-stage dt",
        ".detail-decision-stage dd",
        ".detail-decision-path-note",
    ]
    for selector in selectors:
        for element in page.locator(selector).all():
            if not element.is_visible() or not element.inner_text().strip():
                continue
            result = element.evaluate("""el => {
              function parse(value) {
                const m = value.match(/rgba?\\(([^)]+)\\)/);
                if (!m) return null;
                const parts = m[1].split(/[,\\s/]+/).filter(Boolean).map(Number);
                if (parts.length < 3) return null;
                return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1];
              }
              function over(fg, bg) {
                const a = fg[3];
                return [0,1,2].map(i => fg[i] * a + bg[i] * (1-a)).concat([1]);
              }
              function linear(v) {
                v /= 255;
                return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
              }
              function luminance(rgb) {
                return .2126 * linear(rgb[0]) + .7152 * linear(rgb[1]) + .0722 * linear(rgb[2]);
              }
              let backdrop = [255,255,255,1];
              const ancestors = [];
              for (let node = el; node; node = node.parentElement) ancestors.push(node);
              for (const node of ancestors.reverse()) {
                const layer = parse(getComputedStyle(node).backgroundColor);
                if (layer && layer[3] > 0) backdrop = over(layer, backdrop);
              }
              const foreground = parse(getComputedStyle(el).color);
              if (!foreground) return {ratio:0, foreground:getComputedStyle(el).color, background:"unparsed"};
              const rendered = over(foreground, backdrop);
              const a = luminance(rendered), b = luminance(backdrop);
              return {
                ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05),
                foreground:getComputedStyle(el).color,
                background:"rgb(" + backdrop.slice(0,3).map(Math.round).join(", ") + ")"
              };
            }""")
            assert result["ratio"] >= 4.5, (
                f"{package_id} {viewport_name} {selector}: contrast "
                f"{result['ratio']:.2f}:1 ({result['foreground']} on {result['background']})"
            )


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
            decision_models = set()
            for package_id in IDS:
                url = base + "/blueprint/" + package_id + "/"
                response = desktop.goto(url, wait_until="networkidle")
                assert response and response.status == 200, package_id
                decision = desktop.locator("#buyer-fit")
                assert decision.count() == 1, package_id + ": buyer decision snapshot missing"
                assert decision.locator(".detail-buyer-card").count() == 2, package_id + ": fit/non-fit decision pair incomplete"
                assert decision.locator("h2").inner_text() == "Is this the right starting point?", package_id + ": buyer decision heading missing"
                assert decision.evaluate("(el) => el.nextElementSibling !== null"), package_id + ": buyer decision snapshot must be rendered in the page flow"

                decision_path = desktop.locator("#decision-path")
                assert decision_path.count() == 1, package_id + ": product-specific decision path missing"
                model = decision_path.get_attribute("data-decision-model")
                decision_class = decision_path.get_attribute("class") or ""
                assert model and "detail-decision-path-" + model in decision_class, package_id + ": decision model identity is inconsistent"
                assert model not in decision_models, package_id + ": decision model is duplicated"
                decision_models.add(model)
                stages = decision_path.locator(".detail-decision-stage")
                assert stages.count() == 3, package_id + ": decision path must contain three buyer checks"
                for stage in stages.all():
                    assert stage.locator("h3").inner_text().strip(), package_id + ": decision stage title missing"
                    assert stage.locator("dt").all_inner_texts() == ["BUYER CHECK", "DEMO PROOF", "PRODUCTION NEED"]
                    assert all(value.strip() for value in stage.locator("dd").all_inner_texts()), package_id + ": decision stage evidence is incomplete"
                assert desktop.locator('.detail-toc a[href="#decision-path"]').count() == 1, package_id + ": decision path anchor missing"

                quick_start = desktop.locator("#quick-start")
                assert quick_start.count() == 1, package_id + ": guided first-run section missing"
                steps = quick_start.locator(".detail-quick-start-step")
                assert steps.count() >= 3, package_id + ": guided first-run should contain at least three steps"
                assert quick_start.locator(".detail-quick-start-heading h2").inner_text() == "Try it in a few steps"
                for step in steps.all():
                    assert step.locator(".detail-quick-start-index").inner_text().startswith("STEP ")
                    assert step.locator("strong").all_inner_texts() == ["ACTION", "EXPECTED RESULT"]
                    assert all(text.strip() for text in step.locator("p").all_inner_texts())
                assert quick_start.evaluate("(el) => el.getBoundingClientRect().top < document.querySelector('.detail-content').getBoundingClientRect().top"), package_id + ": quick start must appear before long-form implementation details"
                prompt_evidence = desktop.locator("#prompt-evidence")
                assert prompt_evidence.count() == 1, package_id + ": prompt evidence section missing"
                prompt_hash = prompt_evidence.locator(".detail-prompt-hash")
                assert prompt_hash.count() == 1
                assert len(prompt_hash.get_attribute("data-prompt-sha256") or "") == 64
                assert prompt_evidence.locator("[data-generation-status]").inner_text() == "Not recorded"
                assert "does not prove" in prompt_evidence.locator(".detail-prompt-evidence-note").inner_text().lower()
                assert desktop.locator('.detail-toc a[href="#prompt-evidence"]').count() == 1
                body_class = desktop.locator("body").get_attribute("class") or ""
                assert "detail-layout-" + package_id in body_class, package_id + ": wrong layout identity"
                assert "detail-theme-" + package_id in body_class, package_id + ": wrong art-direction identity"
                assert_readable_content(desktop, package_id, "desktop")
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

                if package_id == "json-workbench":
                    demo = desktop.locator(".detail-live-demo iframe")
                    assert demo.count() == 1, "JSON Workbench live demo iframe is missing"
                    demo.scroll_into_view_if_needed()
                    demo_frame = desktop.frame_locator(".detail-live-demo iframe")
                    demo_frame.locator("body").wait_for()
                    assert demo_frame.locator('link[rel="stylesheet"][href="./styles.css"]').count() == 1
                    assert demo_frame.locator('script[src="./app.js"]').count() == 1
                    demo_background = demo_frame.locator("body").evaluate(
                        "el => getComputedStyle(el).backgroundColor"
                    )
                    assert demo_background == "rgb(245, 242, 235)", (
                        "JSON Workbench iframe stylesheet was blocked by the site CSP"
                    )
                    editor_font = demo_frame.locator(".editor").evaluate(
                        "el => getComputedStyle(el).fontFamily"
                    ).lower()
                    assert "monospace" in editor_font, "JSON Workbench editor CSS did not load in the iframe"
                    demo_frame.get_by_role("button", name="Load sample").click()
                    demo_frame.get_by_role("button", name="Format JSON").click()
                    assert "Blueprint Atlas" in demo_frame.locator("#result").inner_text(), (
                        "JSON Workbench iframe script did not initialize the real controls"
                    )
                for image in preview.locator("img").all():
                    assert image.evaluate("el => el.complete && el.naturalWidth > 0"), package_id + ": preview image failed to load"
                for sprite in preview.locator(".preview-sprite").all():
                    assert sprite.evaluate("el => getComputedStyle(el).backgroundImage !== 'none'"), package_id + ": browser-captured preview sprite missing"
                desktop.screenshot(path="/tmp/blueprint-detail-layout-evidence/" + package_id + "-desktop.png", full_page=True)
                mobile_response = mobile.goto(url, wait_until="networkidle")
                assert_readable_content(mobile, package_id, "mobile")
                assert mobile_response and mobile_response.status == 200, package_id + " mobile"
                assert mobile.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), package_id + ": mobile horizontal overflow"
                assert mobile.locator(".detail-hero-grid").count() == 1
                assert mobile.locator("#quick-start .detail-quick-start-step").count() >= 3, package_id + ": mobile guided first-run missing"
                assert mobile.locator("#decision-path .detail-decision-stage").count() == 3, package_id + ": mobile buyer decision path missing"
                assert mobile.locator("#prompt-evidence .detail-prompt-hash").count() == 1, package_id + ": mobile prompt fingerprint missing"
                assert mobile.locator(".detail-preview-wrap").first.bounding_box()["height"] > 120
                mobile.screenshot(path="/tmp/blueprint-detail-layout-evidence/" + package_id + "-mobile.png", full_page=True)
            assert len(layouts) >= 7, "Expected materially different desktop hero grid compositions, got " + str(len(layouts))
            assert len(decision_models) == 11, "Expected eleven unique buyer decision models, got " + str(len(decision_models))
            assert not errors, "; ".join(errors)
            print("Detail layout browser audit OK: " + str(len(IDS)) + " inventory-derived product identities, " + str(len(layouts)) + " desktop hero grid compositions, " + str(len(decision_models)) + " unique buyer decision models, readable content at desktop/mobile and screenshot evidence generated.")
        finally:
            browser.close()
            server.shutdown()
            server.server_close()
            thread.join(timeout=2)

if __name__ == "__main__":
    from pathlib import Path
    Path("/tmp/blueprint-detail-layout-evidence").mkdir(parents=True, exist_ok=True)
    main()
