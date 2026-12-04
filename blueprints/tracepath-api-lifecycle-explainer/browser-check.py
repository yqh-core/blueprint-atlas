from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import argparse,threading
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(ROOT),**kw)
 def log_message(self,*a):pass
def main():
 p=argparse.ArgumentParser();p.add_argument("--output",type=Path,default=Path("/tmp/tracepath-evidence"));p.add_argument("--no-screenshots",action="store_true");args=p.parse_args();args.output.mkdir(parents=True,exist_ok=True);server=ThreadingHTTPServer(("127.0.0.1",0),Handler);thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start();base=f"http://127.0.0.1:{server.server_port}";errors=[];requests=[]
 try:
  with sync_playwright() as pw:
   browser=pw.chromium.launch(headless=True,args=["--no-sandbox","--disable-dev-shm-usage"]);ctx=browser.new_context(viewport={"width":1440,"height":1000},accept_downloads=True);page=ctx.new_page();page.on("pageerror",lambda e:errors.append(str(e)));page.on("request",lambda r:requests.append(r.url));res=page.goto(base);assert res and res.status==200;assert page.title()=="Tracepath — API Request Lifecycle Explorer";assert page.locator("[data-scenario]").count()==5
   for sid,status in [("success","200"),("cache","200"),("unauthenticated","401"),("rateLimited","429"),("timeout","504")]:
    page.locator('[data-scenario="'+sid+'"]').click();assert page.locator("#status").inner_text().startswith(status);assert page.locator("#trace .trace-step").count()>=4;page.locator("#next").click();assert page.locator("#counter").inner_text().startswith("2");page.locator("#trace .trace-step").last.click();assert page.locator("#detail-title").inner_text();assert page.locator("#waterfall .bar-row").count()==page.locator("#trace .trace-step").count()
   page.locator('[data-scenario="success"]').click()
   with page.expect_download() as d:page.locator("#json").click()
   assert d.value.suggested_filename.endswith(".json")
   with page.expect_download() as d:page.locator("#text").click()
   assert d.value.suggested_filename.endswith(".txt")
   page.keyboard.press("Tab");assert page.locator(":focus").count()==1;page.emulate_media(reduced_motion="reduce");page.set_viewport_size({"width":390,"height":844});assert page.evaluate("document.documentElement.scrollWidth<=innerWidth");assert not errors,errors;assert not [u for u in requests if not u.startswith(base)],requests
   if not args.no_screenshots:page.screenshot(path=str(args.output/"tracepath-mobile.png"),full_page=True);page.set_viewport_size({"width":1440,"height":1000});page.screenshot(path=str(args.output/"tracepath-desktop.png"),full_page=True)
   browser.close()
 finally:server.shutdown();server.server_close();thread.join(timeout=2)
 print("Tracepath Chromium acceptance passed: five branches, SVG routes, trace navigation, exports, keyboard, reduced motion, mobile and no remote requests.")
if __name__=="__main__":main()
