// ===== EDITE SOMENTE ESTES DADOS =====
const FESTA = {
  nome: 'Ailana',                         // nome da aniversariante
  data: 'A definir',                    // ex.: 'Sábado, 20 de março'
  hora: '19h30',                    // ex.: '15h às 19h'
  local: 'A definir',                   // ex.: 'Rua Exemplo, 100 - Bairro'
  whatsapp: ''                          // DDI + DDD + número, só dígitos: 55XXXXXXXXXXX
};

// Preenche os textos da página
document.querySelectorAll('[data-campo]').forEach((el) => {
  el.textContent = FESTA[el.dataset.campo];
});
document.title = `${FESTA.nome} faz 9 anos!`;

// Links do mapa e da confirmação
const mapa = document.getElementById('btn-mapa');
mapa.href = 'https://www.google.com/maps/@-18.6253118,-48.2133713,956a,75y,16.09h,80.28t/data=!3m7!1e1!3m5!1sYqUA-CBF0sl2nGeK5wFDIg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D9.717086819247243%26panoid%3DYqUA-CBF0sl2nGeK5wFDIg%26yaw%3D16.09357248753556!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D' + encodeURIComponent(FESTA.local);
mapa.hidden = FESTA.local === 'A definir';

const mensagem = `Oi! Confirmo presença no aniversário da ${FESTA.nome} 🎉`;
document.getElementById('btn-confirmar').href =
  `https://wa.me/${FESTA.whatsapp}?text=${encodeURIComponent(mensagem)}`;

// Chuva de confete
function soltarConfete() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const enfeites = ['💖', '🌸', '🌹', '✨', '🎀'];

  for (let i = 0; i < 50; i++) {
    const c = document.createElement('span');
    c.className = 'confete';
    c.textContent = enfeites[i % enfeites.length];
    c.style.left = Math.random() * 95 + 'vw';
    c.style.fontSize = 12 + Math.random() * 18 + 'px';
    c.style.animationDuration = 2 + Math.random() * 2 + 's';
    c.style.animationDelay = Math.random() * 0.8 + 's';
    c.addEventListener('animationend', () => c.remove());
    document.body.appendChild(c);
  }
}

// Transição da abertura para o convite
document.getElementById('btn-abrir').addEventListener('click', (evento) => {
  const abertura = document.getElementById('splash-screen');
  const convite = document.getElementById('screen-invitation');

  evento.currentTarget.disabled = true;
  abertura.classList.add('saindo');
  soltarConfete();

  setTimeout(() => {
    abertura.hidden = true;
    convite.hidden = false;
    window.scrollTo(0, 0);
    convite.querySelector('h2').focus();
  }, 600);
});