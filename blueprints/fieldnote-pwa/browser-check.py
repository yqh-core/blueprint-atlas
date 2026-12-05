from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import argparse,json,threading
from playwright.sync_api import sync_playwright

ROOT=Path(__file__).resolve().parent
class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs): super().__init__(*args,directory=str(ROOT),**kwargs)
 def end_headers(self):
  self.send_header("Service-Worker-Allowed","/")
  super().end_headers()
 def log_message(self,*args): pass

def main():
 parser=argparse.ArgumentParser()
 parser.add_argument("--output",type=Path,default=Path("/tmp/fieldnote-pwa-evidence"))
 parser.add_argument("--no-screenshots",action="store_true")
 args=parser.parse_args()
 args.output.mkdir(parents=True,exist_ok=True)
 server=ThreadingHTTPServer(("127.0.0.1",0),Handler)
 thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
 base="http://127.0.0.1:"+str(server.server_port)
 errors=[];requests=[]
 try:
  with sync_playwright() as playwright:
   browser=playwright.chromium.launch(headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
   context=browser.new_context(viewport={"width":1440,"height":1000},accept_downloads=True)
   page=context.new_page()
   page.on("pageerror",lambda error:errors.append(str(error)))
   page.on("request",lambda request:requests.append(request.url))
   response=page.goto(base,wait_until="networkidle")
   assert response and response.status==200
   assert page.title()=="Fieldnote — Offline Worklog"
   manifest=page.evaluate("""async()=>{const response=await fetch('./manifest.webmanifest');return await response.json()}""")
   assert manifest["display"]=="standalone" and manifest["start_url"]=="./" and manifest["scope"]=="./"
   assert any(icon["sizes"]=="192x192" for icon in manifest["icons"])
   assert any(icon["sizes"]=="512x512" for icon in manifest["icons"])
   for icon in ["./icons/icon-192.svg","./icons/icon-512.svg"]:
    assert page.evaluate("async url=>(await fetch(url)).ok",icon)
   page.evaluate("() => navigator.serviceWorker.ready")
   page.wait_for_function("navigator.serviceWorker.controller!==null",timeout=10000)
   registration=page.evaluate("""async()=>{const r=await navigator.serviceWorker.getRegistration('./');return {active:!!r?.active,scope:r?.scope,controller:!!navigator.serviceWorker.controller}}""")
   assert registration["active"] and registration["controller"] and registration["scope"].endswith("/")
   assert page.locator("#task-list .task-card").count()==4
   assert page.locator("#open-count").inner_text()=="3"
   assert "Offline ready" in page.locator("#network-status").inner_text()
   page.locator("#task-title").fill("Confirm north entrance access")
   page.locator("#task-category").select_option(label="Inspection")
   page.locator("#task-note").fill("Check the access route and record any issue.")
   page.locator("#task-form button[type=submit]").click()
   task=page.locator('[data-task-id]').filter(has_text="Confirm north entrance access")
   # The submit handler awaits an IndexedDB transaction before it re-renders the queue.
   # Wait for the committed UI state instead of racing the asynchronous save.
   task.wait_for(state="visible",timeout=5000)
   assert task.count()==1
   page.wait_for_function("document.querySelector('#open-count').textContent==='4'",timeout=5000)
   task.locator('[data-action="toggle"]').click()
   page.wait_for_function("document.querySelector('#done-count').textContent==='2'",timeout=5000)
   page.locator('[data-filter="done"]').click()
   page.wait_for_function("document.querySelectorAll('#task-list .task-card').length===2",timeout=5000)
   assert page.locator("#task-list .task-card").count()==2
   page.locator('[data-filter="all"]').click()
   page.locator("#task-search").fill("north entrance")
   assert page.locator("#task-list .task-card").count()==1
   page.locator("#task-search").fill("")
   with page.expect_download() as download:
    page.locator("#export-data").click()
   backup=args.output/download.value.suggested_filename
   download.value.save_as(str(backup))
   exported=json.loads(backup.read_text(encoding="utf-8"))
   assert exported["format"]=="fieldnote.local-worklog" and exported["schemaVersion"]=="1.0.0"
   assert any(item["title"]=="Confirm north entrance access" and item["completed"] for item in exported["tasks"])
   page.reload(wait_until="networkidle")
   task=page.locator('[data-task-id]').filter(has_text="Confirm north entrance access")
   task.wait_for(state="visible",timeout=5000)
   assert task.count()==1
   task.locator('[data-action="delete"]').click()
   task.wait_for(state="detached",timeout=5000)
   assert page.locator('[data-task-id]').filter(has_text="Confirm north entrance access").count()==0
   page.locator("#install-help").click()
   assert page.locator("#install-dialog").evaluate("el=>el.open")
   page.locator("#close-install-done").click()
   page.evaluate("""()=>{const e=new Event('beforeinstallprompt',{cancelable:true});e.prompt=async()=>{window.__installPromptCalled=true};e.userChoice=Promise.resolve({outcome:'accepted',platform:'web'});window.dispatchEvent(e)}""")
   page.locator("#install-app").click()
   assert page.evaluate("window.__installPromptCalled===true")
   page.wait_for_timeout(100)
   page.set_viewport_size({"width":390,"height":844})
   assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
   assert page.evaluate("document.body.scrollWidth<=innerWidth")
   page.emulate_media(reduced_motion="reduce")
   context.set_offline(True)
   page.reload(wait_until="domcontentloaded")
   page.wait_for_selector("#task-list")
   page.wait_for_function("document.querySelectorAll('#task-list [data-task-id]').length===4",timeout=5000)
   assert "Offline now" in page.locator("#network-status").inner_text()
   assert page.locator('[data-task-id]').count()==4
   assert page.locator("#export-data").is_visible()
   assert not [url for url in requests if not url.startswith(base)],requests
   assert not errors,errors
   if not args.no_screenshots:
    page.screenshot(path=str(args.output/"fieldnote-pwa-mobile.png"),full_page=True)
    context.set_offline(False)
    page.set_viewport_size({"width":1440,"height":1000})
    page.screenshot(path=str(args.output/"fieldnote-pwa-desktop.png"),full_page=True)
   browser.close()
 finally:
  server.shutdown();server.server_close();thread.join(timeout=2)
 print("Fieldnote PWA Chromium acceptance passed: manifest/icons, service worker, install UX, task CRUD, IndexedDB persistence, JSON backup, offline reload, no remote requests and responsive layouts.")

if __name__=="__main__": main()
