#!/usr/bin/env python3
from __future__ import annotations
import argparse,threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
def main():
 parser=argparse.ArgumentParser();parser.add_argument("--output",type=Path,default=None);args=parser.parse_args()
 server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(ROOT)));thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start();base=f"http://127.0.0.1:{server.server_address[1]}/"
 try:
  with sync_playwright() as p:
   browser=p.chromium.launch(headless=True)
   try:
    page=browser.new_page(viewport={"width":1440,"height":1000});errors=[];external=[]
    page.on("pageerror",lambda e:errors.append(str(e)));page.on("request",lambda r:external.append(r.url) if "127.0.0.1" not in r.url else None)
    page.goto(base);assert "Northline Studio" in page.title();assert "Make your next" in page.locator("h1").inner_text()
    if args.output:args.output.mkdir(parents=True,exist_ok=True);page.screenshot(path=str(args.output/"agency-desktop.png"),full_page=True)
    page.goto(base+"work.html");assert page.locator(".case-grid article:visible").count()==3
    page.locator('[data-filter="strategy"]').click();assert page.locator('[data-filter="strategy"]').get_attribute("aria-pressed")=="true";assert page.locator(".case-grid article:visible").count()==1
    page.locator('[data-filter="all"]').click();assert page.locator('[data-filter="all"]').get_attribute("aria-pressed")=="true";assert page.locator(".case-grid article:visible").count()==3
    page.goto(base+"pricing.html");page.locator('[data-package="Foundation"]').click();assert "Foundation package" in page.locator("#package-title").inner_text();assert "Foundation" in page.locator("#package-link").get_attribute("href")
    page.locator('[data-package="Custom"]').click();assert "Custom scope" in page.locator("#package-title").inner_text()
    page.goto(base+"contact.html");assert page.locator("#project-form").count()==1
    page.locator('input[name="name"]').fill("Alex Morgan");page.locator('input[name="email"]').fill("alex@example.com");page.locator('select[name="service"]').select_option(label="Website design and build");page.locator('textarea[name="brief"]').fill("We need a clearer website for our specialist service offer.")
    page.locator('#project-form button[type="submit"]').click();assert "does not send or store" in page.locator("#form-status").inner_text()
    for route in ["services.html","process.html","about.html"]:
     page.goto(base+route);assert page.locator("h1").count()==1
    page.goto(base);page.set_viewport_size({"width":390,"height":844});assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if args.output:page.screenshot(path=str(args.output/"agency-mobile.png"),full_page=True)
    page.locator(".menu").click();assert page.locator(".menu").get_attribute("aria-expanded")=="true";assert page.locator("header nav").is_visible()
    assert not errors,errors;assert not external,external
    print(f"Service/Agency kit passed Chromium {browser.version}: seven routes, case filters, package selector, enquiry validation, mobile navigation, no overflow, no console errors or external requests.")
   finally:browser.close()
 finally:server.shutdown();server.server_close();thread.join(timeout=2)
if __name__=="__main__":main()
