#!/usr/bin/env python3
from __future__ import annotations
import argparse
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent
class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args): pass
def main():
 parser=argparse.ArgumentParser();parser.add_argument("--output",type=Path,default=None);args=parser.parse_args()
 if args.output:args.output.mkdir(parents=True,exist_ok=True)
 server=ThreadingHTTPServer(("127.0.0.1",0),partial(Quiet,directory=str(ROOT)));thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start();base=f"http://127.0.0.1:{server.server_address[1]}/"
 try:
  with sync_playwright() as p:
   browser=p.chromium.launch(headless=True)
   try:
    page=browser.new_page(viewport={"width":1440,"height":950});errors=[];external=[]
    page.on("pageerror",lambda e:errors.append(str(e)));page.on("request",lambda r:external.append(r.url) if "127.0.0.1" not in r.url else None)
    page.goto(base);assert "SignalDesk" in page.title();assert page.locator("[data-theme]").count()==3
    if args.output:page.screenshot(path=str(args.output/"micro-saas-desktop.png"))
    page.locator('[data-theme="reporting"]').click();assert page.locator("#theme-count").inner_text()=="27";assert "weekly summary" in page.locator("#quotes").inner_text()
    page.locator('[data-theme="exports"]').click();assert "CSV" in page.locator("#theme-action").inner_text()
    page.locator("#priority").click();assert page.locator("#priority").get_attribute("aria-pressed")=="true";assert "No account or backend" in page.locator("#demo-status").inner_text()
    page.goto(base+"pricing.html");assert page.locator(".plans article").count()==3;page.locator("#billing-toggle").check();assert page.locator('[data-monthly="24"]').inner_text()=="19"
    page.goto(base+"docs/quickstart.html");assert "Run locally" in page.locator("h2").first.inner_text()
    page.goto(base+"changelog.html");assert page.locator(".changelog-item").count()==3
    page.goto(base+"privacy.html");assert "not a legal privacy notice" in page.locator(".lede").inner_text()
    page.goto(base);page.set_viewport_size({"width":390,"height":844});assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    if args.output:page.screenshot(path=str(args.output/"micro-saas-mobile.png"))
    assert not errors,errors;assert not external,external
    print("Micro-SaaS kit browser checks passed: workflow, priority, pricing, docs, changelog, privacy, mobile overflow, no console errors or external requests.")
   finally: browser.close()
 finally: server.shutdown();server.server_close();thread.join(timeout=2)
if __name__=="__main__":main()
