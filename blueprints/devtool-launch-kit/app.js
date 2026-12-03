const payloads = {
  evt_01: {
    name: "invoice.payment_failed",
    id: "evt_demo_01",
    status: "failed",
    code: "FAILED · 500",
    attempts: "3",
    message: "Endpoint returned 500 · timeout after 8s",
    body: {
      id: "evt_demo_01",
      type: "invoice.payment_failed",
      created: "2026-12-02T10:42:18Z",
      data: { customer: "cus_8KQ2", invoice: "inv_1042", amount_due: 4900, currency: "usd" }
    }
  },
  evt_02: {
    name: "customer.created",
    id: "evt_demo_02",
    status: "ok",
    code: "DELIVERED · 200",
    attempts: "1",
    message: "Endpoint returned 200 · delivered in 184ms",
    body: {
      id: "evt_demo_02",
      type: "customer.created",
      created: "2026-12-02T10:26:03Z",
      data: { customer: "cus_91QZ", email: "alex@example.test", plan: "starter" }
    }
  },
  evt_03: {
    name: "checkout.completed",
    id: "evt_demo_03",
    status: "ok",
    code: "DELIVERED · 200",
    attempts: "1",
    message: "Endpoint returned 200 · delivered in 92ms",
    body: {
      id: "evt_demo_03",
      type: "checkout.completed",
      created: "2026-12-02T10:02:41Z",
      data: { session: "cs_demo_03", customer: "cus_91QZ", total: 2900, currency: "usd" }
    }
  }
};

const eventButtons = [...document.querySelectorAll("[data-event]")];
const eventName = document.querySelector("#event-name");
const eventId = document.querySelector("#event-id");
const eventAttempts = document.querySelector("#event-attempts");
const eventStatus = document.querySelector("#event-status");
const statusPill = document.querySelector("#event-status-pill");
const payloadJson = document.querySelector("#payload-json");
let selectedEvent = "evt_01";
let replayCount = 0;

function selectEvent(id) {
  const event = payloads[id];
  if (!event || !eventName || !eventId || !eventAttempts || !eventStatus || !statusPill || !payloadJson) return;
  selectedEvent = id;
  replayCount = 0;
  eventButtons.forEach(button => {
    const active = button.dataset.event === id;
    button.classList.toggle("selected", active);
    button.setAttribute("aria-pressed", String(active));
  });
  eventName.textContent = event.name;
  eventId.textContent = event.id;
  eventAttempts.textContent = event.attempts;
  eventStatus.textContent = event.message;
  statusPill.textContent = event.code;
  statusPill.className = "status-pill " + (event.status === "failed" ? "failed" : "ok");
  payloadJson.textContent = JSON.stringify(event.body, null, 2);
}

eventButtons.forEach(button => button.addEventListener("click", () => selectEvent(button.dataset.event)));

const replayButton = document.querySelector("#replay-event");
if (replayButton) {
  replayButton.addEventListener("click", () => {
    replayCount += 1;
    const event = payloads[selectedEvent];
    eventAttempts.textContent = String(Number(event.attempts) + replayCount);
    eventStatus.textContent = "Replay simulated successfully · attempt " + (Number(event.attempts) + replayCount);
    statusPill.textContent = "REPLAYED · 200";
    statusPill.className = "status-pill ok";
    showToast("Replay simulated · no request sent");
  });
}

const refreshButton = document.querySelector("#refresh-events");
if (refreshButton) refreshButton.addEventListener("click", () => {
  selectEvent(selectedEvent);
  showToast("Local sample events refreshed");
});

const snippets = {
  node: '<span class="code-muted">// Send a sample event</span>\n<span class="code-purple">await</span> fetch(<span class="code-green">"https://api.example.test/events"</span>, {\n  method: <span class="code-green">"POST"</span>,\n  headers: { <span class="code-green">"content-type"</span>: <span class="code-green">"application/json"</span> },\n  body: JSON.stringify({\n    type: <span class="code-green">"invoice.payment_failed"</span>,\n    customer: <span class="code-green">"cus_demo_01"</span>\n  })\n});',
  python: '<span class="code-muted"># Send a sample event</span>\n<span class="code-purple">import</span> requests\n\nrequests.post(\n    <span class="code-green">"https://api.example.test/events"</span>,\n    json={<span class="code-green">"type"</span>: <span class="code-green">"invoice.payment_failed"</span>,\n         <span class="code-green">"customer"</span>: <span class="code-green">"cus_demo_01"</span>}\n)',
  curl: '<span class="code-muted"># Send a sample event</span>\ncurl -X POST <span class="code-green">https://api.example.test/events</span> \\\n  -H <span class="code-green">"content-type: application/json"</span> \\\n  -d <span class="code-green">\'{"type":"invoice.payment_failed","customer":"cus_demo_01"}\'</span>'
};

const codeSample = document.querySelector("#code-sample");
const codeLanguage = document.querySelector("#code-language");
document.querySelectorAll("[data-code]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-code]").forEach(tab => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    if (codeSample) codeSample.innerHTML = snippets[button.dataset.code];
    if (codeLanguage) codeLanguage.textContent = button.dataset.code.toUpperCase() + (button.dataset.code === "curl" ? " · SHELL" : " · " + button.dataset.code.toUpperCase());
  });
});

function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copy);
    if (!target) return;
    const text = target.innerText || target.textContent || "";
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied to clipboard");
    } catch {
      showToast("Select and copy the text manually");
    }
  });
});

const billingToggle = document.querySelector("#billing-toggle");
function updateBilling() {
  if (!billingToggle) return;
  const annual = billingToggle.checked;
  document.querySelectorAll("[data-monthly][data-annual]").forEach(price => {
    price.textContent = annual ? price.dataset.annual : price.dataset.monthly;
  });
  const label = document.querySelector("#billing-label");
  if (label) label.textContent = annual ? "Annual billing · sample 20% saving" : "Monthly billing";
}
if (billingToggle) {
  billingToggle.addEventListener("change", updateBilling);
  updateBilling();
}

const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector(".main-nav");
if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
}

if (payloadJson) selectEvent("evt_01");
