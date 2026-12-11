// Ligação do formulário de orçamento com o CRM Lite.
// Vazio = o site continua só com o botão do WhatsApp, como antes.
// Para ligar: endpoint = endereço do CRM + /api/public/contacts e siteKey = a chave
// deste site em PUBLIC_SITE_KEYS no CRM. A origem deste site precisa estar em
// PUBLIC_ALLOWED_ORIGINS no CRM.
window.PORTFOLIO_CRM = {
  endpoint: "",
  siteKey: "",
};
