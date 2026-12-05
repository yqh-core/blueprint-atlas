const DB_NAME="fieldnote-local-worklog";
const DB_VERSION=1;
const SEED_KEY="fieldnote-seeded-v1";
const $=selector=>document.querySelector(selector);
let db;
let tasks=[];
let activeFilter="all";
let searchText="";
let installPrompt=null;
let waitingWorker=null;
let toastHandle;

const seedTasks=[
 {id:"sample-site-entry",title:"Walk the east entrance",category:"Site visit",note:"Check access, safety signage and the visitor route. Record anything that needs a follow-up.",completed:false,createdAt:"2026-12-05T08:15:00.000Z",sample:true},
 {id:"sample-inspection",title:"Review the equipment checklist",category:"Inspection",note:"Confirm the inspection points are covered before leaving the site.",completed:false,createdAt:"2026-12-05T07:40:00.000Z",sample:true},
 {id:"sample-inventory",title:"Count the marked supply cabinet",category:"Inventory",note:"Reconcile the labelled items and note any shortage for the next visit.",completed:false,createdAt:"2026-12-04T14:20:00.000Z",sample:true},
 {id:"sample-follow-up",title:"Send the visit summary",category:"Follow-up",note:"Share the agreed next actions with the site contact.",completed:true,createdAt:"2026-12-04T10:30:00.000Z",sample:true}
];

function requestResult(request){
 return new Promise((resolve,reject)=>{
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error||new Error("Local database request failed."));
 });
}
function openDatabase(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open(DB_NAME,DB_VERSION);
  request.onupgradeneeded=()=>{
   const database=request.result;
   if(!database.objectStoreNames.contains("tasks"))database.createObjectStore("tasks",{keyPath:"id"});
   if(!database.objectStoreNames.contains("meta"))database.createObjectStore("meta",{keyPath:"key"});
  };
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error||new Error("This browser could not open local storage."));
 });
}
function transactionDone(transaction){
 return new Promise((resolve,reject)=>{
  transaction.oncomplete=()=>resolve();
  transaction.onerror=()=>reject(transaction.error||new Error("Local save failed."));
  transaction.onabort=()=>reject(transaction.error||new Error("Local save was cancelled."));
 });
}
async function seedIfNeeded(){
 const read=db.transaction("meta","readonly");
 const marker=await requestResult(read.objectStore("meta").get(SEED_KEY));
 await transactionDone(read);
 if(marker?.value)return;
 const tx=db.transaction(["tasks","meta"],"readwrite");
 const taskStore=tx.objectStore("tasks");
 seedTasks.forEach(task=>taskStore.put(task));
 tx.objectStore("meta").put({key:SEED_KEY,value:true});
 await transactionDone(tx);
}
async function loadTasks(){
 const tx=db.transaction("tasks","readonly");
 const values=await requestResult(tx.objectStore("tasks").getAll());
 await transactionDone(tx);
 tasks=values.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));
 render();
}
async function saveTask(task){
 const tx=db.transaction("tasks","readwrite");
 tx.objectStore("tasks").put(task);
 await transactionDone(tx);
}
async function deleteTask(id){
 const tx=db.transaction("tasks","readwrite");
 tx.objectStore("tasks").delete(id);
 await transactionDone(tx);
}
function shortDate(value){
 const date=new Date(value);
 if(Number.isNaN(date.getTime()))return "Recently added";
 return new Intl.DateTimeFormat(undefined,{month:"short",day:"numeric"}).format(date);
}
function makeTaskCard(task){
 const article=document.createElement("article");
 article.className="task-card"+(task.completed?" is-done":"");
 article.dataset.taskId=task.id;
 const toggle=document.createElement("button");
 toggle.type="button";toggle.className="task-toggle";
 toggle.dataset.action="toggle";toggle.setAttribute("aria-pressed",String(Boolean(task.completed)));
 toggle.setAttribute("aria-label",task.completed?"Mark "+task.title+" as open":"Mark "+task.title+" as complete");
 toggle.textContent="✓";
 const content=document.createElement("div");content.className="task-copy";
 const meta=document.createElement("div");meta.className="task-meta";
 const category=document.createElement("span");category.className="task-category";category.textContent=task.category||"Other";
 const date=document.createElement("span");date.className="task-age";date.textContent=shortDate(task.createdAt);
 meta.append(category,date);
 const title=document.createElement("h3");title.textContent=task.title;
 const note=document.createElement("p");note.textContent=task.note||"No extra context added.";
 content.append(meta,title,note);
 const actions=document.createElement("div");actions.className="task-actions";
 const remove=document.createElement("button");remove.type="button";remove.className="task-delete";remove.dataset.action="delete";remove.setAttribute("aria-label","Delete "+task.title);remove.textContent="×";
 actions.append(remove);
 article.append(toggle,content,actions);
 return article;
}
function filteredTasks(){
 return tasks.filter(task=>{
  if(activeFilter==="open"&&task.completed)return false;
  if(activeFilter==="done"&&!task.completed)return false;
  if(searchText){
   const haystack=(task.title+" "+task.note+" "+task.category).toLowerCase();
   if(!haystack.includes(searchText))return false;
  }
  return true;
 });
}
function render(){
 const open=tasks.filter(task=>!task.completed).length;
 const done=tasks.length-open;
 $("#open-count").textContent=String(open);
 $("#done-count").textContent=String(done);
 $("#rail-open-count").textContent=String(open);
 $("#queue-count").textContent=String(tasks.length).padStart(2,"0")+" ITEMS";
 const list=$("#task-list");
 list.replaceChildren();
 const visible=filteredTasks();
 visible.forEach(task=>list.append(makeTaskCard(task)));
 $("#empty-state").hidden=visible.length!==0;
}
function showToast(message){
 const toast=$("#toast");
 toast.textContent=message;
 toast.classList.add("is-visible");
 clearTimeout(toastHandle);
 toastHandle=setTimeout(()=>toast.classList.remove("is-visible"),2600);
}
function setConnection(){
 const online=navigator.onLine;
 const chip=$("#network-status");
 chip.classList.toggle("is-offline",!online);
 chip.querySelector("span:last-child").textContent=online?"Offline ready · Local storage":"Offline now · Changes stay here";
}
function showInstallHelp(){
 const dialog=$("#install-dialog");
 if(!dialog.open)dialog.showModal();
}
async function installApp(){
 if(!installPrompt){showInstallHelp();return;}
 const prompt=installPrompt;
 installPrompt=null;
 try{
  await prompt.prompt();
  const choice=await prompt.userChoice;
  if(choice?.outcome==="accepted")showToast("Fieldnote installation accepted.");
  else showToast("You can install Fieldnote from your browser menu.");
 }catch(error){showInstallHelp();}
}
function offerUpdate(registration){
 waitingWorker=registration.waiting;
 if(waitingWorker)$("#update-banner").hidden=false;
}
async function registerServiceWorker(){
 if(!("serviceWorker" in navigator))return;
 try{
  const registration=await navigator.serviceWorker.register("./sw.js",{scope:"./"});
  if(registration.waiting)offerUpdate(registration);
  registration.addEventListener("updatefound",()=>{
   const worker=registration.installing;
   if(!worker)return;
   worker.addEventListener("statechange",()=>{
    if(worker.state==="installed"&&navigator.serviceWorker.controller)offerUpdate(registration);
   });
  });
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
   if(window.__fieldnoteReloading)return;
   window.__fieldnoteReloading=true;
   window.location.reload();
  });
 }catch(error){
  showToast("Offline caching is unavailable in this browser session.");
 }
}
function exportData(){
 const payload={
  format:"fieldnote.local-worklog",
  schemaVersion:"1.0.0",
  exportedAt:new Date().toISOString(),
  storage:"IndexedDB on this device; no cloud sync",
  tasks:tasks.map(task=>({...task}))
 };
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);
 const link=document.createElement("a");
 link.href=url;link.download="fieldnote-worklog-backup.json";
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
 showToast("Your local worklog backup is ready.");
}
async function onTaskSubmit(event){
 event.preventDefault();
 const form=event.currentTarget;
 const title=$("#task-title").value.trim();
 if(!title){$("#task-title").focus();return;}
 const task={
  id:crypto.randomUUID?crypto.randomUUID():"fieldnote-"+Date.now()+"-"+Math.random().toString(16).slice(2),
  title,
  category:$("#task-category").value,
  note:$("#task-note").value.trim(),
  completed:false,
  createdAt:new Date().toISOString(),
  sample:false
 };
 try{
  await saveTask(task);
  tasks.unshift(task);
  activeFilter="all";
  document.querySelectorAll(".filter-tab").forEach(button=>{
   const selected=button.dataset.filter==="all";
   button.classList.toggle("is-selected",selected);
   button.setAttribute("aria-pressed",String(selected));
  });
  searchText="";$("#task-search").value="";
  render();form.reset();$("#task-title").focus();
  showToast("Task saved on this device.");
 }catch(error){showToast("Couldn't save this task. Check browser storage and try again.");}
}
async function handleTaskAction(event){
 const button=event.target.closest("button[data-action]");
 if(!button)return;
 const card=button.closest("[data-task-id]");
 const task=tasks.find(item=>item.id===card?.dataset.taskId);
 if(!task)return;
 try{
  if(button.dataset.action==="toggle"){
   const updated={...task,completed:!task.completed};
   await saveTask(updated);
   tasks=tasks.map(item=>item.id===task.id?updated:item);
   render();
   showToast(updated.completed?"Task marked complete.":"Task moved back to open.");
  }else if(button.dataset.action==="delete"){
   await deleteTask(task.id);
   tasks=tasks.filter(item=>item.id!==task.id);
   render();showToast("Task removed from this device.");
  }
 }catch(error){showToast("The change couldn't be saved. Please try again.");}
}
function bindEvents(){
 $("#task-form").addEventListener("submit",onTaskSubmit);
 $("#task-list").addEventListener("click",handleTaskAction);
 $("#task-search").addEventListener("input",event=>{searchText=event.target.value.trim().toLowerCase();render();});
 document.querySelectorAll(".filter-tab").forEach(button=>button.addEventListener("click",()=>{
  activeFilter=button.dataset.filter;
  document.querySelectorAll(".filter-tab").forEach(tab=>{
   const selected=tab===button;tab.classList.toggle("is-selected",selected);tab.setAttribute("aria-pressed",String(selected));
  });
  render();
 }));
 $("#export-data").addEventListener("click",exportData);
 $("#install-app").addEventListener("click",installApp);
 $("#install-help").addEventListener("click",showInstallHelp);
 $("#close-install-help").addEventListener("click",()=>$("#install-dialog").close());
 $("#close-install-done").addEventListener("click",()=>$("#install-dialog").close());
 $("#apply-update").addEventListener("click",()=>{
  if(waitingWorker)waitingWorker.postMessage({type:"SKIP_WAITING"});
 });
 window.addEventListener("online",setConnection);
 window.addEventListener("offline",setConnection);
 window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();installPrompt=event;
  $("#install-app").classList.add("has-install-prompt");
  $("#install-app").setAttribute("aria-label","Install Fieldnote");
 });
 window.addEventListener("appinstalled",()=>{
  installPrompt=null;showToast("Fieldnote is installed and ready.");
 });
}
async function start(){
 bindEvents();setConnection();
 try{
  db=await openDatabase();
  await seedIfNeeded();
  await loadTasks();
  if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
 }catch(error){
  $("#task-list").innerHTML="";
  $("#empty-state").hidden=false;
  $("#empty-state").querySelector("strong").textContent="Local storage could not open.";
  $("#empty-state").querySelector("p").textContent="Use a modern browser with site storage enabled. Your information has not been sent anywhere.";
  showToast("Fieldnote needs browser storage to save tasks.");
 }
 registerServiceWorker();
}
start();
