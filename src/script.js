// ==========================================
// CONVITE DE ANIVERSÁRIO - AILANA 9 ANOS
// ==========================================

// ==========================================
// 1. CONFIGURAÇÕES DA FESTA
// ==========================================

const FESTA = {
  nome: "Ailana",
  idade: 9,

  data: "Sábado, 02 de janeiro de 2027",
  dataISO: "2027-01-02T19:30:00-03:00",

  hora: "19h30",

  local:
    "Rua Sebastião Sabino de Oliveira (Antiga E), nº 60, Bairro Vila Olímpica",

  mapa:
    "https://maps.app.goo.gl/efNbMErWeLWjD2LV9",

  // Informe o número com DDI e DDD.
  // Exemplo fictício: 5534999999999
  whatsapp: "",

  // URL do serviço que registra as confirmações.
  // Deixe vazio enquanto não estiver configurado.
  urlConfirmacao: ""
};


// ==========================================
// 2. INICIALIZAÇÃO
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  configurarPagina();

  configurarLocalizacao();

  configurarWhatsApp();

  iniciarContagemRegressiva();

  configurarConfirmacao();

});


// ==========================================
// 3. INFORMAÇÕES DA PÁGINA
// ==========================================

function configurarPagina() {

  document.title =
    `${FESTA.nome} faz ${FESTA.idade} anos!`;

  // Atualiza os campos que utilizam data-campo.
  document.querySelectorAll("[data-campo]").forEach((elemento) => {

    const campo = elemento.dataset.campo;

    if (Object.prototype.hasOwnProperty.call(FESTA, campo)) {
      elemento.textContent = FESTA[campo];
    }

  });

}


// ==========================================
// 4. LOCALIZAÇÃO GOOGLE MAPS
// ==========================================

function configurarLocalizacao() {

  const botaoMapa =
    document.getElementById("locationButton");

  if (!botaoMapa) {
    console.warn("Botão de localização não encontrado.");
    return;
  }

  botaoMapa.href = FESTA.mapa;

  botaoMapa.target = "_blank";

  botaoMapa.rel = "noopener noreferrer";

  botaoMapa.hidden = false;

}


// ==========================================
// 5. BOTÃO WHATSAPP
// ==========================================

function configurarWhatsApp() {

  const botaoWhatsApp =
    document.getElementById("whatsappButton");

  if (!botaoWhatsApp) return;

  const numero = FESTA.whatsapp.replace(/\D/g, "");

  if (!numero) {

    botaoWhatsApp.hidden = true;

    return;
  }

  const mensagem =
    `Olá! Tenho uma dúvida sobre o aniversário de ${FESTA.idade} anos da ${FESTA.nome}.`;

  const link =
    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  botaoWhatsApp.href = link;

  botaoWhatsApp.target = "_blank";

  botaoWhatsApp.rel = "noopener noreferrer";

  botaoWhatsApp.hidden = false;

}


// ==========================================
// 6. CONTAGEM REGRESSIVA
// ==========================================

function iniciarContagemRegressiva() {

  const elementoDias =
    document.getElementById("days");

  const elementoHoras =
    document.getElementById("hours");

  const elementoMinutos =
    document.getElementById("minutes");

  const elementoSegundos =
    document.getElementById("seconds");

  const titulo =
    document.getElementById("countdownTitle");

  if (
    !elementoDias ||
    !elementoHoras ||
    !elementoMinutos ||
    !elementoSegundos
  ) {
    return;
  }

  const dataFesta = new Date(FESTA.dataISO).getTime();

  if (!Number.isFinite(dataFesta)) {
    console.error("Data da festa inválida.");
    return;
  }

  let intervalo = null;

  function atualizarContagem() {

    const agora = Date.now();

    const diferenca = dataFesta - agora;

    if (diferenca <= 0) {

      elementoDias.textContent = "00";
      elementoHoras.textContent = "00";
      elementoMinutos.textContent = "00";
      elementoSegundos.textContent = "00";

      if (titulo) {
        titulo.textContent = "🎉 Chegou o grande dia!";
      }

      if (intervalo !== null) {
        clearInterval(intervalo);
      }

      return;
    }

    const segundosTotais =
      Math.floor(diferenca / 1000);

    const dias =
      Math.floor(segundosTotais / 86400);

    const horas =
      Math.floor((segundosTotais % 86400) / 3600);

    const minutos =
      Math.floor((segundosTotais % 3600) / 60);

    const segundos =
      segundosTotais % 60;

    elementoDias.textContent =
      String(dias).padStart(2, "0");

    elementoHoras.textContent =
      String(horas).padStart(2, "0");

    elementoMinutos.textContent =
      String(minutos).padStart(2, "0");

    elementoSegundos.textContent =
      String(segundos).padStart(2, "0");

  }

  atualizarContagem();

  intervalo = setInterval(atualizarContagem, 1000);

}


// ==========================================
// 7. SEÇÕES EXPANSÍVEIS
// ==========================================

function toggleExpand(id) {

  const conteudo =
    document.getElementById(id);

  const seta =
    document.getElementById(`${id}-arrow`);

  const botao =
    document.querySelector(
      `[aria-controls="${id}"]`
    );

  if (!conteudo || !botao) return;

  const estaAberto = !conteudo.hidden;

  conteudo.hidden = estaAberto;

  botao.setAttribute(
    "aria-expanded",
    String(!estaAberto)
  );

  if (seta) {
    seta.textContent = estaAberto ? "＋" : "−";
  }

}


// ==========================================
// 8. ANIMAÇÃO DE CONFETES
// ==========================================

function throwConfetti() {

  if (
    window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  ) {
    return;
  }

  const emojis = [
    "💖",
    "🌸",
    "🎀",
    "✨",
    "🎉",
    "💗"
  ];

  for (let i = 0; i < 50; i++) {

    const confete =
      document.createElement("span");

    confete.textContent =
      emojis[Math.floor(Math.random() * emojis.length)];

    confete.className = "confete";

    confete.style.position = "fixed";

    confete.style.left =
      `${Math.random() * 100}vw`;

    confete.style.top = "-40px";

    confete.style.fontSize =
      `${14 + Math.random() * 20}px`;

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
          transform:
            `translateY(110vh) rotate(${Math.random() * 720}deg)`,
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
// 9. FORMULÁRIO DE CONFIRMAÇÃO
// ==========================================

function configurarConfirmacao() {

  const botaoAbrir =
    document.getElementById("rsvpButton");

  const modal =
    document.getElementById("rsvpModal");

  const formulario =
    document.getElementById("rsvpForm");

  const status =
    document.getElementById("rsvpStatus");

  const botaoEnviar =
    document.getElementById("btnSubmitRSVP");

  if (!botaoAbrir || !modal || !formulario) {
    console.warn("Elementos de confirmação não encontrados.");
    return;
  }

  let elementoAnterior = null;

  // ========================================
  // ABRIR MODAL
  // ========================================

  function abrirModal() {

    elementoAnterior = document.activeElement;

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    const campoNome =
      document.getElementById("guestName");

    if (campoNome) {
      campoNome.focus();
    }

  }


  // ========================================
  // FECHAR MODAL
  // ========================================

  function fecharModal() {

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (elementoAnterior?.isConnected) {
      elementoAnterior.focus();
    }

  }


  // ========================================
  // EVENTOS DO MODAL
  // ========================================

  botaoAbrir.addEventListener(
    "click",
    abrirModal
  );

  modal.querySelectorAll("[data-close-rsvp]")
    .forEach((elemento) => {

      elemento.addEventListener(
        "click",
        fecharModal
      );

    });

  document.addEventListener("keydown", (evento) => {

    if (
      evento.key === "Escape" &&
      modal.getAttribute("aria-hidden") === "false"
    ) {
      fecharModal();
    }

  });


  // ========================================
  // ENVIO DA CONFIRMAÇÃO
  // ========================================

  formulario.addEventListener(
    "submit",
    async (evento) => {

      evento.preventDefault();

      if (!formulario.reportValidity()) return;

      const nome =
        document.getElementById("guestName")
          .value.trim();

      const adultos =
        Number(
          document.getElementById("adultsCount").value
        );

      const criancas =
        Number(
          document.getElementById("kidsCount").value
        );

      const observacao =
        document.getElementById("obs")
          .value.trim();

      if (!nome) {
        status.textContent =
          "Por favor, informe seu nome.";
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

      const dados = {
        nome,
        adultos,
        criancas,
        observacao,
        festa: FESTA.nome,
        dataFesta: FESTA.dataISO
      };

      const mensagem =
        `💌 Confirmação de presença\n\n` +
        `🎂 Aniversário da ${FESTA.nome}\n` +
        `👤 Nome: ${nome}\n` +
        `👨 Adultos: ${adultos}\n` +
        `👧 Crianças: ${criancas}\n` +
        `📝 Observações: ${observacao || "Nenhuma"}`;

      const numero =
        FESTA.whatsapp.replace(/\D/g, "");

      const urlConfirmacao =
        FESTA.urlConfirmacao.trim();

      if (!urlConfirmacao && !numero) {
        status.textContent =
          "A confirmação ainda não está configurada. " +
          "Informe o WhatsApp ou a URL da planilha.";
        return;
      }

      botaoEnviar.disabled = true;

      status.textContent =
        "Preparando sua confirmação...";

      try {

        // Registra na planilha somente se houver
        // um serviço de confirmação configurado.
        if (urlConfirmacao) {

          const resposta = await fetch(urlConfirmacao, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(dados)
          });

          if (!resposta.ok) {
            throw new Error(
              "Não foi possível registrar a confirmação."
            );
          }

        }

        // Abre o WhatsApp, se estiver configurado.
        if (numero) {

          const linkWhatsApp =
            `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

          const novaJanela = window.open(
            linkWhatsApp,
            "_blank",
            "noopener,noreferrer"
          );

          if (!novaJanela) {
            status.textContent =
              "Confirmação preparada. " +
              "Permita a abertura do WhatsApp no navegador.";
          } else {
            status.textContent =
              "Confirmação preparada com sucesso! 💖";
          }

        } else {

          status.textContent =
            "Confirmação enviada para o serviço configurado! 💖";

        }

        formulario.reset();

        if (numero) {
          throwConfetti();
        }

      } catch (erro) {

        console.error(
          "Erro na confirmação:",
          erro
        );

        status.textContent =
          "Não foi possível enviar sua confirmação. " +
          "Tente novamente.";

      } finally {

        botaoEnviar.disabled = false;

      }

    }
  );

}