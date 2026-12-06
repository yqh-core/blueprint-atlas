#!/usr/bin/env python3
"""Optional Playwright browser checks for the static MVP.

The source HTML/CSS/JS is assembled in memory so the test does not depend on
network access or a local HTTP navigation policy. HTTP delivery is covered by
scripts/smoke.mjs. Install Python Playwright and a Chromium browser separately.
"""

from __future__ import annotations

import argparse
from mimetypes import guess_type
import base64
import os
import re
import shutil
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_OUTPUT = ROOT / "evidence" / "mvp-preview"

def serve_live_preview_package(route) -> None:
    parsed = urlparse(route.request.url)
    for slug in ("forma-modular-desk-configurator", "tracepath-api-lifecycle-explainer"):
        prefix = f"/blueprints/{slug}/"
        if not parsed.path.startswith(prefix):
            continue
        relative = parsed.path[len(prefix):] or "index.html"
        package_root = (ROOT / "blueprints" / slug).resolve()
        target = (package_root / relative).resolve()
        if target != package_root and package_root not in target.parents:
            route.fulfill(status=403, body="forbidden")
            return
        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            route.fulfill(status=404, body="not found")
            return
        route.fulfill(status=200, content_type=guess_type(str(target))[0] or "application/octet-stream", body=target.read_bytes())
        return
    route.continue_()


def source_bundle() -> tuple[str, str, str, str]:
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    html = html.replace("<head>", '<head><base href="https://atlas-test.example/">', 1)
    methodology = (ROOT / "methodology.html").read_text(encoding="utf-8")
    css = (ROOT / "styles.css").read_text(encoding="utf-8")
    preview_svg = base64.b64encode((ROOT / "assets" / "previews" / "runnable-kits.svg").read_bytes()).decode("ascii")
    css = css.replace('url("/assets/previews/runnable-kits.svg")', f'url("data:image/svg+xml;base64,{preview_svg}")')
    preview_slugs = ["commerce-storefront", "operations-dashboard", "appointment-booking", "creative-portfolio"]
    preview_data = {}
    for slug in preview_slugs:
        image = base64.b64encode((ROOT / "assets" / "previews" / f"{slug}-desktop.webp").read_bytes()).decode("ascii")
        preview_data[slug] = f"data:image/webp;base64,{image}"
        html = html.replace(f"/assets/previews/{slug}-desktop.webp", preview_data[slug])
        mobile_image = base64.b64encode((ROOT / "assets" / "previews" / f"{slug}-mobile.webp").read_bytes()).decode("ascii")
        mobile_preview_data = f"data:image/webp;base64,{mobile_image}"
        html = html.replace(f"/assets/previews/{slug}-mobile.webp", mobile_preview_data)
        catalog_path = f"/assets/previews/{slug}-desktop.webp"
        mobile_catalog_path = f"/assets/previews/{slug}-mobile.webp"
        catalog = (ROOT / "src" / "catalog.mjs").read_text(encoding="utf-8") if "catalog" not in locals() else catalog
        catalog = catalog.replace(catalog_path, preview_data[slug]).replace(mobile_catalog_path, mobile_preview_data)
    app = (ROOT / "src" / "app.js").read_text(encoding="utf-8")

    html = html.replace('<link rel="stylesheet" href="/styles.css">', "")
    html = html.replace('  <script type="module" src="/src/app.js"></script>', "")
    catalog = catalog.replace("export const ", "const ").replace("export function ", "function ")
    app = re.sub(r'^import\s+\{[^}]+\}\s+from\s+"\./catalog\.mjs";\s*', "", app, count=1, flags=re.MULTILINE)
    return html, methodology, css, catalog + "\n" + app



def assert_accessible_semantics(page, surface: str) -> None:
    """Catch common semantic naming/label regressions; this is not a WCAG audit."""
    report = page.evaluate("""() => {
        const visible = element => Boolean(element.getClientRects().length);
        const referencedName = element => (element.getAttribute("aria-labelledby") || "")
            .split(/\s+/).filter(Boolean)
            .map(id => document.getElementById(id)?.innerText || "")
            .join(" ").trim();
        const name = element => (
            element.getAttribute("aria-label") ||
            referencedName(element) ||
            element.innerText ||
            element.textContent ||
            element.getAttribute("title") ||
            ""
        ).trim();
        const visibleElements = selector => [...document.querySelectorAll(selector)].filter(visible);
        const unnamedButtons = visibleElements("button").filter(element => !name(element)).map(element => element.outerHTML.slice(0, 180));
        const unnamedLinks = visibleElements("a[href]").filter(element => !name(element) && !element.querySelector("img[alt]")).map(element => element.outerHTML.slice(0, 180));
        const unlabeledControls = visibleElements("input:not([type=hidden]), select, textarea").filter(element =>
            !name(element) && !(element.labels && element.labels.length)
        ).map(element => element.outerHTML.slice(0, 180));
        const imagesWithoutAlt = [...document.querySelectorAll("img")].filter(element => !element.hasAttribute("alt")).map(element => element.outerHTML.slice(0, 180));
        const unnamedNavigation = visibleElements("nav").filter(element => !name(element)).map(element => element.outerHTML.slice(0, 180));
        return {
            unnamedButtons,
            unnamedLinks,
            unlabeledControls,
            imagesWithoutAlt,
            unnamedNavigation,
            mainCount: document.querySelectorAll("main").length,
            visibleH1Count: visibleElements("h1").length
        };
    }""")
    for key in ["unnamedButtons", "unnamedLinks", "unlabeledControls", "imagesWithoutAlt", "unnamedNavigation"]:
        assert not report[key], f"{surface}: {key} must be empty, found {report[key]}"
    assert report["mainCount"] == 1, f"{surface}: expected one main landmark, found {report['mainCount']}"
    assert report["visibleH1Count"] == 1, f"{surface}: expected one visible H1, found {report['visibleH1Count']}"

def assert_catalogue_inventory(page) -> tuple[int, int, int]:
    """Derive inventory expectations from the rendered canonical catalogue."""
    result_text = page.locator("#results-count").inner_text().strip()
    result_match = re.fullmatch(r"Showing \d+ of (\d+) blueprints", result_text, flags=re.IGNORECASE)
    assert result_match, f"Unexpected catalogue result summary: {result_text!r}"
    total = int(result_match.group(1))

    evidence_text = page.locator("#results-status").inner_text().strip()
    evidence_match = re.fullmatch(r"(\d+) concepts\s*·\s*(\d+) CI-verified", evidence_text, flags=re.IGNORECASE)
    assert evidence_match, f"Unexpected catalogue evidence summary: {evidence_text!r}"
    concepts, runnable = map(int, evidence_match.groups())

    assert total == runnable + concepts, (
        f"Catalogue inventory must reconcile: total={total}, runnable={runnable}, concepts={concepts}"
    )
    assert page.locator(".blueprint-card").count() == total, "Rendered cards must match the reported catalogue total"
    assert page.locator("#blueprint-count").inner_text().strip() == str(total)
    stats = page.locator(".signal-inner > div")
    assert stats.nth(0).locator("strong").inner_text().strip() == str(total)
    assert stats.nth(1).locator("strong").inner_text().strip() == str(runnable)
    hero_proof = page.locator(".hero-proofline").inner_text().lower()
    assert f"{runnable} runnable kits" in hero_proof
    assert f"{concepts} concept briefs" in hero_proof
    quality_status = page.locator(".quality-status").inner_text().lower()
    assert f"{runnable} automated-verified packages" in quality_status
    return total, runnable, concepts


def tag_filter_count(page, tag: str) -> int:
    count_text = page.locator(f'#tag-filter-row [data-tag="{tag}"] small').inner_text().strip()
    assert count_text.isdigit(), f"Tag filter {tag!r} must expose a numeric result count"
    return int(count_text)


def category_filter_count(page, category: str) -> int:
    count_text = page.locator(f'[data-category="{category}"] span').inner_text().strip()
    assert count_text.isdigit(), f"Category filter {category!r} must expose a numeric result count"
    return int(count_text)



def main() -> None:
    parser = argparse.ArgumentParser(description="Run the optional Blueprint Atlas browser checks")
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT, help="Screenshot and sample output directory")
    parser.add_argument("--no-screenshots", action="store_true", help="Skip full-page desktop/mobile screenshots")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)

    html, methodology, css, script = source_bundle()
    executable = os.environ.get("PLAYWRIGHT_CHROMIUM_PATH") or shutil.which("chromium") or shutil.which("chromium-browser")

    with sync_playwright() as playwright:
        launch_args = ["--no-sandbox", "--disable-dev-shm-usage"] if os.name == "posix" else []
        browser_options = {"headless": True, "args": launch_args}
        if executable:
            browser_options["executable_path"] = executable
        browser = playwright.chromium.launch(**browser_options)
        try:
            page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
            page.set_default_timeout(6000)
            page_errors: list[str] = []
            page.on("pageerror", lambda error: page_errors.append(str(error)))
            page.route("https://atlas-test.example/blueprints/**", serve_live_preview_package)
            page.set_content(html, wait_until="domcontentloaded", timeout=10000)
            page.add_style_tag(content=css)
            page.add_script_tag(content=script)

            assert page.title() == "Blueprint Atlas — Build from a better starting point"
            assert re.sub(r"\s+", " ", page.locator("h1").inner_text()).strip() == "Build around the job. Start with a real blueprint."
            assert page.locator("body").get_attribute("class") == "home-page"
            hero_theme = page.locator(".hero").evaluate("""element => ({
                backdrop: getComputedStyle(element, "::before").backgroundImage,
                heading: getComputedStyle(element.querySelector("h1")).color
            })""")
            assert "linear-gradient" in hero_theme["backdrop"], f"Homepage hero must use the technical gradient system: {hero_theme}"
            assert hero_theme["heading"] == "rgb(247, 251, 255)", f"Homepage hero heading contrast changed: {hero_theme}"
            toggle_color = page.locator(".mobile-nav-toggle span").first.evaluate("element => getComputedStyle(element).backgroundColor")
            assert toggle_color == "rgb(229, 239, 250)", f"Mobile menu toggle must remain visible on the dark header: {toggle_color}"
            assert page.locator(".hero-actions").get_by_role("link", name=re.compile("Browse blueprints")).is_visible()
            assert page.get_by_role("link", name=re.compile("Open a live demo")).get_attribute("href") == "/blueprints/json-workbench/"
            assert_accessible_semantics(page, "homepage")
            assert not page_errors, f"Homepage JavaScript errors: {page_errors}"
            catalogue_total, runnable_total, concept_total = assert_catalogue_inventory(page)
            assert page.locator("#search-input").get_attribute("aria-describedby") == "search-help"
            assert "All search terms must match" in page.locator("#search-help").inner_text()
            assert page.locator("#blueprint-grid .card-demo-action").count() == runnable_total
            assert page.locator("#blueprint-grid .card-build-base").count() == catalogue_total
            assert page.locator("#blueprint-grid .card-build-base > span").evaluate_all(
                "labels => labels.every(label => label.textContent === 'BUILD BASE' || label.textContent === 'PROPOSED STACK')"
            )
            assert page.locator("#blueprint-grid .card-build-base > span").evaluate_all(
                "labels => [...labels].filter(label => label.textContent === 'BUILD BASE').length === 11"
            )
            fieldnote_card = page.locator('[data-blueprint-card="fieldnote-pwa"]')
            assert fieldnote_card.locator(".card-context-row").count() == 2
            assert "BEST FOR" in fieldnote_card.locator(".card-context-row").nth(0).inner_text()
            assert "OUTCOME" in fieldnote_card.locator(".card-context-row").nth(1).inner_text()
            assert fieldnote_card.locator(".card-demo-action").get_attribute("href") == "/blueprints/fieldnote-pwa/"
            concept_card = page.locator('[data-blueprint-card="ai-product-waitlist"]')
            assert concept_card.locator(".card-demo-action").count() == 0
            assert concept_card.locator(".card-concept-action").inner_text() == "Concept brief"
            page.locator("#search-input").fill("offline IndexedDB")
            assert page.locator(".blueprint-card").count() == 1
            assert page.locator(".blueprint-card").first.get_attribute("data-blueprint-card") == "fieldnote-pwa"
            page.locator("#clear-search").click()
            page.locator("#search-input").fill("API SVG")
            assert page.locator(".blueprint-card").count() == 1
            assert page.locator(".blueprint-card").first.get_attribute("data-blueprint-card") == "tracepath-api-lifecycle-explainer"
            page.locator("#clear-search").click()
            hero_tiles = page.locator(".hero-preview-tile")
            assert hero_tiles.count() == 4
            assert [hero_tiles.nth(index).get_attribute("href") for index in range(4)] == [
                "/blueprint/json-workbench/",
                "/blueprint/devtool-launch-kit/",
                "/blueprint/micro-saas-marketing-kit/",
                "/blueprint/service-agency-leadgen-kit/",
            ]
            assert page.locator(".hero-preview-image").count() == 4
            buyer_intents = page.locator("#buyer-intent-paths [data-intent-tag]")
            expected_intent_tags = [
                "Product launch", "Lead generation", "Sell online",
                "Book appointments", "Explain a workflow", "Work offline"
            ]
            assert buyer_intents.count() == len(expected_intent_tags)
            assert [buyer_intents.nth(index).get_attribute("data-intent-tag") for index in range(len(expected_intent_tags))] == expected_intent_tags
            for tag in expected_intent_tags:
                intent_button = page.locator(f'#buyer-intent-paths [data-intent-tag="{tag}"]')
                expected_count = tag_filter_count(page, tag)
                assert intent_button.get_attribute("data-match-count") == str(expected_count), f"{tag} count must derive from the catalogue"
                intent_button.click()
                assert page.locator(".blueprint-card").count() == expected_count, f"{tag} must show its real catalogue matches"
                assert page.locator(f'#tag-filter-row [data-tag="{tag}"]').get_attribute("aria-pressed") == "true"
                page.locator("#browse-all-intents").click()
                assert page.locator(".blueprint-card").count() == catalogue_total
            for asset_slug, blueprint_id in [
                ("commerce-storefront", "commerce-store"),
                ("operations-dashboard", "analytics-dashboard"),
                ("appointment-booking", "local-booking"),
                ("creative-portfolio", "creator-portfolio"),
            ]:
                preview_image = page.locator(f'[data-blueprint-card="{blueprint_id}"] .preview-capture-picture img.preview-asset')
                assert preview_image.count() == 1, f"{asset_slug} must retain a real browser capture on its catalogue card"
                preview_image.scroll_into_view_if_needed()
                assert preview_image.get_attribute("alt") and "browser-captured" in preview_image.get_attribute("alt").lower()
                preview_image.evaluate("image => image.loading = 'eager'")
                preview_image.evaluate("image => image.decode()")
                assert preview_image.evaluate("image => image.complete && image.naturalWidth > 0"), f"{asset_slug} desktop capture must load"
                assert preview_image.get_attribute("src").startswith("data:image/webp;base64,"), f"{asset_slug} desktop capture must be embedded in the isolated browser fixture"
                mobile_source = preview_image.locator("xpath=../source")
                assert mobile_source.count() == 1, f"{asset_slug} must retain a matched mobile capture"
                assert mobile_source.get_attribute("media") == "(max-width: 760px)", f"{asset_slug} mobile capture media query must be explicit"
                assert mobile_source.get_attribute("srcset").startswith("data:image/webp;base64,"), f"{asset_slug} mobile capture must be embedded in the isolated browser fixture"
                assert preview_image.evaluate("image => image.currentSrc === image.src"), f"{asset_slug} desktop viewport must select its desktop capture"
            for position in ["json-workbench", "devtool-launch-kit", "micro-saas-marketing-kit", "service-agency-leadgen-kit"]:
                preview = page.locator(f".preview-sprite.sprite-{position}")
                assert preview.count() == 1
                assert "data:image/svg+xml;base64," in preview.evaluate("element => getComputedStyle(element).backgroundImage")

            for slug, heading in [
                ("forma-modular-desk-configurator", "Make room for"),
                ("tracepath-api-lifecycle-explainer", "Follow every request"),
            ]:
                card = page.locator(f'.blueprint-card[data-blueprint-card="{slug}"]')
                card.scroll_into_view_if_needed()
                frame = card.locator("iframe.preview-demo-frame")
                assert frame.count() == 1, f"{slug} must use a live package preview, not simulated artwork"
                assert frame.get_attribute("src") == f"/blueprints/{slug}/"
                assert "allow-scripts" in frame.get_attribute("sandbox")
                assert frame.get_attribute("loading") == "lazy"
                live_frame = page.frame_locator(f'.blueprint-card[data-blueprint-card="{slug}"] iframe.preview-demo-frame')
                live_frame.locator("h1").wait_for()
                assert heading in live_frame.locator("h1").inner_text(), f"{slug} homepage preview must load the real package"
                card.locator("[data-open-blueprint]").click()
                dialog_frame = page.locator("#dialog-content iframe.dialog-live-preview-frame")
                assert dialog_frame.count() == 1, f"{slug} detail modal must retain the live demo preview"
                assert dialog_frame.get_attribute("src") == f"/blueprints/{slug}/"
                modal_package = page.frame_locator("#dialog-content iframe.dialog-live-preview-frame")
                modal_package.locator("h1").wait_for()
                assert heading in modal_package.locator("h1").inner_text(), f"{slug} modal must load the real package"
                page.locator("[data-close-dialog]").click()
            image_size = page.evaluate("""async () => {
                const source = getComputedStyle(document.querySelector(".preview-sprite")).backgroundImage.slice(5, -2);
                const image = new Image();
                image.src = source;
                await image.decode();
                return [image.naturalWidth, image.naturalHeight];
            }""")
            assert image_size == [480, 342], f"Unexpected screenshot sprite dimensions: {image_size}"

            # Search shortcuts work from the page without stealing input keystrokes.
            page.locator("h1").click()
            page.keyboard.press("Control+k")
            assert page.evaluate("document.activeElement.id") == "search-input"
            page.locator("h1").click()
            page.keyboard.press("/")
            assert page.evaluate("document.activeElement.id") == "search-input"
            page.locator("#search-input").fill("")
            # Clicking a non-control card surface opens its details.
            page.locator('[data-blueprint-card="saas-conversion"]').click(position={"x": 24, "y": 90})
            assert page.locator("#blueprint-dialog").evaluate("element => element.open")
            assert "SaaS conversion system" in page.locator("#dialog-content").inner_text()
            page.locator("[data-close-dialog]").click()

            for group in ["Type","Use case","Audience","Style","Interaction","Industry","Stack"]:
                assert page.locator("#tag-filter-row").get_by_text(group, exact=True).is_visible()
            assert page.locator("#tag-filter-row [data-tag='Landing page']").is_visible()
            industry_group = page.locator('[data-taxonomy-group="industry"]')
            stack_group = page.locator('[data-taxonomy-group="stack"]')
            assert industry_group.locator("summary").is_visible()
            assert stack_group.locator("summary").is_visible()
            assert not industry_group.locator('[data-tag="Software & SaaS"]').is_visible()
            industry_group.locator("summary").click()
            software_saas_count = tag_filter_count(page, "Software & SaaS")
            page.locator('[data-tag="Software & SaaS"]').click()
            assert page.locator(".blueprint-card").count() == software_saas_count
            assert "1 selected" in industry_group.locator("summary").inner_text()
            stack_group.locator("summary").click()
            vite_count = tag_filter_count(page, "Vite")
            page.locator('[data-tag="Vite"]').click()
            assert page.locator(".blueprint-card").count() == vite_count
            assert {"SaaS conversion system", "AI product launch page"}.issubset(set(page.locator(".card-content h3").all_inner_texts()))
            page.locator("[data-clear-tags]").click()
            assert page.locator(".blueprint-card").count() == catalogue_total
            page.locator("#search-input").fill("calendar")
            assert page.locator(".blueprint-card").count() == 1
            assert page.locator("#clear-search").is_visible()
            page.locator("#clear-search").click()
            assert page.locator(".blueprint-card").count() == catalogue_total
            page.locator("#search-input").fill("JSON")
            page.locator("#sort-select").select_option("relevance")
            assert page.locator(".card-content h3").first.inner_text() == "JSON Workbench"
            page.locator("#search-input").fill("no-such-blueprint")
            assert page.locator("#empty-state").is_visible()
            page.locator("#clear-filters").click()
            assert page.locator(".blueprint-card").count() == catalogue_total

            lead_generation_count = tag_filter_count(page, "Lead generation")
            page.locator('[data-tag="Lead generation"]').click()
            assert page.locator(".blueprint-card").count() == lead_generation_count
            assert "Stillpoint Studio Appointment Booking" in page.locator(".card-content h3").all_inner_texts()
            appointment_count = tag_filter_count(page, "Book appointments")
            page.locator('[data-tag="Book appointments"]').click()
            assert page.locator(".blueprint-card").count() == appointment_count
            assert page.locator(".card-content h3").first.inner_text() == "Stillpoint Studio Appointment Booking"
            page.locator("[data-clear-tags]").click()
            assert page.locator(".blueprint-card").count() == catalogue_total
            page.locator("#tag-filter-row [data-tag='Landing page']").click()
            assert page.locator("#tag-filter-row [data-tag='Landing page']").get_attribute("aria-pressed") == "true"
            page.locator("#tag-filter-row [data-clear-tags]").click()
            assert page.locator("#tag-filter-row [data-tag='Landing page']").get_attribute("aria-pressed") == "false"
            saas_count = category_filter_count(page, "SaaS")
            page.locator('[data-category="SaaS"]').click()
            assert page.locator(".blueprint-card").count() == saas_count
            assert page.locator("#clear-filters-inline").is_visible()
            page.locator("#clear-filters-inline").click()
            assert page.locator(".blueprint-card").count() == catalogue_total

            page.locator("#evidence-select").select_option("automated-verified")
            assert page.locator(".blueprint-card").count() == runnable_total
            verified_titles = page.locator(".card-content h3").all_inner_texts()
            assert "JSON Workbench" in verified_titles and "Developer Tool Launch Kit" in verified_titles and "Micro-SaaS Marketing Kit" in verified_titles and "Service & Agency Lead Generation Kit" in verified_titles and "FORMA Objects Commerce Storefront" in verified_titles and "Northstar Operations Dashboard" in verified_titles and "Stillpoint Studio Appointment Booking" in verified_titles and "Aster Studio Creative Portfolio" in verified_titles and "FORMA Modular Desk Configurator" in verified_titles and "Tracepath — API Request Lifecycle Explorer" in verified_titles and "Fieldnote — Offline Worklog" in verified_titles
            page.locator("#evidence-select").select_option("built")
            assert page.locator(".blueprint-card").count() == 0
            page.locator("#evidence-select").select_option("All")
            assert page.locator(".blueprint-card").count() == catalogue_total

            page.locator("#sort-select").select_option("newest")
            newest_card = page.locator(".blueprint-card").first
            assert newest_card.get_attribute("data-blueprint-card") == "fieldnote-pwa"
            assert newest_card.locator(".card-content h3").inner_text() == "Fieldnote — Offline Worklog"
            page.locator("#sort-select").select_option("featured")
            evidence_summary = page.locator("#results-status").inner_text().strip()
            assert "concepts" in evidence_summary.lower() and "ci-verified" in evidence_summary.lower(), f"Unexpected evidence summary: {evidence_summary!r}"

            page.locator('[data-open-blueprint="json-workbench"]').click()
            assert "CI verified" in page.locator("#dialog-content").inner_text()
            assert_accessible_semantics(page, "homepage with blueprint dialog")
            package_links = page.locator("#dialog-content .dialog-package ul a")
            assert package_links.count() == 7
            assert package_links.filter(has_text="PROMPT.md").get_attribute("href").endswith("/PROMPT.md")
            assert page.locator('#dialog-content a[href="/blueprints/json-workbench/"]').count() == 1
            assert "github.com/yqh-core/blueprint-atlas" in package_links.first.get_attribute("href")
            rights_text = page.locator("#dialog-content .dialog-rights").inner_text()
            assert "all rights reserved" in rights_text.lower(), f"Unexpected rights disclosure: {rights_text!r}"
            assert page.locator("#dialog-content .dialog-rights a[href$='/LICENSE']").count() == 1
            page.evaluate("""() => {
                window.__clipboardWrites = [];
                Object.defineProperty(window, "isSecureContext", { configurable: true, value: true });
                Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
                    writeText: async text => { window.__clipboardWrites.push(text); window.__copiedText = text; }
                } });
            }""")
            page.locator('[data-share-blueprint="json-workbench"]').click()
            page.wait_for_function("window.__clipboardWrites.length >= 1")
            assert page.evaluate("window.__clipboardWrites.at(-1)").endswith("?blueprint=json-workbench"), page.evaluate("window.__clipboardWrites")
            assert "Copied" in page.locator("#toast").inner_text()
            page.locator("[data-close-dialog]").click()

            page.locator('[data-open-blueprint="saas-conversion"]').click()
            assert page.locator("#blueprint-dialog").evaluate("element => element.open")
            assert "Subscription" in page.locator("#dialog-content").inner_text()
            page.locator("[data-close-dialog]").click()

            assert page.locator("#agents").is_visible()
            assert "npx skills add" in page.locator("#agents .agent-command").inner_text()
            writes_before_agent_copy = page.evaluate("window.__clipboardWrites.length")
            page.locator("#agents [data-copy-command]").click()
            page.wait_for_function("(count) => window.__clipboardWrites.length > count", arg=writes_before_agent_copy)
            copied_agent_command = page.evaluate("window.__clipboardWrites.at(-1)")
            assert copied_agent_command.startswith("npx skills add "), f"Unexpected Agent Skill copy payload: {copied_agent_command!r}"

            page.locator("#brief-brand").fill("Browser Check Project")
            page.locator("#brief-form button[type=submit]").click()
            assert not page.locator("#prompt-output").evaluate("element => element.hidden")
            assert page.locator("[data-artifact-tab]").count() == 5
            generated = page.locator("#generated-prompt").input_value()
            assert "Browser Check Project" in generated
            assert "Project context" in generated
            assert page.locator("#artifact-title").inner_text() == "Project brief"
            page.locator("#generated-prompt").fill(generated + "\n\n## User edit\nKeep this note in the exported pack.")

            page.locator("[data-artifact-tab='sitemap']").click()
            sitemap = page.locator("#generated-prompt").input_value()
            assert "Sitemap and page plan" in sitemap
            assert "Pricing" in sitemap
            assert page.locator("[data-artifact-tab='sitemap']").get_attribute("aria-pressed") == "true"

            page.locator("[data-artifact-tab='design']").click()
            design_system = page.locator("#generated-prompt").input_value()
            assert "Design system direction" in design_system
            assert "Palette:" in design_system

            page.locator("[data-artifact-tab='prompt']").click()
            agent_prompt = page.locator("#generated-prompt").input_value()
            assert "Acceptance criteria" in agent_prompt
            assert "Browser Check Project" in agent_prompt

            page.locator("[data-artifact-tab='qa']").click()
            qa_checklist = page.locator("#generated-prompt").input_value()
            assert "QA and release checklist" in qa_checklist
            assert "[ ]" in qa_checklist

            page.locator("[data-artifact-tab='brief']").click()
            edited_brief = page.locator("#generated-prompt").input_value()
            assert "Keep this note in the exported pack." in edited_brief
            writes_before_section_copy = page.evaluate("window.__clipboardWrites.length")
            page.locator("#copy-generated").click()
            page.wait_for_function("(count) => window.__clipboardWrites.length > count", arg=writes_before_section_copy)
            assert "Project brief" in page.evaluate("window.__clipboardWrites.at(-1)")

            writes_before_pack_copy = page.evaluate("window.__clipboardWrites.length")
            page.locator("#copy-all-generated").click()
            page.wait_for_function("(count) => window.__clipboardWrites.length > count", arg=writes_before_pack_copy)
            copied_pack = page.evaluate("window.__clipboardWrites.at(-1)")
            for expected_heading in ["# Project brief", "# Sitemap and page plan", "# Design system direction", "# Website build brief", "# QA and release checklist"]:
                assert expected_heading in copied_pack, f"Build pack missing {expected_heading}"

            with page.expect_download() as download_info:
                page.locator("#download-generated").click()
            download = download_info.value
            assert download.suggested_filename == "blueprint-atlas-build-pack.md"
            download_path = args.output / "sample-generated-build-pack.md"
            download.save_as(download_path)
            downloaded_pack = download_path.read_text(encoding="utf-8")
            assert "# QA and release checklist" in downloaded_pack
            assert "Keep this note in the exported pack." in downloaded_pack
            page.set_viewport_size({"width": 390, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            page.locator("[data-artifact-tab='design']").click()
            assert page.locator("#artifact-title").inner_text() == "Design system direction"
            page.set_viewport_size({"width": 1440, "height": 900})
            page.locator("#close-output").click()

            if not args.no_screenshots:
                page.evaluate("window.scrollTo(0, 0)")
                page.screenshot(path=args.output / "desktop-fullpage-1440w.png", full_page=True)

            page.set_viewport_size({"width": 390, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            assert page.locator("#buyer-intent-paths [data-intent-tag]").count() == 6
            assert page.locator("#buyer-intent-paths").evaluate("element => element.getBoundingClientRect().width <= window.innerWidth && element.scrollWidth <= element.clientWidth")
            page.locator(".preview-capture-picture img.preview-asset").evaluate_all("images => images.forEach(image => image.loading = 'eager')")
            for index in range(page.locator(".preview-capture-picture img.preview-asset").count()):
                image = page.locator(".preview-capture-picture img.preview-asset").nth(index)
                image.scroll_into_view_if_needed()
                image.evaluate("image => image.decode()")
            assert page.locator(".preview-capture-picture img.preview-asset").evaluate_all("images => images.every(image => { const source = image.parentElement.querySelector('source'); return source && window.matchMedia(source.media).matches && source.srcset.startsWith('data:image/webp;base64,') && image.currentSrc === source.srcset && image.complete && image.naturalWidth > 0 && image.getBoundingClientRect().width <= window.innerWidth; })")
            page.evaluate("window.scrollTo(0, 0)")
            page.locator(".mobile-nav-toggle").click()
            assert page.locator(".mobile-nav-toggle").get_attribute("aria-expanded") == "true"
            page.locator(".mobile-nav-toggle").click()
            if not args.no_screenshots:
                page.evaluate("window.scrollTo(0, 0)")
                page.screenshot(path=args.output / "mobile-fullpage-390w.png", full_page=True)


            deep_link_page = browser.new_page(viewport={"width": 1280, "height": 900})
            deep_link_page.route("https://atlas-test.example/**", lambda route: route.fulfill(status=200, content_type="text/html", body=html))
            deep_link_page.goto("https://atlas-test.example/?blueprint=json-workbench", wait_until="domcontentloaded")
            deep_link_page.add_style_tag(content=css)
            deep_link_page.add_script_tag(content=script)
            assert deep_link_page.locator("#blueprint-dialog").evaluate("element => element.open")
            assert "JSON Workbench" in deep_link_page.locator("#dialog-content").inner_text()
            assert deep_link_page.locator("[data-share-blueprint='json-workbench']").count() == 1
            deep_link_page.close()


            detail_page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
            detail_page.add_init_script("""Object.defineProperty(window, "isSecureContext", { configurable: true, value: true }); Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async text => { window.__copied = text; } } });""")
            detail_html = (ROOT / "dist" / "blueprint" / "json-workbench" / "index.html").read_text(encoding="utf-8")
            detail_html = detail_html.replace('<link rel="stylesheet" href="/styles.css">', "")
            detail_errors: list[str] = []
            detail_page.on("pageerror", lambda error: detail_errors.append(str(error)))
            detail_page.set_content(detail_html, wait_until="domcontentloaded", timeout=10000)
            detail_page.evaluate("""() => {
                Object.defineProperty(window, "isSecureContext", { configurable: true, value: true });
                Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
                    writeText: async text => { window.__copied = text; }
                } });
            }""")
            detail_page.add_style_tag(content=css)
            assert detail_page.title() == "JSON Workbench — Blueprint Atlas"
            assert_accessible_semantics(detail_page, "runnable detail page")
            assert detail_page.get_by_role("heading", name="JSON Workbench", level=1).count() == 1
            assert detail_page.locator('meta[name="robots"]').get_attribute("content") == "index,follow"
            status_label = detail_page.locator(".detail-status")
            assert status_label.is_visible()
            assert "ci verified" in status_label.inner_text().lower()
            assert "automated verified" not in status_label.inner_text().lower()
            assert detail_page.locator(".detail-preview").count() == 1
            assert detail_page.locator("#live-demo iframe").get_attribute("src") == "/blueprints/json-workbench/"
            assert detail_page.locator(".detail-taxonomy span").count() >= 2
            assert detail_page.locator(".detail-prompt summary").count() == 1
            toc_links = detail_page.locator(".detail-toc a")
            toc_hrefs = toc_links.evaluate_all("(links) => links.map(link => link.getAttribute('href'))")
            assert len(toc_hrefs) >= 15, "Runnable detail navigation must retain its core sections"
            assert len(toc_hrefs) == len(set(toc_hrefs)), f"Detail navigation contains duplicate targets: {toc_hrefs}"
            assert all(href and href.startswith("#") and detail_page.locator(href).count() == 1 for href in toc_hrefs), f"Every detail navigation item must resolve to one real section: {toc_hrefs}"
            assert toc_links.filter(has_text="Prompt provenance").get_attribute("href") == "#prompt-evidence"
            prompt_evidence = detail_page.locator("#prompt-evidence")
            assert prompt_evidence.count() == 1
            assert len(prompt_evidence.locator(".detail-prompt-hash").get_attribute("data-prompt-sha256") or "") == 64
            assert prompt_evidence.locator("[data-generation-status]").inner_text() == "Not recorded"
            assert toc_links.filter(has_text="Ongoing ownership").get_attribute("href") == "#operational-ownership"
            assert toc_links.filter(has_text="Integration cost drivers").get_attribute("href") == "#integration-cost-drivers"
            assert detail_page.locator("#integration-cost-drivers").count() == 1
            ownership_section = detail_page.locator("#operational-ownership")
            assert ownership_section.count() == 1
            assert "site maintainer owns static hosting" in ownership_section.inner_text().lower()
            assert toc_links.filter(has_text="Live demo").get_attribute("href") == "#live-demo"
            assert toc_links.filter(has_text="Quick start").get_attribute("href") == "#quick-start"
            toc_links.filter(has_text="Package contents").click()
            assert detail_page.evaluate("window.location.hash") == "#package-contents"
            detail_page.locator("[data-copy-prompt]").first.click()
            assert "Build an original" in detail_page.evaluate("window.__copied")
            assert "Copied" in detail_page.locator(".detail-feedback").inner_text()
            detail_page.locator("[data-copy-link]").click()
            assert "about:blank" in detail_page.evaluate("window.__copied")
            detail_page.locator("[data-copy-skill-command]").click()
            assert detail_page.evaluate("window.__copied").startswith("npx skills add ")
            assert "Copied" in detail_page.locator(".detail-feedback").inner_text()
            assert not detail_errors, f"Detail page JavaScript errors: {detail_errors}"
            if not args.no_screenshots:
                detail_page.screenshot(path=args.output / "json-workbench-detail-desktop.png", full_page=True)
            assert "detail-page" in detail_page.locator("body").get_attribute("class") and "is-runnable" in detail_page.locator("body").get_attribute("class") and "detail-theme-json-workbench" in detail_page.locator("body").get_attribute("class")
            assert not detail_page.locator(".detail-mobile-actions").is_visible()
            detail_page.set_viewport_size({"width": 390, "height": 844})
            assert detail_page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            mobile_actions = detail_page.locator(".detail-mobile-actions")
            assert mobile_actions.is_visible(), "Runnable detail pages need persistent mobile actions"
            assert mobile_actions.locator("a").count() == 2
            assert mobile_actions.get_by_role("link", name=re.compile("Open demo")).get_attribute("href") == "/blueprints/json-workbench/"
            assert mobile_actions.get_by_role("link", name=re.compile("Quick start")).get_attribute("href") == "#quick-start"
            mobile_bar = mobile_actions.bounding_box()
            assert abs((mobile_bar["y"] + mobile_bar["height"]) - 844) <= 1, f"Mobile action bar must stay at the viewport bottom: {mobile_bar}"
            bottom_padding = detail_page.locator("body").evaluate("element => parseFloat(getComputedStyle(element).paddingBottom)")
            assert bottom_padding >= 76, f"Page content needs clearance below the sticky actions: {bottom_padding}"
            detail_page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            assert mobile_actions.is_visible(), "Mobile actions must remain available while scrolling"
            mobile_actions.get_by_role("link", name=re.compile("Quick start")).click()
            assert detail_page.evaluate("window.location.hash") == "#quick-start"
            detail_page.evaluate("window.scrollTo(0, 0)")
            if not args.no_screenshots:
                detail_page.screenshot(path=args.output / "json-workbench-detail-mobile.png", full_page=True)
            iframe_page = browser.new_page(viewport={"width": 1440, "height": 1000})
            demo_html = (ROOT / "blueprints" / "json-workbench" / "index.html").read_text(encoding="utf-8")
            iframe_demo_html = re.sub(r"<link[^>]*stylesheet[^>]*>", "", demo_html)
            iframe_demo_html = re.sub(r"<script[^>]*src=[^>]*></script>", "", iframe_demo_html)
            def serve_iframe_route(route):
                if route.request.url.endswith("/blueprint/json-workbench/"):
                    route.fulfill(status=200, content_type="text/html", body=detail_html)
                elif route.request.url.endswith("/blueprints/json-workbench/"):
                    route.fulfill(status=200, content_type="text/html", body=iframe_demo_html)
                else:
                    route.fulfill(status=404, body="not found")
            iframe_page.route("https://atlas-test.example/**", serve_iframe_route)
            iframe_page.goto("https://atlas-test.example/blueprint/json-workbench/", wait_until="domcontentloaded", timeout=10000)
            demo_frame = iframe_page.frame_locator("#live-demo iframe")
            demo_frame.locator("h1").wait_for()
            assert "Make JSON" in demo_frame.locator("h1").inner_text()
            iframe_page.close()
            concept_page = browser.new_page(viewport={"width": 390, "height": 844})
            concept_html = (ROOT / "dist" / "blueprint" / "saas-conversion" / "index.html").read_text(encoding="utf-8")
            concept_html = concept_html.replace('<link rel="stylesheet" href="/styles.css">', "")
            concept_page.set_content(concept_html, wait_until="domcontentloaded", timeout=10000)
            concept_page.add_style_tag(content=css)
            assert concept_page.locator('meta[name="robots"]').get_attribute("content") == "noindex,follow"
            assert "not a runnable demo" in concept_page.locator(".detail-concept-art").inner_text().lower()
            assert concept_page.locator("body").get_attribute("class") == "detail-page is-concept"
            assert concept_page.locator(".detail-mobile-actions").count() == 0
            assert_accessible_semantics(concept_page, "concept detail page")
            assert concept_page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            concept_page.close()
            detail_page.close()

            for blueprint_id, slug, demo_path in [
                ("commerce-store", "commerce-storefront", "/blueprints/commerce-storefront/"),
                ("analytics-dashboard", "operations-dashboard", "/blueprints/operations-dashboard/"),
                ("local-booking", "appointment-booking", "/blueprints/appointment-booking/"),
                ("creator-portfolio", "creative-portfolio", "/blueprints/creative-portfolio/"),
            ]:
                product_page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
                product_html = (ROOT / "dist" / "blueprint" / blueprint_id / "index.html").read_text(encoding="utf-8")
                product_html = product_html.replace('<link rel="stylesheet" href="/styles.css">', "")
                image_bytes = base64.b64encode((ROOT / "assets" / "previews" / f"{slug}-desktop.webp").read_bytes()).decode("ascii")
                product_html = product_html.replace(f'src="/assets/previews/{slug}-desktop.webp"', f'src="data:image/webp;base64,{image_bytes}"')
                product_page.set_content(product_html, wait_until="domcontentloaded", timeout=10000)
                product_page.add_style_tag(content=css)
                preview = product_page.locator(".detail-preview-image")
                assert preview.count() == 1, f"{blueprint_id} detail page must use its real browser capture"
                assert preview.get_attribute("alt") and "browser-captured" in preview.get_attribute("alt").lower()
                assert preview.evaluate("image => image.complete && image.naturalWidth > 0"), f"{blueprint_id} detail preview must load"
                assert product_page.locator("#live-demo iframe").get_attribute("src") == demo_path
                assert_accessible_semantics(product_page, f"{blueprint_id} detail page")
                product_page.set_viewport_size({"width": 390, "height": 844})
                assert product_page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"{blueprint_id} detail page overflows on mobile"
                assert product_page.locator(".detail-mobile-actions").is_visible(), f"{blueprint_id} mobile actions must remain available"
                product_page.close()

            for blueprint_id in [
                "json-workbench", "devtool-launch-kit", "micro-saas-marketing-kit", "service-agency-leadgen-kit",
                "commerce-store", "analytics-dashboard", "local-booking", "creator-portfolio", "forma-modular-desk-configurator", "tracepath-api-lifecycle-explainer",
            ]:
                buyer_page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
                buyer_html = (ROOT / "dist" / "blueprint" / blueprint_id / "index.html").read_text(encoding="utf-8")
                buyer_html = buyer_html.replace('<link rel="stylesheet" href="/styles.css">', "")
                buyer_page.set_content(buyer_html, wait_until="domcontentloaded", timeout=10000)
                buyer_page.add_style_tag(content=css)
                assert buyer_page.locator("#buyer-fit").count() == 1, f"{blueprint_id} must explain buyer fit and non-fit"
                assert buyer_page.locator(".detail-art-direction strong").count() == 1, f"{blueprint_id} must expose its product-specific visual direction"
                assert f"detail-theme-{blueprint_id}" in buyer_page.locator("body").get_attribute("class"), f"{blueprint_id} must have its own art-direction theme"
                assert buyer_page.locator(".detail-buyer-card.is-fit").count() == 1
                assert buyer_page.locator(".detail-buyer-card.is-not-fit").count() == 1
                assert buyer_page.locator("#production-handoff").count() == 1, f"{blueprint_id} must document production handoff"
                assert buyer_page.locator("#quick-start").count() == 1
                assert buyer_page.locator("#technical-boundaries").count() == 1
                assert buyer_page.get_by_role("link", name="Buyer fit").count() == 1
                assert buyer_page.get_by_role("link", name="Production handoff").count() == 1
                assert "Prerequisites" in buyer_page.locator("#implementation").inner_text()
                implementation_facts = buyer_page.locator("#implementation").inner_text()
                assert "Declared runtime dependencies" in implementation_facts
                assert "Data handling" in implementation_facts
                assert "None declared in package manifest" in implementation_facts
                if blueprint_id in ("forma-modular-desk-configurator", "tracepath-api-lifecycle-explainer"):
                    live_preview = buyer_page.locator("#live-demo iframe")
                    assert live_preview.count() == 1, f"{blueprint_id} detail hero must expose its real interactive demo"
                    assert live_preview.get_attribute("src") == f"/blueprints/{blueprint_id}/"
                    assert "allow-scripts" in live_preview.get_attribute("sandbox")
                assert_accessible_semantics(buyer_page, f"{blueprint_id} buyer detail")
                buyer_page.set_viewport_size({"width": 390, "height": 844})
                assert buyer_page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"{blueprint_id} buyer detail overflows on mobile"
                buyer_page.close()


            # Full configurator journey: real module files are served through an intercepted same-origin route.
            configurator_slug = "forma-modular-desk-configurator"
            configurator_root = ROOT / "blueprints" / configurator_slug
            configurator_html = (configurator_root / "index.html").read_text(encoding="utf-8")
            configurator_css = (configurator_root / "styles.css").read_text(encoding="utf-8")
            configurator_core = (configurator_root / "core.js").read_text(encoding="utf-8")
            configurator_app = (configurator_root / "app.js").read_text(encoding="utf-8")
            config_page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
            config_page.add_init_script("""
                (() => {
                    const values = new Map();
                    const localStore = {
                        getItem: key => values.has(key) ? values.get(key) : null,
                        setItem: (key, value) => values.set(key, String(value)),
                        removeItem: key => values.delete(key),
                        clear: () => values.clear(),
                        key: index => Array.from(values.keys())[index] ?? null,
                        get length() { return values.size; }
                    };
                    Object.defineProperty(window, "localStorage", { configurable: true, value: localStore });
                    Object.defineProperty(navigator, "clipboard", {
                        configurable: true,
                        value: { writeText: async text => { window.__copiedText = text; } }
                    });
                })();
            """)
            config_page.on("pageerror", lambda error: page_errors.append(str(error)))
            config_requests = []
            config_page.on("request", lambda request: config_requests.append(request.url))
            def serve_configurator(route):
                request_url = route.request.url
                if request_url.endswith("/" + configurator_slug + "/"):
                    route.fulfill(status=200, content_type="text/html; charset=utf-8", body=configurator_html)
                elif request_url.endswith("/styles.css"):
                    route.fulfill(status=200, content_type="text/css; charset=utf-8", body=configurator_css)
                elif request_url.endswith("/core.js"):
                    route.fulfill(status=200, content_type="application/javascript; charset=utf-8", body=configurator_core)
                elif request_url.endswith("/app.js"):
                    route.fulfill(status=200, content_type="application/javascript; charset=utf-8", body=configurator_app)
                else:
                    route.fulfill(status=404, content_type="text/plain", body="not found")
            config_page.route("https://atlas-configurator.example/**", serve_configurator)
            config_page.goto("https://atlas-configurator.example/blueprints/" + configurator_slug + "/", wait_until="domcontentloaded", timeout=10000)
            assert_accessible_semantics(config_page, "FORMA configurator")
            assert config_page.locator("#price-total").inner_text().strip() == "$450.00"
            assert config_page.locator("#accessory-monitor-arm").is_disabled()
            assert config_page.locator("#accessory-drawer").is_disabled()
            if not args.no_screenshots:
                config_page.screenshot(path=args.output / "forma-configurator-desktop-1440w.jpg", type="jpeg", quality=82, full_page=True)

            initial_surface_path = config_page.locator("#tabletop-surface").get_attribute("d")
            config_page.locator("#width").select_option("160")
            assert config_page.locator("#validation").get_attribute("data-state") == "invalid"
            assert "requires a reinforced" in config_page.locator("#validation").inner_text()
            assert config_page.locator("#price-total").inner_text() == "Resolve choices"
            assert config_page.locator("#frame-type").locator('option[value="standard"]').is_disabled()
            config_page.locator("#frame-type").select_option("reinforced")
            config_page.locator("#depth").select_option("70")
            config_page.locator("#material").select_option("walnut")
            config_page.locator("#frame-finish").select_option("graphite")
            config_page.locator("#accessory-cable-tray").check()
            config_page.locator("#accessory-monitor-arm").check()
            config_page.locator("#accessory-drawer").check()
            assert config_page.locator("#validation").get_attribute("data-state") == "valid"
            assert config_page.locator("#price-total").inner_text() == "$1,065.00"
            assert config_page.locator("#tabletop-surface").get_attribute("fill") == "#6b4939"
            assert config_page.locator("#tabletop-surface").get_attribute("d") != initial_surface_path
            assert config_page.locator("#monitor-arm-visual").evaluate("element => getComputedStyle(element).display") == "block"
            assert "FORMA-160-70-WAL-RF-GR-CTMADR" in config_page.locator("#configuration-reference").inner_text()
            config_page.locator("#save-config").click()
            assert config_page.locator(".saved-card").count() == 1

            config_page.locator("#width").select_option("140")
            config_page.locator("#depth").select_option("60")
            config_page.locator("#material").select_option("oak")
            config_page.locator("#frame-type").select_option("standard")
            config_page.locator("#frame-finish").select_option("matte-black")
            config_page.locator("#accessory-cable-tray").uncheck()
            config_page.locator("#accessory-monitor-arm").uncheck()
            config_page.locator("#accessory-drawer").uncheck()
            assert config_page.locator("#validation").get_attribute("data-state") == "valid"
            config_page.locator("#save-config").click()
            assert config_page.locator(".saved-card").count() == 2
            assert not config_page.locator("#comparison-table").is_hidden()
            assert config_page.locator("#comparison-table tbody tr[data-different='true']").count() >= 1
            assert config_page.locator("#save-config").is_disabled()

            config_page.locator("#copy-json").click()
            config_page.wait_for_function("window.__copiedText !== undefined")
            assert "forma-modular-desk-configurator" in config_page.evaluate("window.__copiedText")
            with config_page.expect_download(timeout=10000) as json_download_info:
                config_page.locator("#export-json").click()
            assert json_download_info.value.suggested_filename.endswith(".json")
            with config_page.expect_download(timeout=10000) as summary_download_info:
                config_page.locator("#export-summary").click()
            assert summary_download_info.value.suggested_filename.endswith(".txt")

            config_page.locator("#reset-config").click()
            assert config_page.locator("#width").input_value() == "120"
            assert config_page.locator(".saved-card").count() == 2
            config_page.set_viewport_size({"width": 390, "height": 844})
            assert config_page.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "FORMA configurator overflows on mobile"
            assert_accessible_semantics(config_page, "FORMA configurator mobile")
            if not args.no_screenshots:
                config_page.screenshot(path=args.output / "forma-configurator-mobile-390w.jpg", type="jpeg", quality=82, full_page=True)
            assert not [url for url in config_requests if not url.startswith("https://atlas-configurator.example/") and not url.startswith("blob:")], "Configurator must not request remote runtime assets or APIs"
            config_page.close()

            method_page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
            method_page.set_content(methodology, wait_until="domcontentloaded", timeout=10000)
            method_page.add_style_tag(content=css)
            assert method_page.title() == "Build methodology — Blueprint Atlas"
            assert_accessible_semantics(method_page, "methodology page")
            assert method_page.get_by_role("heading", name="From a useful idea to a build you can trust.").count() == 1
            assert method_page.get_by_text("Rights and provenance", exact=True).count() == 1
            if not args.no_screenshots:
                method_page.screenshot(path=args.output / "methodology-desktop-1440w.png", full_page=True)
            method_page.set_viewport_size({"width": 390, "height": 844})
            assert method_page.evaluate("document.documentElement.scrollWidth <= window.innerWidth")
            if not args.no_screenshots:
                method_page.screenshot(path=args.output / "methodology-mobile-390w.png", full_page=True)

            assert not page_errors, f"Unexpected JavaScript errors: {page_errors}"
            print("Browser checks passed: 15-card render, relevance search, dynamic facet counts, clear filters, detail dialog, shareable deep links, Agent Skill copy, embedded runnable demos, crawlable detail pages, buyer-fit and production-handoff guidance on all eleven runnable detail pages, responsive detail pages, brief generation, Markdown download, mobile navigation, methodology page, no horizontal overflow, no page errors.")
            print(f"Downloaded brief: {download.suggested_filename}")
            if not args.no_screenshots:
                print(f"Screenshots and sample output: {args.output}")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
