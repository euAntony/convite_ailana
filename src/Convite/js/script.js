'use strict';

// ============================================================
// CONFIGURAÇÕES

// IMPORTANTE:
// Cole aqui a URL REAL da implantação do Google Apps Script.
// Ela deve começar com:
// https://script.google.com/macros/s/
//
// E terminar com:
// /exec
//
// NÃO coloque aqui o link do Google Maps.

const GOOGLE_SHEETS_URL = '';


// Link correto da localização informado pela família.
const MAPS_URL =
  'https://maps.app.goo.gl/ywEuDBuPxe9kGkcL9';


// Números informados pela família.
// Formato: código do país + DDD + número, somente dígitos.

const RSVP_WHATSAPP = '553498790281';

const QUESTIONS_WHATSAPP = '553498790281';


// Data e horário da festa:
// 02/01/2027 às 19h30 (horário de Brasília).

const eventDate =
  new Date('2027-01-02T19:30:00-03:00').getTime();


const byId = (id) => document.getElementById(id);


// ============================================================
// CONTAGEM REGRESSIVA

function updateCountdown() {

  const now = Date.now();

  const distance = eventDate - now;

  const title = byId('countdownTitle');

  const timerGrid = byId('timerGrid');

  if (!title || !timerGrid) return;

  if (distance <= 0) {

    byId('days').textContent = '00';

    byId('hours').textContent = '00';

    byId('minutes').textContent = '00';

    byId('seconds').textContent = '00';

    title.textContent = distance > -86400000
      ? '🎉 Chegou o grande dia!'
      : '💖 A festa já aconteceu!';

    timerGrid.hidden = true;

    return;
  }

  timerGrid.hidden = false;

  const days = Math.floor(distance / 86400000);

  const hours = Math.floor(
    (distance % 86400000) / 3600000
  );

  const minutes = Math.floor(
    (distance % 3600000) / 60000
  );

  const seconds = Math.floor(
    (distance % 60000) / 1000
  );

  byId('days').textContent =
    String(days).padStart(2, '0');

  byId('hours').textContent =
    String(hours).padStart(2, '0');

  byId('minutes').textContent =
    String(minutes).padStart(2, '0');

  byId('seconds').textContent =
    String(seconds).padStart(2, '0');

}


// ============================================================
// ABAS EXPANSÍVEIS

function toggleExpand(id) {

  const content = byId(id);

  const button = document.querySelector(
    `[aria-controls="${id}"]`
  );

  const arrow = byId(`${id}-arrow`);

  if (!content || !button || !arrow) return;

  const shouldOpen = content.hidden;

  document.querySelectorAll('.expand-content').forEach((section) => {

    section.hidden = true;

  });

  document.querySelectorAll('.expand-header').forEach((header) => {

    header.setAttribute('aria-expanded', 'false');

  });

  document.querySelectorAll('.expand-arrow').forEach((item) => {

    item.textContent = '＋';

  });

  if (shouldOpen) {

    content.hidden = false;

    button.setAttribute('aria-expanded', 'true');

    arrow.textContent = '−';

  }

}


// ============================================================
// CONFETES

function throwConfetti() {

  const colors = [

    '#ec4899',
    '#be185d',
    '#a78bfa',
    '#f9a8d4',
    '#fbbf24',
    '#ffffff'

  ];

  for (let i = 0; i < 65; i += 1) {

    const piece = document.createElement('span');

    piece.className = 'confetti';

    piece.style.left =
      `${Math.random() * 100}vw`;

    piece.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    piece.style.animationDuration =
      `${Math.random() * 1.8 + 2}s`;

    piece.style.animationDelay =
      `${Math.random() * 0.35}s`;

    piece.style.width =
      `${Math.random() * 6 + 5}px`;

    piece.style.height =
      `${Math.random() * 8 + 8}px`;

    document.body.appendChild(piece);

    window.setTimeout(() => piece.remove(), 4500);

  }

}


// ============================================================
// POP-UP

function openModal() {

  const modal = byId('rsvpModal');

  if (!modal) return;

  modal.classList.add('active');

  modal.setAttribute('aria-hidden', 'false');

  document.body.classList.add('modal-open');

  window.setTimeout(() => {

    byId('guestName')?.focus();

  }, 50);

}


function closeModal() {

  const modal = byId('rsvpModal');

  if (!modal) return;

  modal.classList.remove('active');

  modal.setAttribute('aria-hidden', 'true');

  document.body.classList.remove('modal-open');

  const status = byId('rsvpStatus');

  if (status) {

    status.textContent = '';

    status.className = 'rsvp-status';

  }

  byId('rsvpButton')?.focus();

}


// ============================================================
// WHATSAPP

function cleanPhone(value) {

  return String(value || '').replace(/\D/g, '');

}


function buildWhatsAppMessage(data) {

  let message =
    '*Confirmação de presença - Aniversário de 9 anos da Ailana* 🎀\n\n';

  message += `👤 *Nome:* ${data.nome}\n`;

  message += `👨‍👩‍👧‍👦 *Adultos:* ${data.adultos}\n`;

  message += `🧒 *Crianças:* ${data.criancas}\n`;

  if (data.observacao) {

    message += `📝 *Observações:* ${data.observacao}\n`;

  }

  message += '\nEstamos felizes em comemorar com vocês! 💗';

  return `https://wa.me/${cleanPhone(RSVP_WHATSAPP)}?text=${encodeURIComponent(message)}`;

}


// ============================================================
// ENVIO PARA O GOOGLE SHEETS - JSONP

function handleRSVPSubmit(event) {

  event.preventDefault();

  const form = byId('rsvpForm');

  const submitButton = byId('btnSubmitRSVP');

  const status = byId('rsvpStatus');

  if (!form || !submitButton || !status || !form.reportValidity()) return;


  // Dados preenchidos pelo convidado.

  const data = {

    nome: byId('guestName').value.trim(),

    adultos: Number(byId('adultsCount').value),

    criancas: Number(byId('kidsCount').value),

    observacao: byId('obs').value.trim()

  };


  // VERIFICAÇÃO DO NOME.

  if (!data.nome) {

    status.textContent =
      'Informe seu nome para continuar.';

    status.className = 'rsvp-status error';

    return;

  }


  // VERIFICAÇÃO DAS QUANTIDADES.

  if (

    !Number.isInteger(data.adultos) ||

    !Number.isInteger(data.criancas) ||

    data.adultos < 0 ||

    data.criancas < 0 ||

    data.adultos > 20 ||

    data.criancas > 20 ||

    data.adultos + data.criancas < 1

  ) {

    status.textContent =
      'Informe pelo menos uma pessoa e confira as quantidades.';

    status.className = 'rsvp-status error';

    return;

  }


  // VERIFICAÇÃO DA URL DO GOOGLE SHEETS.

  // A URL do Apps Script é independente do link do Google Maps.

  const sheetsUrl = String(GOOGLE_SHEETS_URL || '').trim();

  if (

    !sheetsUrl.startsWith('https://script.google.com/macros/s/') ||

    !sheetsUrl.endsWith('/exec')

  ) {

    status.textContent =
      'A localização está configurada, mas falta configurar a URL /exec do Google Apps Script para registrar as confirmações.';

    status.className = 'rsvp-status error';

    return;

  }


  // ABRE UMA JANELA PARA O WHATSAPP.

  // Isso ajuda a evitar bloqueios de pop-up do navegador.

  const phone = cleanPhone(RSVP_WHATSAPP);

  let whatsappWindow = null;

  if (phone) {

    whatsappWindow = window.open('about:blank', '_blank');

  }


  // DESABILITA O BOTÃO DURANTE O ENVIO.

  submitButton.disabled = true;

  submitButton.textContent =
    'Registrando confirmação...';

  status.textContent =
    'Salvando seus dados na lista da festa. 💗';

  status.className = 'rsvp-status';


  // NOME DA FUNÇÃO JSONP.

  const callbackName = 'handleRsvpSheetResponse';


  // PARÂMETROS ENVIADOS AO GOOGLE APPS SCRIPT.

  const params = new URLSearchParams({

    nome: data.nome,

    adultos: String(data.adultos),

    criancas: String(data.criancas),

    observacao: data.observacao,

    prefix: callbackName

  });


  // CRIA O SCRIPT PARA ENVIAR A REQUISIÇÃO.

  const script = document.createElement('script');

  script.async = true;

  let finished = false;

  let timeoutId;


  // LIMPEZA DOS RECURSOS APÓS O RETORNO.

  function cleanup() {

    window.clearTimeout(timeoutId);

    script.remove();

    delete window[callbackName];

  }


  // TRATAMENTO DE FALHAS.

  function finishWithError(message) {

    if (finished) return;

    finished = true;

    cleanup();

    if (whatsappWindow && !whatsappWindow.closed) {

      whatsappWindow.close();

    }

    submitButton.disabled = false;

    submitButton.textContent =
      '💌 Enviar confirmação';

    status.textContent = message;

    status.className = 'rsvp-status error';

  }


  // RESPOSTA RECEBIDA DO GOOGLE APPS SCRIPT.

  window[callbackName] = function (result) {

    if (finished) return;

    finished = true;

    cleanup();

    submitButton.disabled = false;

    submitButton.textContent =
      '💌 Enviar confirmação';


    // SE HOUVER ERRO NA GRAVAÇÃO.

    if (!result || result.ok !== true) {

      if (whatsappWindow && !whatsappWindow.closed) {

        whatsappWindow.close();

      }

      status.textContent =
        (result && result.message) ||
        'O Google Apps Script não confirmou a gravação.';

      status.className = 'rsvp-status error';

      return;

    }


    // REGISTRO EFETUADO.

    status.textContent =
      'Confirmação registrada na planilha! Abrindo o WhatsApp...';

    status.className = 'rsvp-status success';

    throwConfetti();

    form.reset();


    // REDIRECIONAMENTO PARA O WHATSAPP.

    if (phone) {

      const whatsappUrl = buildWhatsAppMessage(data);

      if (whatsappWindow && !whatsappWindow.closed) {

        whatsappWindow.location.href = whatsappUrl;

      } else {

        window.location.href = whatsappUrl;

      }

    } else {

      status.textContent =
        'Confirmação registrada! Confira o número de WhatsApp configurado.';

    }

  };


  // TEMPO MÁXIMO DE ESPERA.

  timeoutId = window.setTimeout(() => {

    finishWithError(
      'O Apps Script não respondeu. Verifique a implantação, as permissões e a URL /exec.'
    );

  }, 25000);


  // ERRO AO CARREGAR O SCRIPT REMOTO.

  script.onerror = function () {

    finishWithError(
      'Não foi possível carregar a resposta do Apps Script. Verifique se a implantação está ativa e permite acesso.'
    );

  };


  // ENVIA A REQUISIÇÃO.

  const separator = sheetsUrl.includes('?')
    ? '&'
    : '?';

  script.src =
    `${sheetsUrl}${separator}${params.toString()}`;

  document.body.appendChild(script);

}


// ============================================================
// BOTÕES E EVENTOS

function configureButtons() {


  // BOTÃO DE CONFIRMAÇÃO.

  byId('rsvpButton')?.addEventListener(
    'click',
    openModal
  );


  // FORMULÁRIO.

  byId('rsvpForm')?.addEventListener(
    'submit',
    handleRSVPSubmit
  );


  // FECHAR NO BOTÃO X OU AO CLICAR FORA DA JANELA.

  document.querySelectorAll('[data-close-rsvp]').forEach((element) => {

    element.addEventListener('click', closeModal);

  });


  // FECHAR AO PRESSIONAR ESC.

  document.addEventListener('keydown', (event) => {

    if (

      event.key === 'Escape' &&

      byId('rsvpModal')?.classList.contains('active')

    ) {

      closeModal();

    }

  });


  // BOTÃO DE DÚVIDAS NO WHATSAPP.

  const whatsappButton = byId('whatsappButton');

  const questionsPhone = cleanPhone(QUESTIONS_WHATSAPP);

  if (whatsappButton && questionsPhone) {

    whatsappButton.hidden = false;

    whatsappButton.href =
      `https://wa.me/${questionsPhone}?text=${encodeURIComponent(
        'Olá! Tenho uma dúvida sobre o aniversário de 9 anos da Ailana. 💗'
      )}`;

  }


  // BOTÃO DE LOCALIZAÇÃO.

  // UTILIZA EXCLUSIVAMENTE O LINK CORRETO DO GOOGLE MAPS.

  const locationButton = byId('locationButton');

  if (locationButton) {

    locationButton.href = MAPS_URL;

    locationButton.hidden = false;

  }

}


// ============================================================
// INICIALIZAÇÃO

document.addEventListener('DOMContentLoaded', () => {

  updateCountdown();

  window.setInterval(updateCountdown, 1000);

  configureButtons();

});


// MANTÉM AS FUNÇÕES ACESSÍVEIS AOS ONCLICK DO HTML.

window.toggleExpand = toggleExpand;

window.throwConfetti = throwConfetti;