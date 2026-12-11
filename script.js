const whatsappNumber = "5547992669716";
const defaultWhatsappMessage = "Olá, vim pelo portfólio do Jonas e quero conversar sobre um projeto.";

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const sectionLinks = document.querySelectorAll(".main-nav a[href^='#']");
const currentYear = document.querySelector("#current-year");
const trackedSections = Array.from(document.querySelectorAll("main section[id]"));

const demoTabs = document.querySelectorAll(".demo-tab");
const demoPanels = document.querySelectorAll("[data-demo-panel]");
const demoKind = document.querySelector("#demo-kind");
const demoDescription = document.querySelector("#demo-description");
const demoPoints = document.querySelector("#demo-points");
const demoRepo = document.querySelector("#demo-repo");

const demoContent = {
  dashboard: {
    kind: "Painel de operação",
    description: "Um painel para acompanhar vendas, clientes e pedidos em uma leitura rápida.",
    points: [
      "Indicadores e registros no mesmo contexto",
      "Interação simples para testar a ideia",
      "Base pronta para evoluir com o projeto",
    ],
    contact: "https://wa.me/5547992669716?text=Ol%C3%A1%2C%20vi%20no%20portf%C3%B3lio%20um%20painel%20de%20opera%C3%A7%C3%A3o%20e%20quero%20algo%20parecido%20para%20o%20meu%20neg%C3%B3cio.",
  },
  crm: {
    kind: "Organizador de clientes",
    description: "Um quadro para acompanhar potenciais clientes, da primeira conversa ao fechamento.",
    points: [
      "Contatos vindos de atendimento, formulário e agenda",
      "Etapas que deixam o próximo passo visível",
      "Estrutura leve para uma rotina mais organizada",
    ],
    contact: "https://wa.me/5547992669716?text=Ol%C3%A1%2C%20vi%20no%20portf%C3%B3lio%20um%20organizador%20de%20clientes%20e%20quero%20algo%20parecido%20para%20o%20meu%20neg%C3%B3cio.",
  },
  chatbot: {
    kind: "Fluxo de atendimento",
    description: "Uma conversa automática para entender o que a pessoa precisa e orientar o próximo contato.",
    points: [
      "Fluxo configurável por contexto",
      "Atendimento que pode aparecer dentro do site",
      "Mensagem final pronta para continuar a conversa",
    ],
    contact: "https://wa.me/5547992669716?text=Ol%C3%A1%2C%20vi%20no%20portf%C3%B3lio%20um%20fluxo%20de%20atendimento%20e%20quero%20algo%20parecido%20para%20o%20meu%20neg%C3%B3cio.",
  },
};

const chatReplies = {
  site: {
    label: "Preciso de um site",
    reply: "Começaria pela história: o que precisa ser entendido, lembrado e feito na primeira visita.",
  },
  crm: {
    label: "Quero organizar clientes",
    reply: "Boa direção. Um fluxo simples deixa origem, status, retorno e histórico no mesmo lugar.",
  },
  dashboard: {
    label: "Quero um painel",
    reply: "Perfeito. O painel deve mostrar só os sinais que ajudam a decidir melhor no dia a dia.",
  },
};

const initialDashboardState = {
  revenue: 12840,
  clients: 184,
  orders: 72,
};
let dashboardState = { ...initialDashboardState };

let crmLeadCount = 5;
let leadNameIndex = 0;
const leadNames = ["Mecânica Alfa", "Clínica Norte", "Studio Bela", "Mercado Bom Preço"];

function closeMenu() {
  if (!mainNav || !menuToggle) {
    return;
  }

  document.body.classList.remove("nav-open");
  mainNav.classList.remove("is-open");
  menuToggle.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
}

function openWhatsApp(message = defaultWhatsappMessage) {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

function updateActiveNav(scrollTop = window.scrollY) {
  if (!trackedSections.length || !sectionLinks.length) {
    return;
  }

  const headerOffset = header ? header.getBoundingClientRect().height : 0;
  const offset = headerOffset + 180;
  let currentId = trackedSections[0].id;

  trackedSections.forEach((section) => {
    if (section.offsetTop - offset <= scrollTop) {
      currentId = section.id;
    }
  });

  sectionLinks.forEach((link) => {
    const active = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

function updateDashboardDemo() {
  const revenue = document.querySelector("#dash-revenue");
  const clients = document.querySelector("#dash-clients");
  const orders = document.querySelector("#dash-orders");

  if (revenue) revenue.textContent = formatCurrency(dashboardState.revenue);
  if (clients) clients.textContent = String(dashboardState.clients);
  if (orders) orders.textContent = String(dashboardState.orders);
}

function switchDemo(demoName) {
  const content = demoContent[demoName];

  if (!content) {
    return;
  }

  demoTabs.forEach((tab) => {
    const isActive = tab.dataset.demo === demoName;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  demoPanels.forEach((panel) => {
    const isActive = panel.dataset.demoPanel === demoName;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });

  if (demoKind) demoKind.textContent = content.kind;
  if (demoDescription) demoDescription.textContent = content.description;
  if (demoRepo) demoRepo.href = content.contact;

  if (demoPoints) {
    demoPoints.replaceChildren(
      ...content.points.map((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        return item;
      })
    );
  }
}

function appendChatMessage(text, type) {
  const messages = document.querySelector("#chat-messages");

  if (!messages) {
    return;
  }

  const message = document.createElement("p");
  message.className = type === "user" ? "user-message" : "bot-message";
  message.textContent = text;
  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function setChatOptions(options) {
  const optionsRoot = document.querySelector("#chat-options");

  if (!optionsRoot) {
    return;
  }

  const restoreFocus = optionsRoot.contains(document.activeElement);

  optionsRoot.replaceChildren(
    ...options.map((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.chatOption = option.value;
      button.textContent = option.label;
      return button;
    })
  );

  if (restoreFocus) optionsRoot.querySelector("button")?.focus({ preventScroll: true });
}

function resetChatDemo() {
  const messages = document.querySelector("#chat-messages");

  if (messages) {
    messages.replaceChildren();
    appendChatMessage("Olá. O que você quer tornar mais claro hoje?", "bot");
  }

  setChatOptions([
    { value: "site", label: "Preciso de um site" },
    { value: "crm", label: "Quero organizar clientes" },
    { value: "dashboard", label: "Quero um painel" },
  ]);
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");

    document.body.classList.toggle("nav-open", isOpen);
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });
}

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

demoTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    switchDemo(tab.dataset.demo);
  });

  tab.addEventListener("keydown", (event) => {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];

    if (!keys.includes(event.key)) {
      return;
    }

    event.preventDefault();
    let nextIndex = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % demoTabs.length;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + demoTabs.length) % demoTabs.length;
    }

    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = demoTabs.length - 1;

    const nextTab = demoTabs[nextIndex];
    nextTab.focus();
    switchDemo(nextTab.dataset.demo);
  });
});

const simulateSale = document.querySelector("#simulate-sale");
if (simulateSale) {
  simulateSale.addEventListener("click", () => {
    dashboardState = {
      revenue: dashboardState.revenue + 420,
      clients: dashboardState.clients + (dashboardState.orders % 2 === 0 ? 1 : 0),
      orders: dashboardState.orders + 1,
    };
    updateDashboardDemo();
    document.querySelector("#dashboard-feedback").textContent = "Venda fictícia de R$ 420 adicionada. Totais atualizados.";
  });
}

const addLead = document.querySelector("#add-lead");
if (addLead) {
  addLead.addEventListener("click", () => {
    const firstColumn = document.querySelector(".pipeline-board > div:first-child");

    if (!firstColumn) {
      return;
    }

    const lead = document.createElement("article");
    lead.className = "lead-card is-new";
    const batch = Math.floor(leadNameIndex / leadNames.length);
    const label = leadNames[leadNameIndex % leadNames.length] + (batch ? ` — contato ${leadNameIndex + 1}` : "");
    lead.append(document.createTextNode(label));
    const source = document.createElement("span");
    source.textContent = "atendimento automático";
    lead.appendChild(source);
    firstColumn.appendChild(lead);

    leadNameIndex += 1;
    crmLeadCount += 1;

    const counter = document.querySelector("#crm-leads");
    if (counter) {
      counter.textContent = String(crmLeadCount);
    }
    document.querySelector("#crm-feedback").textContent = `${label}: contato fictício adicionado à etapa Novo.`;
  });
}

document.querySelector("#reset-dashboard")?.addEventListener("click", () => {
  dashboardState = { ...initialDashboardState };
  updateDashboardDemo();
  document.querySelector("#dashboard-feedback").textContent = "Painel reiniciado com os valores de exemplo.";
});

document.querySelector("#reset-crm")?.addEventListener("click", () => {
  document.querySelectorAll(".pipeline-board .lead-card.is-new").forEach(card => card.remove());
  crmLeadCount = 5;
  leadNameIndex = 0;
  document.querySelector("#crm-leads").textContent = String(crmLeadCount);
  document.querySelector("#crm-feedback").textContent = "Clientes reiniciados com os cinco contatos de exemplo.";
});

const chatOptions = document.querySelector("#chat-options");
if (chatOptions) {
  chatOptions.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-chat-option]");

    if (!button) {
      return;
    }

    const option = button.dataset.chatOption;

    if (option === "reset") {
      resetChatDemo();
      return;
    }

    if (option === "whatsapp") {
      openWhatsApp("Olá, testei o experimento de chatbot no portfólio e quero adaptar esse fluxo para meu negócio.");
      return;
    }

    const reply = chatReplies[option];

    if (!reply) {
      return;
    }

    appendChatMessage(reply.label, "user");
    appendChatMessage(reply.reply, "bot");
    appendChatMessage("Este é um exemplo fictício. Para falar comigo sobre o seu projeto, continue no WhatsApp; uma nova aba será aberta.", "bot");

    setChatOptions([
      { value: "whatsapp", label: "Continuar no WhatsApp" },
      { value: "reset", label: "Reiniciar experimento" },
    ]);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mainNav && mainNav.classList.contains("is-open")) {
    closeMenu();
    menuToggle?.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 820 && mainNav && mainNav.classList.contains("is-open")) {
    closeMenu();
  }
});

let scrollPending = false;
window.addEventListener('scroll', () => {
  if (scrollPending) return;
  scrollPending = true;
  requestAnimationFrame(() => {
    updateActiveNav();
    scrollPending = false;
  });
}, { passive: true });
updateActiveNav();
updateDashboardDemo();
switchDemo("dashboard");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

/* ---------- Visual layer ---------- */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

// Header: glass after the hero starts scrolling, hides while reading down.
let lastY = window.scrollY;
function updateHeader() {
  const y = window.scrollY;
  header?.classList.toggle("is-scrolled", y > 24);
  const hide = y > lastY && y > 400 && !document.body.classList.contains("nav-open");
  header?.classList.toggle("is-hidden", hide && !header.contains(document.activeElement));
  lastY = y;
}

// Reveals: content stays visible without JS; observer only animates in.
const revealTargets = document.querySelectorAll(".reveal, [data-reveal-lines]");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-in"));
}
requestAnimationFrame(() => document.querySelector(".hero .split-lines")?.classList.add("is-in"));

// Stacked cases: earlier cards recede as the next one slides over them.
const cases = Array.from(document.querySelectorAll(".case"));
function updateStack() {
  if (window.innerWidth <= 820 || reduceMotion) return;
  cases.forEach((card, i) => {
    const next = cases[i + 1];
    if (!next) return;
    const top = card.getBoundingClientRect().top;
    const nextTop = next.getBoundingClientRect().top;
    const progress = Math.min(Math.max(1 - (nextTop - top) / card.offsetHeight, 0), 1);
    card.style.setProperty("--s", (1 - progress * 0.06).toFixed(4));
    card.style.setProperty("--b", (1 - progress * 0.45).toFixed(3));
  });
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateHeader();
    updateStack();
    ticking = false;
  });
}, { passive: true });
updateHeader();
updateStack();

// Cursor spotlight on bordered surfaces.
document.querySelectorAll(".spotlight").forEach((el) => {
  el.addEventListener("pointermove", (event) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  });
});

// Magnetic primary buttons.
if (finePointer && !reduceMotion) {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (event) => {
      const rect = btn.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.25;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.35;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("pointerleave", () => { btn.style.transform = ""; });
  });
}

// Hero field: flowing contour lines that bend around the cursor.
const field = document.querySelector(".hero-field");
if (field) {
  const ctx = field.getContext("2d");
  const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  let width = 0, height = 0, dpr = 1, running = true, t = 0;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = field.clientWidth;
    height = field.clientHeight;
    field.width = width * dpr;
    field.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    const rows = width < 700 ? 22 : 34;
    const gap = height / rows;
    const step = width < 700 ? 14 : 10;
    for (let r = 0; r < rows; r++) {
      const baseY = r * gap + gap / 2;
      const depth = r / rows;
      ctx.beginPath();
      for (let x = -step; x <= width + step; x += step) {
        const wave = Math.sin(x * 0.004 + t * 0.6 + r * 0.35) * 18 * (0.4 + depth)
          + Math.sin(x * 0.011 - t * 0.4 + r * 0.9) * 6;
        const dx = x - pointer.x;
        const dy = baseY - pointer.y;
        const pull = Math.exp(-(dx * dx + dy * dy) / 26000) * 46;
        const y = baseY + wave + Math.sign(dy || 1) * pull;
        x === -step ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      const alpha = 0.06 + depth * 0.2;
      ctx.strokeStyle = `oklch(85% 0.07 82 / ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    t += 0.012;
    if (running && !reduceMotion) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  if (finePointer) {
    field.parentElement.addEventListener("pointermove", (event) => {
      const rect = field.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
    });
    field.parentElement.addEventListener("pointerleave", () => { pointer.tx = pointer.ty = -9999; });
  }
  // Pause the loop when the hero is offscreen.
  new IntersectionObserver(([entry]) => {
    const wasRunning = running;
    running = entry.isIntersecting;
    if (running && !wasRunning && !reduceMotion) requestAnimationFrame(draw);
  }).observe(field);
  draw();
}

// Formulário de orçamento: registra o contato no CRM e abre o WhatsApp.
// Sem endpoint configurado em crm-config.js, fica só o botão do WhatsApp, como antes.
const crmConfig = window.PORTFOLIO_CRM || {};
const crmEnabled = Boolean(crmConfig.endpoint && crmConfig.siteKey);
const contactForm = document.querySelector("[data-contact-form]");
const contactDirect = document.querySelector("[data-contact-direct]");
const contactError = document.querySelector("[data-contact-error]");
let lastContactSignature = "";
let lastContactReference = "";

function createContactReference() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    bytes.forEach((_, index) => { bytes[index] = Math.floor(Math.random() * 256); });
  }
  return `CT-${Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join("")}`;
}

function readContact(form) {
  const data = new FormData(form);
  const value = (key) => String(data.get(key) || "").trim();
  return {
    name: value("name"),
    phone: value("phone"),
    interest: value("interest"),
    message: value("message"),
    website: value("website"),
  };
}

function contactProblem(contact) {
  if (contact.name.length < 2) {
    return { field: "name", text: "Informe seu nome para eu saber com quem falo." };
  }
  const digits = contact.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    return { field: "phone", text: "Informe seu WhatsApp com DDD, por exemplo (47) 99999-0000." };
  }
  return null;
}

function buildContactMessage(contact, reference) {
  const lines = [`Olá! Sou ${contact.name}, vim pelo portfólio e quero um orçamento.`];
  if (contact.interest) {
    lines.push(`Interesse: ${contact.interest}`);
  }
  if (contact.message) {
    lines.push(contact.message);
  }
  lines.push(`Contato ${reference}`);
  return lines.join("\n");
}

function sendContactToCrm(contact, reference) {
  try {
    fetch(crmConfig.endpoint, {
      method: "POST",
      // text/plain evita a checagem prévia de CORS e funciona com keepalive.
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify({
        site_key: crmConfig.siteKey,
        reference,
        customer: { name: contact.name, phone: contact.phone },
        interest: contact.interest,
        message: contact.message,
        page_url: window.location.href,
        website: contact.website,
      }),
      keepalive: true,
    }).catch(() => {});
  } catch (error) {
    // O WhatsApp abre mesmo se o CRM estiver fora do ar.
  }
}

function openWhatsapp(url) {
  const opened = window.open(url, "_blank");
  if (opened) {
    opened.opener = null;
  } else {
    window.location.href = url;
  }
}

function handleContactSubmit(event) {
  event.preventDefault();
  const contact = readContact(contactForm);
  contactForm.querySelectorAll("[aria-invalid]").forEach((field) => field.removeAttribute("aria-invalid"));

  const problem = contactProblem(contact);
  if (problem) {
    const field = contactForm.elements[problem.field];
    contactError.textContent = problem.text;
    field.setAttribute("aria-invalid", "true");
    field.focus();
    return;
  }
  contactError.textContent = "";

  const signature = JSON.stringify([contact.name, contact.phone, contact.interest, contact.message]);
  if (signature !== lastContactSignature) {
    lastContactSignature = signature;
    lastContactReference = createContactReference();
    sendContactToCrm(contact, lastContactReference);
  }

  const text = buildContactMessage(contact, lastContactReference);
  openWhatsapp(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`);
}

if (crmEnabled && contactForm && contactError) {
  contactForm.hidden = false;
  if (contactDirect) {
    contactDirect.hidden = true;
  }
  contactForm.addEventListener("submit", handleContactSubmit);
}
