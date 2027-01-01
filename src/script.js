const FESTA = {
  nome: "Ailana",
  idade: 9,

  data: "Sábado, 02 de janeiro de 2027",
  dataISO: "2027-01-02T19:30:00-03:00",

  hora: "19h30",

  local:
    "Rua Sebastião Sabino de Oliveira (Antiga E), nº 60, Bairro Vila Olímpica, Araguari - MG",

  linkMapa: "",

  whatsapp: ""
};


// ==========================================
// INICIALIZAÇÃO
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  configurarPagina();
  configurarLocalizacao();
  configurarWhatsApp();
  iniciarContagemRegressiva();
  configurarConfirmacao();

});


// ==========================================
// TÍTULO
// ==========================================

function configurarPagina() {

  document.title =
    `${FESTA.nome} faz ${FESTA.idade} anos!`;

}


// ==========================================
// GOOGLE MAPS
// ==========================================

function configurarLocalizacao() {

  const botaoMapa =
    document.getElementById("locationButton");

  if (!botaoMapa) return;

  const enderecoPesquisa =
    "Rua Sebastião Sabino de Oliveira, 60, Vila Olímpica, Araguari, MG";

  const linkPesquisa =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(enderecoPesquisa);

  botaoMapa.href = FESTA.linkMapa.trim() || linkPesquisa;

  botaoMapa.target = "_blank";
  botaoMapa.rel = "noopener noreferrer";
  botaoMapa.hidden = false;

}


// ==========================================
// WHATSAPP
// ==========================================

function configurarWhatsApp() {

  const botao =
    document.getElementById("whatsappButton");

  if (!botao) return;

  const numero =
    FESTA.whatsapp.replace(/\D/g, "");

  if (!numero) {
    botao.hidden = true;
    return;
  }

  const mensagem =
    `Olá! Tenho uma dúvida sobre o aniversário da ${FESTA.nome}.`;

  botao.href =
    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  botao.hidden = false;

}


// ==========================================
// CONTAGEM REGRESSIVA
// ==========================================

function iniciarContagemRegressiva() {

  const diasEl = document.getElementById("days");
  const horasEl = document.getElementById("hours");
  const minutosEl = document.getElementById("minutes");
  const segundosEl = document.getElementById("seconds");

  const titulo =
    document.getElementById("countdownTitle");

  if (!diasEl || !horasEl || !minutosEl || !segundosEl) {
    return;
  }

  const dataFesta = new Date(FESTA.dataISO).getTime();

  if (!Number.isFinite(dataFesta)) return;

  let intervalo = null;

  function atualizar() {

    const diferenca = dataFesta - Date.now();

    if (diferenca <= 0) {

      diasEl.textContent = "00";
      horasEl.textContent = "00";
      minutosEl.textContent = "00";
      segundosEl.textContent = "00";

      if (titulo) {
        titulo.textContent = "🎉 Chegou o grande dia!";
      }

      if (intervalo !== null) {
        clearInterval(intervalo);
      }

      return;
    }

    const totalSegundos = Math.floor(diferenca / 1000);

    const dias = Math.floor(totalSegundos / 86400);
    const horas = Math.floor((totalSegundos % 86400) / 3600);
    const minutos = Math.floor((totalSegundos % 3600) / 60);
    const segundos = totalSegundos % 60;

    diasEl.textContent = String(dias).padStart(2, "0");
    horasEl.textContent = String(horas).padStart(2, "0");
    minutosEl.textContent = String(minutos).padStart(2, "0");
    segundosEl.textContent = String(segundos).padStart(2, "0");

  }

  atualizar();

  intervalo = setInterval(atualizar, 1000);

}


// ==========================================
// EXPANDIR INFORMAÇÕES
// ==========================================

function toggleExpand(id) {

  const conteudo = document.getElementById(id);
  const seta = document.getElementById(`${id}-arrow`);

  const botao = document.querySelector(
    `[aria-controls="${id}"]`
  );

  if (!conteudo || !botao) return;

  const estavaAberto = !conteudo.hidden;

  conteudo.hidden = estavaAberto;

  botao.setAttribute(
    "aria-expanded",
    String(!estavaAberto)
  );

  if (seta) {
    seta.textContent = estavaAberto ? "＋" : "−";
  }

}


// ==========================================
// CONFETES
// ==========================================

function throwConfetti() {

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const emojis = ["💖", "🌸", "🎀", "✨", "🎉", "💗"];

  for (let i = 0; i < 50; i++) {

    const confete = document.createElement("span");

    confete.className = "confete";

    confete.textContent =
      emojis[Math.floor(Math.random() * emojis.length)];

    confete.style.position = "fixed";
    confete.style.left = `${Math.random() * 100}vw`;
    confete.style.top = "-40px";
    confete.style.fontSize = `${14 + Math.random() * 20}px`;
    confete.style.pointerEvents = "none";
    confete.style.zIndex = "9999";

    document.body.appendChild(confete);

    const animacao = confete.animate(
      [
        {
          transform: "translateY(0) rotate(0deg)",
          opacity: 1
        },
        {
          transform: `translateY(110vh) rotate(${Math.random() * 720}deg)`,
          opacity: 0
        }
      ],
      {
        duration: 2500 + Math.random() * 2000,
        delay: Math.random() * 500,
        easing: "ease-in",
        fill: "forwards"
      }
    );

    animacao.finished
      .then(() => confete.remove())
      .catch(() => confete.remove());

  }

}


// ==========================================
// CONFIRMAÇÃO DE PRESENÇA
// ==========================================

function configurarConfirmacao() {

  const botaoAbrir = document.getElementById("rsvpButton");
  const modal = document.getElementById("rsvpModal");
  const formulario = document.getElementById("rsvpForm");
  const status = document.getElementById("rsvpStatus");

  if (!botaoAbrir || !modal || !formulario || !status) {
    return;
  }

  let focoAnterior = null;

  function abrirModal() {

    focoAnterior = document.activeElement;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    document.getElementById("guestName").focus();

  }

  function fecharModal() {

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (focoAnterior && focoAnterior.isConnected) {
      focoAnterior.focus();
    }

  }

  botaoAbrir.addEventListener("click", abrirModal);

  modal.querySelectorAll("[data-close-rsvp]").forEach((elemento) => {
    elemento.addEventListener("click", fecharModal);
  });

  document.addEventListener("keydown", (evento) => {

    if (
      evento.key === "Escape" &&
      modal.getAttribute("aria-hidden") === "false"
    ) {
      fecharModal();
    }

  });

  formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    if (!formulario.reportValidity()) return;

    const nome =
      document.getElementById("guestName").value.trim();

    const adultos =
      Number(document.getElementById("adultsCount").value);

    const criancas =
      Number(document.getElementById("kidsCount").value);

    const observacao =
      document.getElementById("obs").value.trim();

    if (!nome) {
      status.textContent = "Informe seu nome.";
      return;
    }

    if (
      !Number.isInteger(adultos) ||
      !Number.isInteger(criancas) ||
      adultos < 0 ||
      criancas < 0 ||
      adultos > 20 ||
      criancas > 20 ||
      adultos + criancas === 0
    ) {
      status.textContent =
        "Informe uma quantidade válida de convidados.";
      return;
    }

    const numero = FESTA.whatsapp.replace(/\D/g, "");

    if (!numero) {
      status.textContent =
        "O WhatsApp para confirmação ainda não foi configurado.";
      return;
    }

    const mensagem =
      `💌 Confirmação de presença\n\n` +
      `🎂 Aniversário da ${FESTA.nome}\n` +
      `👤 Nome: ${nome}\n` +
      `👨 Adultos: ${adultos}\n` +
      `👧 Crianças: ${criancas}\n` +
      `📝 Observações: ${observacao || "Nenhuma"}`;

    const link =
      `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

    status.textContent =
      "Abrindo o WhatsApp para enviar sua confirmação...";

    window.open(link, "_blank", "noopener,noreferrer");

    throwConfetti();

  });

}