/* ==========================================================================
   Natal Teixeira — Lógica da Aplicação (100% Front-end / Estático)
   ========================================================================== */

/**
 * PERSISTÊNCIA ESTÁTICA DO AMIGO OCULTO:
 * Após realizar o sorteio no "Painel do Organizador", copie a string gerada
 * e cole entre as aspas abaixo antes de publicar o site.
 */
const CONFIGURACAO_SORTEIO_FIXO = "eyJ2ZXJzYW8iOjEsImNyaWFkb0VtIjoiMjAyNi0xMS0yOVQyMDoxNTowOC4xMThaIiwicmVnaXN0cm9zIjpbeyJuIjoiWWFzbWluIiwicyI6Im14MmEzOWxoLTFseGUiLCJ2IjoiMWJhZnE4MCIsInAiOiJKRjFsU1pXc2hOeHZGanNVeStETW9BSXFMZ0VtdHBXc2duWXBjVkd0ZzdYRiJ9LHsibiI6Ik1hcmlhIiwicyI6Im14MmEzOWxpLTFtM3MiLCJ2IjoiNGZjbzlzIiwicCI6IksxOXZWNVdzaE54dkZqc1V5K0hNb0FOaE9BRW10cFdzZ25ZeFkwT3dndm1hUHc9PSJ9LHsibiI6IkVsaWFzIiwicyI6Im14MmEzOWxpLTQ5MSIsInYiOiJnc3ozNm8iLCJwIjoiTGxkMVZwV3NoTnh2RmpzVXkrSE1wVmRqY1FGU3VZQzVqMlVpZlZXaW52cUJMQT09In0seyJuIjoiQXNhcGgiLCJzIjoibXgyYTM5bGktMTA5MyIsInYiOiJ4ZXhpN2kiLCJwIjoiSUZkelVQeXMwOGtsUldrZW51U0l2RjlpY2dnbXdwcTVsM3MrWlU2d2txakoifSx7Im4iOiJWYW5lc3NhIiwicyI6Im14MmEzOWxpLTIwdnQiLCJ2IjoiMWJhOGsyZCIsInAiOiJMMEYwVityYXFKNW5HbkFmeHJ2WS9RZC9lUXRxak83Q2pYc3pka3luaHJYRiJ9LHsibiI6IkFuaW5oYSIsInMiOiJteDJhMzlsaS0xeGVmIiwidiI6Imhxb2ViMyIsInAiOiJKRmQyUUpXc2hOeHZGanNVeStITW9CWTNMUUVtdHBXc2duWXBiRlN2anY3WllCTT0ifSx7Im4iOiJBbmRyZWlhIiwicyI6Im14MmEzOWxpLTF1ejMiLCJ2IjoiMXR2bTQzaCIsInAiOiJPbE42UDVYN2taWThSREZCenFYUTVCUmhjUUZTdVlDNWoyVWdjazZnbi9YTFBnd3RTZz09In0seyJuIjoiUGF1bGEiLCJzIjoibXgyYTM5bGktMTY1NCIsInYiOiIxbnE5bjkzIiwicCI6Ik9GZHVSSldzaE54dkZqc1V5K0hNb0ZobmZ3RW10cFdzZ25Zc2QxUzh5ZW89In0seyJuIjoiRHVkYSIsInMiOiJteDJhMzlsaS1wbTAiLCJ2IjoiMTE2d3JwMCIsInAiOiJPa0JsVnVyWXZlRm5UV1ZWbGVuU3FBSTdaa3R4eU83Q2pYc3Vka3VpaHJYRiJ9LHsibiI6Ik1pcXVlaWFzIiwicyI6Im14MmEzOWxpLTE2Ym4iLCJ2IjoiMWRwcjNpaiIsInAiOiJPVnR1U3BXc2hOeHZGanNVeStITW9GZ3dKUUVtdHBXc2duWXRibG04bUxYRiJ9LHsibiI6IkVsb2FoIiwicyI6Im14MmEzOWxpLTFuNmEiLCJ2Ijoiem45ejh0IiwicCI6IktWZHBSSldzaE54dkZqc1V5K0hNb0FCa0tnRW10cFdzZ25ZbGEwR29qdjdaTVV4dyJ9LHsibiI6IkNhcmxpbmhvcyIsInMiOiJteDJhMzlsaS16d3YiLCJ2Ijoib3dpczZxIiwicCI6Ik9sTnVRUHZacCtGblRXVlZsZW5TcUFJN1prRnJqdTdDalhzMWRsZXVsT1RaYWhjPSJ9XX0=";

// Chaves de armazenamento no localStorage
const STORAGE_KEYS = {
  PARTICIPANTES: "natal_teixeira_participantes_v1",
  SORTEIO_LOCAL: "natal_teixeira_sorteio_codificado_v1",
  RATEIO_CONFIG: "natal_teixeira_rateio_config_v1",
  DESPESAS: "natal_teixeira_despesas_v1",
  ANIMACOES_PAUSADAS: "natal_teixeira_animacoes_pausadas_v1",
};

// Sugestões natalinas para chaves secretas
const PALAVRAS_NATALINAS = [
  "ESTRELA",
  "PANETONE",
  "RENA",
  "TRENO",
  "PINHEIRO",
  "SINO",
  "CEIA",
  "PRESENTE",
  "NEVE",
  "GUIRLANDA",
  "RABANADA",
  "NOEL",
];

// Catálogo de fotos reais da família
const FOTOS_GALERIA = [
  {
    src: "assets/images/galeria/n2025.jpeg",
    titulo: "Natal em Família — 2025",
    tag: "Natal 2025",
    ano: "2025",
    descricao: "Um registro especial da celebração natalina de 2025.",
    bentoClasse: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  },
  {
    src: "assets/images/galeria/natal2025.4.jpeg",
    titulo: "Reunidos no Natal 2025",
    tag: "Natal 2025",
    ano: "2025",
    descricao: "Família reunida para celebrar mais um Natal juntos.",
    bentoClasse: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/n2025.6.jpeg",
    titulo: "Momentos de Natal",
    tag: "Natal 2025",
    ano: "2025",
    descricao: "Abraços, lembranças e momentos especiais da família.",
    bentoClasse: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/n2025.7.jpeg",
    titulo: "Celebração da Família",
    tag: "Natal 2025",
    ano: "2025",
    descricao: "Festa e união na comemoração de 2025.",
    bentoClasse: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/n25.8.jpeg",
    titulo: "Retrato do Natal 2025",
    tag: "Natal 2025",
    ano: "2025",
    descricao: "Um retrato para guardar na memória desta noite especial.",
    bentoClasse: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/n2024.jpeg",
    titulo: "Natal em Família — 2024",
    tag: "Natal 2024",
    ano: "2024",
    descricao: "Família reunida no Natal de 2024.",
    bentoClasse: "sm:col-span-2 lg:col-span-2 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/fam2024.jpeg",
    titulo: "Família Teixeira — 2024",
    tag: "Natal 2024",
    ano: "2024",
    descricao: "Retrato coletivo da celebração natalina.",
    bentoClasse: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/natal2024.jpeg",
    titulo: "Momentos de 2024",
    tag: "Natal 2024",
    ano: "2024",
    descricao: "Um instante especial das comemorações do Natal.",
    bentoClasse: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/natal2024.2.jpeg",
    titulo: "Amor e União — 2024",
    tag: "Natal 2024",
    ano: "2024",
    descricao: "Memória feliz da família no Natal de 2024.",
    bentoClasse: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/natal2024.3.jpeg",
    titulo: "Celebração Natalina 2024",
    tag: "Natal 2024",
    ano: "2024",
    descricao: "Mais um momento especial da nossa tradição natalina.",
    bentoClasse: "sm:col-span-1 lg:col-span-1 lg:row-span-1",
  },
  {
    src: "assets/images/galeria/n2023.jpeg",
    titulo: "Natal em Família — 2023",
    tag: "Natal 2023",
    ano: "2023",
    descricao: "Celebrando o Natal com afeto e união em 2023.",
    bentoClasse: "sm:col-span-2 lg:col-span-2 lg:row-span-1",
  },
];

// Metadados das categorias da Calculadora (harmonizados para o tema noturno)
const CATEGORIAS_DESPESA = {
  comida: {
    rotulo: "Comida",
    emoji: "🍽️",
    badge: "bg-vinho-600/30 text-vinho-100 border-vinho-500/40",
  },
  decoracao: {
    rotulo: "Decoração",
    emoji: "🎄",
    badge: "bg-pinheiro-600/35 text-pinheiro-100 border-pinheiro-200/30",
  },
  vasilhames: {
    rotulo: "Vasilhames / Descartáveis",
    emoji: "🥤",
    badge: "bg-dourado-500/20 text-dourado-200 border-dourado-400/35",
  },
  outros: {
    rotulo: "Outros",
    emoji: "✨",
    badge: "bg-white/10 text-marfim border-white/20",
  },
};

// Estado em memória da aplicação
let estado = {
  filtroGaleria: "todos",
  fotosVisiveis: [...FOTOS_GALERIA],
  indiceLightbox: 0,
  participantes: [],
  sorteioCodificadoLocal: "",
  rateioConfig: {
    totalPagantes: 10,
    isentosComida: 2,
    chavePix: "",
  },
  despesas: [],
  animacoesPausadas: false,
};

/* ==========================================================================
   Utilitários Gerais
   ========================================================================== */

function atualizarIcones() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatarMoeda(valor) {
  const numero = Number.isFinite(valor) ? valor : 0;
  return numero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function normalizarChave(chave) {
  return String(chave || "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase();
}

function inteiroAleatorioSeguro(maxExclusivo) {
  if (window.crypto && typeof window.crypto.getRandomValues === "function") {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % maxExclusivo;
  }
  return Math.floor(Math.random() * maxExclusivo);
}

function gerarIdUnico() {
  return `${Date.now().toString(36)}-${inteiroAleatorioSeguro(100000).toString(36)}`;
}

async function copiarParaAreaDeTransferencia(texto) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch (_) {
      // Continua para fallback abaixo
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = texto;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();

  let copiado = false;
  try {
    copiado = document.execCommand("copy");
  } catch (_) {
    copiado = false;
  }
  document.body.removeChild(textarea);
  return copiado;
}

function mostrarToast(mensagem, tipo = "sucesso") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const estilos = {
    sucesso: {
      classe: "bg-pinheiro-900/95 text-marfim border-dourado-300/40",
      icone: "check-circle-2",
      corIcone: "text-dourado-300",
    },
    erro: {
      classe: "bg-vinho-800/95 text-white border-vinho-500/50",
      icone: "alert-circle",
      corIcone: "text-vinho-100",
    },
    info: {
      classe: "bg-pinheiro-950/95 text-pinheiro-100 border-dourado-300/25",
      icone: "info",
      corIcone: "text-dourado-300",
    },
  };

  const visual = estilos[tipo] || estilos.sucesso;
  const toast = document.createElement("div");
  toast.className = `toast-item pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-2xl text-sm ${visual.classe}`;
  toast.innerHTML = `
    <i data-lucide="${visual.icone}" class="w-5 h-5 ${visual.corIcone} shrink-0 mt-0.5"></i>
    <span class="leading-snug">${escaparHtml(mensagem)}</span>
  `;

  container.appendChild(toast);
  atualizarIcones();

  setTimeout(() => {
    toast.classList.add("toast-saindo");
    setTimeout(() => toast.remove(), 260);
  }, 3400);
}

/* ==========================================================================
   Atmosfera Visual: Canvas Leve de Neve/Ouro, Controle de Animação & Scroll
   ========================================================================== */

const motorParticulas = {
  canvas: null,
  ctx: null,
  largura: 0,
  altura: 0,
  itens: [],
  rafId: null,
  ultimoFrame: 0,
  resizeTimer: null,
};

function redimensionarCanvasParticulas() {
  const canvas = motorParticulas.canvas;
  if (!canvas) return;

  const largura = window.innerWidth;
  const altura = window.innerHeight;
  // Limita DPR em 1.5 para evitar preenchimento pesado em monitores 4K/Retina
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  motorParticulas.largura = largura;
  motorParticulas.altura = altura;
  canvas.width = Math.floor(largura * dpr);
  canvas.height = Math.floor(altura * dpr);

  if (motorParticulas.ctx) {
    motorParticulas.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  const ehMobile = largura < 768;
  const quantidade = ehMobile ? 14 : 26;
  const novas = [];

  for (let i = 0; i < quantidade; i += 1) {
    const ehOuro = i % 3 === 0;
    novas.push({
      ehOuro,
      x: Math.random() * largura,
      y: Math.random() * altura,
      raio: ehOuro ? 1.2 + Math.random() * 1.4 : 1.4 + Math.random() * 2.1,
      velY: ehOuro ? -(10 + Math.random() * 14) : (14 + Math.random() * 18),
      velX: (Math.random() - 0.5) * 10,
      fase: Math.random() * Math.PI * 2,
      opacidade: ehOuro ? 0.35 + Math.random() * 0.35 : 0.22 + Math.random() * 0.32,
    });
  }

  motorParticulas.itens = novas;
}

function renderizarFrameParticulas(timestamp) {
  motorParticulas.rafId = null;

  if (estado.animacoesPausadas || document.visibilityState === "hidden") {
    return;
  }

  // Limita em ~30fps (33ms) para suavidade constante com uso mínimo de CPU/GPU
  if (motorParticulas.ultimoFrame && timestamp - motorParticulas.ultimoFrame < 33) {
    motorParticulas.rafId = window.requestAnimationFrame(renderizarFrameParticulas);
    return;
  }

  const dt = motorParticulas.ultimoFrame
    ? Math.min((timestamp - motorParticulas.ultimoFrame) / 1000, 0.1)
    : 0.033;
  motorParticulas.ultimoFrame = timestamp;

  const { ctx, largura, altura, itens } = motorParticulas;
  if (!ctx) return;

  ctx.clearRect(0, 0, largura, altura);

  for (let i = 0; i < itens.length; i += 1) {
    const p = itens[i];
    p.fase += dt * 0.9;
    p.y += p.velY * dt;
    p.x += (p.velX + Math.sin(p.fase) * 6) * dt;

    if (!p.ehOuro && p.y > altura + 6) {
      p.y = -6;
      p.x = Math.random() * largura;
    } else if (p.ehOuro && p.y < -6) {
      p.y = altura + 6;
      p.x = Math.random() * largura;
    }

    if (p.x < -8) p.x = largura + 8;
    if (p.x > largura + 8) p.x = -8;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.raio, 0, Math.PI * 2);
    ctx.fillStyle = p.ehOuro
      ? `rgba(247, 225, 160, ${p.opacidade.toFixed(2)})`
      : `rgba(255, 252, 245, ${p.opacidade.toFixed(2)})`;
    ctx.fill();
  }

  motorParticulas.rafId = window.requestAnimationFrame(renderizarFrameParticulas);
}

function iniciarLoopParticulas() {
  if (!motorParticulas.canvas || motorParticulas.rafId !== null) return;
  if (estado.animacoesPausadas || document.visibilityState === "hidden") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  motorParticulas.ultimoFrame = 0;
  motorParticulas.rafId = window.requestAnimationFrame(renderizarFrameParticulas);
}

function pararLoopParticulas() {
  if (motorParticulas.rafId !== null) {
    window.cancelAnimationFrame(motorParticulas.rafId);
    motorParticulas.rafId = null;
  }
}

function aplicarPreferenciaAnimacoes(pausadas) {
  estado.animacoesPausadas = Boolean(pausadas);
  document.body.classList.toggle("animacoes-pausadas", estado.animacoesPausadas);

  if (estado.animacoesPausadas) {
    pararLoopParticulas();
  } else {
    iniciarLoopParticulas();
  }

  const btn = document.getElementById("btn-toggle-animacoes");
  if (btn) {
    btn.setAttribute("aria-pressed", String(estado.animacoesPausadas));
    btn.title = estado.animacoesPausadas ? "Retomar animações de fundo" : "Pausar animações de fundo";
    btn.innerHTML = estado.animacoesPausadas
      ? `<i data-lucide="pause-circle" class="w-4 h-4"></i><span class="hidden sm:inline">Neve Off</span>`
      : `<i data-lucide="sparkles" class="w-4 h-4"></i><span class="hidden sm:inline">Neve On</span>`;
    atualizarIcones();
  }
}

window.alternarAnimacoesFundo = function () {
  const proximoEstado = !estado.animacoesPausadas;
  aplicarPreferenciaAnimacoes(proximoEstado);
  try {
    localStorage.setItem(STORAGE_KEYS.ANIMACOES_PAUSADAS, proximoEstado ? "1" : "0");
  } catch (_) {
    // Ignora falha de escrita em modo privado restrito
  }

  mostrarToast(
    proximoEstado ? "Animações de fundo pausadas." : "Animações natalinas de fundo ativadas!",
    "info"
  );
};

function inicializarParticulasFundo() {
  const canvas = document.getElementById("canvas-particulas");
  if (!canvas) return;

  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  motorParticulas.canvas = canvas;
  motorParticulas.ctx = ctx;

  redimensionarCanvasParticulas();
  iniciarLoopParticulas();

  window.addEventListener(
    "resize",
    () => {
      clearTimeout(motorParticulas.resizeTimer);
      motorParticulas.resizeTimer = setTimeout(() => {
        redimensionarCanvasParticulas();
      }, 200);
    },
    { passive: true }
  );
}

function inicializarScrollReveal() {
  const elementos = document.querySelectorAll(".reveal-on-scroll");
  if (elementos.length === 0) return;

  const reduzirMovimento =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduzirMovimento || estado.animacoesPausadas || typeof IntersectionObserver === "undefined") {
    elementos.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  elementos.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Codificação / Ofuscação Base64 (UTF-8 segura + Chave Individual)
   ========================================================================== */

function textoParaBase64Utf8(texto) {
  const bytes = new TextEncoder().encode(texto);
  let binario = "";
  for (let i = 0; i < bytes.length; i += 1) {
    binario += String.fromCharCode(bytes[i]);
  }
  return btoa(binario);
}

function base64Utf8ParaTexto(base64) {
  const binario = atob(base64);
  const bytes = new Uint8Array(binario.length);
  for (let i = 0; i < binario.length; i += 1) {
    bytes[i] = binario.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function ofuscarComChave(textoClaro, chaveNormalizada, sal) {
  const segredo = `${chaveNormalizada}::${sal}::NATAL_TEIXEIRA`;
  const dadosBytes = new TextEncoder().encode(textoClaro);
  const segredoBytes = new TextEncoder().encode(segredo);
  const resultado = new Uint8Array(dadosBytes.length);

  for (let i = 0; i < dadosBytes.length; i += 1) {
    resultado[i] = dadosBytes[i] ^ segredoBytes[i % segredoBytes.length] ^ ((i * 31 + 17) & 0xff);
  }

  let binario = "";
  for (let i = 0; i < resultado.length; i += 1) {
    binario += String.fromCharCode(resultado[i]);
  }
  return btoa(binario);
}

function desofuscarComChave(base64Ofuscado, chaveNormalizada, sal) {
  const segredo = `${chaveNormalizada}::${sal}::NATAL_TEIXEIRA`;
  const binario = atob(base64Ofuscado);
  const cifrado = new Uint8Array(binario.length);
  for (let i = 0; i < binario.length; i += 1) {
    cifrado[i] = binario.charCodeAt(i);
  }

  const segredoBytes = new TextEncoder().encode(segredo);
  const claro = new Uint8Array(cifrado.length);
  for (let i = 0; i < cifrado.length; i += 1) {
    claro[i] = cifrado[i] ^ segredoBytes[i % segredoBytes.length] ^ ((i * 31 + 17) & 0xff);
  }

  return new TextDecoder().decode(claro);
}

function hashSimplesChave(chaveNormalizada, sal) {
  const entrada = `${sal}|${chaveNormalizada}|NT2026`;
  let hash = 2166136261;
  for (let i = 0; i < entrada.length; i += 1) {
    hash ^= entrada.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function codificarPacoteSorteio(pares) {
  const registros = pares.map(({ participante, sorteado }) => {
    const sal = gerarIdUnico();
    const chaveNorm = normalizarChave(participante.chave);
    const envelope = JSON.stringify({
      ok: "NT_OK",
      sorteado: sorteado.nome,
    });

    return {
      n: participante.nome,
      s: sal,
      v: hashSimplesChave(chaveNorm, sal),
      p: ofuscarComChave(envelope, chaveNorm, sal),
    };
  });

  const payload = {
    versao: 1,
    criadoEm: new Date().toISOString(),
    registros,
  };

  return textoParaBase64Utf8(JSON.stringify(payload));
}

function decodificarPacoteSorteio(stringBase64) {
  if (!stringBase64 || !stringBase64.trim()) return null;

  try {
    const json = base64Utf8ParaTexto(stringBase64.trim());
    const pacote = JSON.parse(json);
    if (!pacote || !Array.isArray(pacote.registros) || pacote.registros.length < 2) {
      return null;
    }
    return pacote;
  } catch (_) {
    return null;
  }
}

/* ==========================================================================
   Contagem Regressiva para a Ceia de Natal
   ========================================================================== */

function atualizarContagemRegressiva() {
  const agora = new Date();
  let anoAlvo = agora.getFullYear();
  let ceia = new Date(anoAlvo, 11, 24, 20, 0, 0); // 24 de Dezembro às 20h

  const fimNatal = new Date(anoAlvo, 11, 26, 0, 0, 0);
  const elDias = document.getElementById("countdown-dias");
  const elHoras = document.getElementById("countdown-horas");
  const elMin = document.getElementById("countdown-minutos");
  const elSeg = document.getElementById("countdown-segundos");
  const elMsg = document.getElementById("mensagem-contagem");

  if (!elDias || !elHoras || !elMin || !elSeg) return;

  if (agora >= ceia && agora < fimNatal) {
    elDias.textContent = "00";
    elHoras.textContent = "00";
    elMin.textContent = "00";
    elSeg.textContent = "00";
    if (elMsg) elMsg.textContent = "Feliz Natal, Família Teixeira! Que a nossa noite seja iluminada!";
    return;
  }

  if (agora >= fimNatal) {
    anoAlvo += 1;
    ceia = new Date(anoAlvo, 11, 24, 20, 0, 0);
  }

  const diff = ceia.getTime() - agora.getTime();
  const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
  const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutos = Math.floor((diff / (1000 * 60)) % 60);
  const segundos = Math.floor((diff / 1000) % 60);

  elDias.textContent = String(dias).padStart(2, "0");
  elHoras.textContent = String(horas).padStart(2, "0");
  elMin.textContent = String(minutos).padStart(2, "0");
  elSeg.textContent = String(segundos).padStart(2, "0");
}

/* ==========================================================================
   Módulo 1: Galeria Bento Grid & Modal Lightbox
   ========================================================================== */

function renderizarGaleria() {
  const grid = document.getElementById("galeria-grid");
  if (!grid) return;

  estado.fotosVisiveis =
    estado.filtroGaleria === "todos"
      ? [...FOTOS_GALERIA]
      : FOTOS_GALERIA.filter((foto) => foto.ano === estado.filtroGaleria);

  grid.innerHTML = estado.fotosVisiveis
    .map((foto, idx) => {
      const classeBento = estado.filtroGaleria === "todos" ? foto.bentoClasse : "sm:col-span-1 lg:col-span-2";
      return `
        <button
          type="button"
          onclick="abrirLightbox(${idx})"
          class="bento-item group relative overflow-hidden rounded-3xl bg-pinheiro-900 text-left focus:outline-none focus:ring-2 focus:ring-dourado-400 ${classeBento}"
        >
          <img
            src="${escaparHtml(foto.src)}"
            alt="${escaparHtml(foto.titulo)}"
            loading="lazy"
            class="w-full h-full object-cover"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity"></div>
          <div class="absolute top-3.5 left-3.5">
            <span class="inline-flex items-center px-2.5 py-1 rounded-full bg-pinheiro-950/85 border border-dourado-300/30 text-[11px] font-semibold text-dourado-300">
              ${escaparHtml(foto.tag)}
            </span>
          </div>
          <div class="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-pinheiro-950/85 border border-dourado-300/25 text-dourado-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <i data-lucide="maximize-2" class="w-4 h-4"></i>
          </div>
          <div class="absolute bottom-0 inset-x-0 p-4 sm:p-5">
            <h3 class="font-serif text-lg sm:text-xl font-bold text-marfim leading-snug">${escaparHtml(foto.titulo)}</h3>
            <p class="text-xs text-pinheiro-100/85 mt-1 line-clamp-2">${escaparHtml(foto.descricao)}</p>
          </div>
        </button>
      `;
    })
    .join("");

  atualizarIcones();
}

window.filtrarGaleria = function (ano) {
  estado.filtroGaleria = ano;

  document.querySelectorAll(".btn-filtro-galeria").forEach((btn) => {
    const ativo = btn.getAttribute("data-filtro") === ano;
    btn.className = ativo
      ? "btn-filtro-galeria px-3.5 py-1.5 rounded-full text-xs font-semibold bg-dourado-400 text-pinheiro-950 shadow-sm transition-all"
      : "btn-filtro-galeria px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-dourado-300/20 text-pinheiro-100 hover:border-dourado-300/50 transition-all";
  });

  renderizarGaleria();
};

function atualizarConteudoLightbox() {
  const foto = estado.fotosVisiveis[estado.indiceLightbox];
  if (!foto) return;

  const img = document.getElementById("lightbox-imagem");
  const tag = document.getElementById("lightbox-tag");
  const titulo = document.getElementById("lightbox-titulo");
  const desc = document.getElementById("lightbox-descricao");
  const contador = document.getElementById("lightbox-contador");

  if (img) {
    img.src = foto.src;
    img.alt = foto.titulo;
  }
  if (tag) tag.textContent = foto.tag;
  if (titulo) titulo.textContent = foto.titulo;
  if (desc) desc.textContent = foto.descricao;
  if (contador) contador.textContent = `${estado.indiceLightbox + 1} / ${estado.fotosVisiveis.length}`;
}

window.abrirLightbox = function (indice) {
  const modal = document.getElementById("modal-lightbox");
  if (!modal || !estado.fotosVisiveis[indice]) return;

  estado.indiceLightbox = indice;
  atualizarConteudoLightbox();
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  atualizarIcones();
};

window.fecharLightbox = function () {
  const modal = document.getElementById("modal-lightbox");
  if (!modal) return;

  modal.classList.add("hidden");
  document.body.style.overflow = "";
};

window.navegarLightbox = function (direcao) {
  const total = estado.fotosVisiveis.length;
  if (total === 0) return;

  estado.indiceLightbox = (estado.indiceLightbox + direcao + total) % total;
  atualizarConteudoLightbox();
};

/* ==========================================================================
   Módulo 2: Sistema de Amigo Oculto (Derangement + Chaves Secretas)
   ========================================================================== */

function obterPacoteSorteioAtivo() {
  if (typeof CONFIGURACAO_SORTEIO_FIXO === "string" && CONFIGURACAO_SORTEIO_FIXO.trim() !== "") {
    const pacoteFixo = decodificarPacoteSorteio(CONFIGURACAO_SORTEIO_FIXO);
    if (pacoteFixo) {
      return { origem: "fixo", pacote: pacoteFixo, codigo: CONFIGURACAO_SORTEIO_FIXO.trim() };
    }
  }

  if (estado.sorteioCodificadoLocal) {
    const pacoteLocal = decodificarPacoteSorteio(estado.sorteioCodificadoLocal);
    if (pacoteLocal) {
      return { origem: "local", pacote: pacoteLocal, codigo: estado.sorteioCodificadoLocal };
    }
  }

  return null;
}

function salvarParticipantesLocal() {
  localStorage.setItem(STORAGE_KEYS.PARTICIPANTES, JSON.stringify(estado.participantes));
}

function renderizarSugestoesChaves() {
  const container = document.getElementById("sugestoes-chaves-natalinas");
  if (!container) return;

  container.innerHTML = PALAVRAS_NATALINAS.map(
    (palavra) => `
      <button
        type="button"
        onclick="aplicarSugestaoChave('${palavra}')"
        class="px-2.5 py-1 rounded-lg bg-pinheiro-950/70 border border-dourado-300/20 hover:border-dourado-300/60 hover:bg-dourado-400/15 text-[11px] font-semibold text-pinheiro-100 hover:text-dourado-200 transition-colors"
      >
        ${palavra}
      </button>
    `
  ).join("");
}

function gerarChaveNatalinaUnica(palavraBase = null) {
  const usadas = new Set(estado.participantes.map((p) => normalizarChave(p.chave)));
  for (let tentativa = 0; tentativa < 50; tentativa += 1) {
    const palavra = palavraBase || PALAVRAS_NATALINAS[inteiroAleatorioSeguro(PALAVRAS_NATALINAS.length)];
    const numero = 100 + inteiroAleatorioSeguro(900);
    const candidata = `${palavra}-${numero}`;
    if (!usadas.has(normalizarChave(candidata))) {
      return candidata;
    }
  }
  return `NATAL-${1000 + inteiroAleatorioSeguro(9000)}`;
}

window.aplicarSugestaoChave = function (palavra) {
  const inputChave = document.getElementById("input-chave-participante");
  if (!inputChave) return;
  inputChave.value = gerarChaveNatalinaUnica(palavra);
  inputChave.focus();
};

window.sortearChaveAleatoria = function () {
  const inputChave = document.getElementById("input-chave-participante");
  if (!inputChave) return;
  inputChave.value = gerarChaveNatalinaUnica();
};

window.alternarAbaAmigoOculto = function (aba) {
  const painelConsultar = document.getElementById("painel-consultar");
  const painelOrganizador = document.getElementById("painel-organizador");
  const btnConsultar = document.getElementById("tab-btn-consultar");
  const btnOrganizador = document.getElementById("tab-btn-organizador");

  const ehConsultar = aba === "consultar";

  if (painelConsultar) painelConsultar.classList.toggle("hidden", !ehConsultar);
  if (painelOrganizador) painelOrganizador.classList.toggle("hidden", ehConsultar);

  if (btnConsultar) {
    btnConsultar.setAttribute("aria-selected", String(ehConsultar));
    btnConsultar.className = ehConsultar
      ? "flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-vinho-700 to-vinho-600 text-white shadow-md transition-all"
      : "flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold text-pinheiro-100/75 hover:text-dourado-300 transition-all";
  }

  if (btnOrganizador) {
    btnOrganizador.setAttribute("aria-selected", String(!ehConsultar));
    btnOrganizador.className = !ehConsultar
      ? "flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-vinho-700 to-vinho-600 text-white shadow-md transition-all"
      : "flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-semibold text-pinheiro-100/75 hover:text-dourado-300 transition-all";
  }

  if (!ehConsultar) {
    window.esconderResultadoAmigoOculto();
  }
};

window.alternarVisibilidadeSenha = function (inputId, btnId) {
  const input = document.getElementById(inputId);
  const btn = document.getElementById(btnId);
  if (!input || !btn) return;

  const mostrar = input.type === "password";
  input.type = mostrar ? "text" : "password";
  btn.innerHTML = `<i data-lucide="${mostrar ? "eye-off" : "eye"}" class="w-4 h-4"></i>`;
  atualizarIcones();
};

function renderizarPainelOrganizador() {
  const lista = document.getElementById("lista-participantes-organizador");
  const contador = document.getElementById("contador-participantes");
  const blocoCodigo = document.getElementById("bloco-codigo-sorteio");
  const textareaCodigo = document.getElementById("textarea-config-sorteio");

  if (contador) contador.textContent = String(estado.participantes.length);

  if (lista) {
    if (estado.participantes.length === 0) {
      lista.innerHTML = `
        <div class="rounded-2xl border border-dashed border-dourado-300/25 bg-pinheiro-950/55 p-6 text-center text-sm text-pinheiro-100/70">
          Nenhum familiar cadastrado ainda. Adicione os participantes ao lado para gerar o sorteio.
        </div>
      `;
    } else {
      lista.innerHTML = estado.participantes
        .map(
          (p, idx) => `
            <div class="flex items-center justify-between gap-3 rounded-2xl bg-pinheiro-950/65 border border-dourado-300/18 px-4 py-3">
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-dourado-400/20 border border-dourado-300/35 text-dourado-300 text-xs font-bold flex items-center justify-center shrink-0">${idx + 1}</span>
                  <p class="font-semibold text-sm text-marfim truncate">${escaparHtml(p.nome)}</p>
                </div>
                <p class="text-xs text-pinheiro-100/70 mt-1 pl-8">
                  Chave Secreta:
                  <code class="px-2 py-0.5 rounded bg-dourado-400/15 border border-dourado-300/25 text-dourado-200 font-bold tracking-wider">${escaparHtml(p.chave)}</code>
                </p>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onclick="copiarConviteParticipante('${p.id}')"
                  title="Copiar mensagem pronta para enviar no WhatsApp"
                  class="p-2 rounded-xl bg-emerald-500/15 border border-emerald-400/25 text-emerald-300 hover:bg-emerald-500/25 transition-colors"
                >
                  <i data-lucide="send" class="w-4 h-4"></i>
                </button>
                <button
                  type="button"
                  onclick="removerParticipante('${p.id}')"
                  title="Remover participante"
                  class="p-2 rounded-xl bg-vinho-600/25 border border-vinho-500/30 text-vinho-100 hover:bg-vinho-600/45 transition-colors"
                >
                  <i data-lucide="x" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          `
        )
        .join("");
    }
  }

  const ativo = obterPacoteSorteioAtivo();
  if (blocoCodigo && textareaCodigo) {
    if (estado.sorteioCodificadoLocal) {
      blocoCodigo.classList.remove("hidden");
      textareaCodigo.value = estado.sorteioCodificadoLocal;
    } else if (ativo && ativo.origem === "fixo") {
      blocoCodigo.classList.remove("hidden");
      textareaCodigo.value = ativo.codigo;
    } else {
      blocoCodigo.classList.add("hidden");
      textareaCodigo.value = "";
    }
  }

  atualizarIcones();
}

function renderizarConsultaSorteio() {
  const select = document.getElementById("select-participante-consulta");
  const badge = document.getElementById("badge-status-sorteio");
  const textoEstado = document.getElementById("texto-estado-consulta");
  const ativo = obterPacoteSorteioAtivo();

  if (badge) {
    if (!ativo) {
      badge.className = "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-pinheiro-900/85 border border-dourado-300/20 text-xs font-semibold text-pinheiro-100/85 self-start md:self-auto";
      badge.innerHTML = `<i data-lucide="clock" class="w-4 h-4 text-dourado-300"></i><span>Aguardando realização do sorteio</span>`;
    } else if (ativo.origem === "fixo") {
      badge.className = "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-950/85 border border-emerald-400/35 text-xs font-semibold text-emerald-200 self-start md:self-auto";
      badge.innerHTML = `<i data-lucide="lock" class="w-4 h-4 text-emerald-300"></i><span>Sorteio Oficial Publicado (${ativo.pacote.registros.length} participantes)</span>`;
    } else {
      badge.className = "inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-pinheiro-900/90 border border-dourado-300/35 text-xs font-semibold text-dourado-200 self-start md:self-auto";
      badge.innerHTML = `<i data-lucide="hard-drive" class="w-4 h-4 text-dourado-300"></i><span>Sorteio Local Ativo (${ativo.pacote.registros.length} participantes)</span>`;
    }
  }

  if (select) {
    const valorAtual = select.value;
    if (!ativo) {
      select.innerHTML = `<option value="">Nenhum sorteio disponível ainda...</option>`;
      select.disabled = true;
      if (textoEstado) {
        textoEstado.textContent = "O organizador ainda não realizou o sorteio. Acesse o Painel do Organizador para cadastrar os familiares e sortear.";
      }
    } else {
      const nomesOrdenados = [...ativo.pacote.registros]
        .map((r) => r.n)
        .sort((a, b) => a.localeCompare(b, "pt-BR"));

      select.disabled = false;
      select.innerHTML =
        `<option value="">Selecione seu nome...</option>` +
        nomesOrdenados.map((nome) => `<option value="${escaparHtml(nome)}">${escaparHtml(nome)}</option>`).join("");

      if (nomesOrdenados.includes(valorAtual)) {
        select.value = valorAtual;
      }

      if (textoEstado) {
        textoEstado.textContent = "Escolha seu nome ao lado e digite sua Chave Secreta para abrir seu envelope natalino.";
      }
    }
  }

  atualizarIcones();
}

window.adicionarParticipante = function (event) {
  event.preventDefault();

  const inputNome = document.getElementById("input-nome-participante");
  const inputChave = document.getElementById("input-chave-participante");
  if (!inputNome || !inputChave) return;

  const nome = inputNome.value.trim();
  const chave = inputChave.value.trim().toUpperCase();

  if (!nome || !chave) {
    mostrarToast("Informe o nome e a Chave Secreta do participante.", "erro");
    return;
  }

  const nomeDuplicado = estado.participantes.some(
    (p) => p.nome.toLocaleLowerCase("pt-BR") === nome.toLocaleLowerCase("pt-BR")
  );
  if (nomeDuplicado) {
    mostrarToast("Já existe um participante cadastrado com este nome.", "erro");
    return;
  }

  estado.participantes.push({
    id: gerarIdUnico(),
    nome,
    chave,
  });

  salvarParticipantesLocal();
  inputNome.value = "";
  inputChave.value = "";
  inputNome.focus();

  renderizarPainelOrganizador();
  mostrarToast(`${nome} adicionado(a) ao Amigo Oculto!`);
};

window.removerParticipante = function (id) {
  const removido = estado.participantes.find((p) => p.id === id);
  estado.participantes = estado.participantes.filter((p) => p.id !== id);
  salvarParticipantesLocal();
  renderizarPainelOrganizador();
  if (removido) {
    mostrarToast(`${removido.nome} removido(a) da lista.`, "info");
  }
};

window.copiarConviteParticipante = async function (id) {
  const p = estado.participantes.find((item) => item.id === id);
  if (!p) return;

  const linkSite = window.location.protocol.startsWith("http") ? window.location.href.split("#")[0] : "(cole aqui o link do site)";
  const mensagem = [
    `🎄 *Natal Teixeira — Amigo Oculto* 🎁`,
    `Olá, *${p.nome}*!`,
    ``,
    `O sorteio do nosso Amigo Oculto já foi feito!`,
    `Acesse o site, selecione seu nome e use a sua chave secreta individual:`,
    ``,
    `🔑 *Sua Chave Secreta:* \`${p.chave}\``,
    `🌐 *Site:* ${linkSite}`,
    ``,
    `_Guarde segredo e não compartilhe sua chave com ninguém!_ ✨`,
  ].join("\n");

  const ok = await copiarParaAreaDeTransferencia(mensagem);
  if (ok) {
    mostrarToast(`Convite privado de ${p.nome} copiado para o WhatsApp!`);
  } else {
    mostrarToast("Não foi possível copiar automaticamente.", "erro");
  }
};

/**
 * Algoritmo de Derangement (permutação sem ponto fixo):
 * Garante que nenhum participante tire a si mesmo e sem repetições.
 */
function gerarDerangement(lista) {
  const n = lista.length;
  if (n < 2) {
    throw new Error("É necessário pelo menos 2 participantes para realizar o sorteio.");
  }

  const indices = Array.from({ length: n }, (_, i) => i);

  for (let tentativa = 0; tentativa < 500; tentativa += 1) {
    for (let i = n - 1; i > 0; i -= 1) {
      const j = inteiroAleatorioSeguro(i + 1);
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }

    let valido = true;
    for (let i = 0; i < n; i += 1) {
      if (indices[i] === i) {
        valido = false;
        break;
      }
    }

    if (valido) {
      return lista.map((participante, i) => ({
        participante,
        sorteado: lista[indices[i]],
      }));
    }
  }

  const deslocamento = 1 + inteiroAleatorioSeguro(n - 1);
  return lista.map((participante, i) => ({
    participante,
    sorteado: lista[(i + deslocamento) % n],
  }));
}

window.realizarSorteio = function () {
  if (estado.participantes.length < 2) {
    mostrarToast("Cadastre pelo menos 2 participantes para sortear.", "erro");
    return;
  }

  try {
    const pares = gerarDerangement(estado.participantes);
    const stringCodificada = codificarPacoteSorteio(pares);

    estado.sorteioCodificadoLocal = stringCodificada;
    localStorage.setItem(STORAGE_KEYS.SORTEIO_LOCAL, stringCodificada);

    renderizarPainelOrganizador();
    renderizarConsultaSorteio();

    mostrarToast("Sorteio realizado com sucesso! Nenhum par foi revelado na tela.");
  } catch (erro) {
    mostrarToast(erro.message || "Erro ao realizar o sorteio.", "erro");
  }
};

window.copiarConfiguracaoFixa = async function () {
  const textarea = document.getElementById("textarea-config-sorteio");
  if (!textarea || !textarea.value) {
    mostrarToast("Realize um sorteio antes de copiar a string.", "erro");
    return;
  }

  const ok = await copiarParaAreaDeTransferencia(textarea.value);
  if (ok) {
    mostrarToast("String copiada! Cole em CONFIGURACAO_SORTEIO_FIXO no arquivo js/app.js.");
  } else {
    textarea.select();
    mostrarToast("Selecione e copie o texto da caixa manualmente.", "info");
  }
};

window.baixarBackupChaves = function () {
  if (estado.participantes.length === 0) {
    mostrarToast("Não há participantes cadastrados para exportar.", "erro");
    return;
  }

  const linhas = [
    "===================================================",
    "NATAL TEIXEIRA — BACKUP DE CHAVES DO ORGANIZADOR",
    `Gerado em: ${new Date().toLocaleString("pt-BR")}`,
    "ATENÇÃO: Guarde este arquivo fora do site público!",
    "===================================================",
    "",
    "LISTA DE CHAVES PARA ENVIO PRIVADO (SEM EXPOR PARES):",
    ...estado.participantes.map((p, i) => `${i + 1}. ${p.nome} -> Chave: ${p.chave}`),
    "",
  ];

  if (estado.sorteioCodificadoLocal) {
    linhas.push("STRING PARA CONFIGURACAO_SORTEIO_FIXO (js/app.js):");
    linhas.push(estado.sorteioCodificadoLocal);
  }

  const blob = new Blob([linhas.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `chaves-natal-teixeira-${new Date().getFullYear()}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  mostrarToast("Backup de chaves baixado para o seu dispositivo!");
};

window.limparSorteioLocal = function () {
  if (estado.participantes.length === 0 && !estado.sorteioCodificadoLocal) {
    mostrarToast("Não há dados locais para limpar.", "info");
    return;
  }

  const confirmou = window.confirm(
    "Deseja limpar a lista de participantes e o sorteio salvo localmente neste navegador?"
  );
  if (!confirmou) return;

  estado.participantes = [];
  estado.sorteioCodificadoLocal = "";
  localStorage.removeItem(STORAGE_KEYS.PARTICIPANTES);
  localStorage.removeItem(STORAGE_KEYS.SORTEIO_LOCAL);

  window.esconderResultadoAmigoOculto();
  renderizarPainelOrganizador();
  renderizarConsultaSorteio();
  mostrarToast("Dados locais do Amigo Oculto limpos.", "info");
};

window.consultarAmigoOculto = function (event) {
  event.preventDefault();

  const select = document.getElementById("select-participante-consulta");
  const inputChave = document.getElementById("input-chave-consulta");
  const erroEl = document.getElementById("erro-consulta-sorteio");
  const cardAguardando = document.getElementById("estado-aguardando-revelacao");
  const cardResultado = document.getElementById("card-resultado-revelado");
  const quemConsulta = document.getElementById("resultado-quem-consulta");
  const nomeSorteado = document.getElementById("resultado-nome-sorteado");

  const mostrarErro = (msg) => {
    if (erroEl) {
      erroEl.textContent = msg;
      erroEl.classList.remove("hidden");
    }
  };

  if (erroEl) erroEl.classList.add("hidden");

  const ativo = obterPacoteSorteioAtivo();
  if (!ativo) {
    mostrarErro("Ainda não existe um sorteio disponível para consulta.");
    return;
  }

  const nomeSelecionado = select ? select.value : "";
  const chaveDigitada = inputChave ? normalizarChave(inputChave.value) : "";

  if (!nomeSelecionado || !chaveDigitada) {
    mostrarErro("Selecione o seu nome e digite sua Chave Secreta.");
    return;
  }

  const registro = ativo.pacote.registros.find((r) => r.n === nomeSelecionado);
  if (!registro) {
    mostrarErro("Participante não encontrado no sorteio.");
    return;
  }

  if (hashSimplesChave(chaveDigitada, registro.s) !== registro.v) {
    mostrarErro("Chave Secreta incorreta. Confira a mensagem enviada pelo organizador.");
    return;
  }

  try {
    const envelopeTexto = desofuscarComChave(registro.p, chaveDigitada, registro.s);
    const envelope = JSON.parse(envelopeTexto);

    if (!envelope || envelope.ok !== "NT_OK" || !envelope.sorteado) {
      throw new Error("Falha de validação");
    }

    if (quemConsulta) quemConsulta.textContent = nomeSelecionado;
    if (nomeSorteado) nomeSorteado.textContent = envelope.sorteado;
    if (cardAguardando) cardAguardando.classList.add("hidden");
    if (cardResultado) cardResultado.classList.remove("hidden");
    if (inputChave) inputChave.value = "";

    atualizarIcones();
  } catch (_) {
    mostrarErro("Não foi possível desbloquear com esta chave. Verifique se digitou corretamente.");
  }
};

window.esconderResultadoAmigoOculto = function () {
  const cardAguardando = document.getElementById("estado-aguardando-revelacao");
  const cardResultado = document.getElementById("card-resultado-revelado");
  const nomeSorteado = document.getElementById("resultado-nome-sorteado");
  const inputChave = document.getElementById("input-chave-consulta");

  if (nomeSorteado) nomeSorteado.textContent = "";
  if (cardResultado) cardResultado.classList.add("hidden");
  if (cardAguardando) cardAguardando.classList.remove("hidden");
  if (inputChave) inputChave.value = "";
};

/* ==========================================================================
   Módulo 3: Calculadora de Despesas e Rateio Inteligente
   ========================================================================== */

function salvarRateioLocal() {
  localStorage.setItem(STORAGE_KEYS.RATEIO_CONFIG, JSON.stringify(estado.rateioConfig));
  localStorage.setItem(STORAGE_KEYS.DESPESAS, JSON.stringify(estado.despesas));
}

function calcularResumoRateio() {
  const totalPagantes = Math.max(1, parseInt(estado.rateioConfig.totalPagantes, 10) || 1);
  let isentosComida = Math.max(0, parseInt(estado.rateioConfig.isentosComida, 10) || 0);

  if (isentosComida > totalPagantes) {
    isentosComida = totalPagantes;
  }

  const pagantesComida = totalPagantes - isentosComida;

  const totais = {
    comida: 0,
    decoracao: 0,
    vasilhames: 0,
    outros: 0,
  };

  estado.despesas.forEach((d) => {
    const valor = Number(d.valor) || 0;
    if (Object.prototype.hasOwnProperty.call(totais, d.categoria)) {
      totais[d.categoria] += valor;
    } else {
      totais.outros += valor;
    }
  });

  const totalEstrutura = totais.decoracao + totais.vasilhames + totais.outros;
  const totalGeral = totais.comida + totalEstrutura;

  const cotaEstrutura = totalEstrutura / totalPagantes;
  const cotaComida = pagantesComida > 0 ? totais.comida / pagantesComida : 0;
  const cotaSemComida = cotaEstrutura;
  const cotaCompleta = cotaEstrutura + cotaComida;

  return {
    totalPagantes,
    isentosComida,
    pagantesComida,
    totais,
    totalEstrutura,
    totalGeral,
    cotaComida,
    cotaEstrutura,
    cotaSemComida,
    cotaCompleta,
  };
}

function renderizarCalculadora() {
  const resumo = calcularResumoRateio();

  const elAviso = document.getElementById("aviso-isentos-rateio");
  if (elAviso) {
    if (resumo.pagantesComida === 0 && resumo.totais.comida > 0) {
      elAviso.textContent =
        "Atenção: todos os pagantes estão marcados como Isentos da Comida, mas há gastos na categoria Comida. Reduza os isentos para dividir a ceia.";
      elAviso.classList.remove("hidden");
    } else {
      elAviso.classList.add("hidden");
    }
  }

  const setText = (id, texto) => {
    const el = document.getElementById(id);
    if (el) el.textContent = texto;
  };

  setText("valor-cota-completa", formatarMoeda(resumo.cotaCompleta));
  setText("valor-cota-sem-comida", formatarMoeda(resumo.cotaSemComida));
  setText("badge-pagantes-comida", `${resumo.pagantesComida} ${resumo.pagantesComida === 1 ? "pessoa" : "pessoas"}`);
  setText("badge-isentos-comida", `${resumo.isentosComida} ${resumo.isentosComida === 1 ? "isento" : "isentos"}`);
  setText("total-cat-comida", formatarMoeda(resumo.totais.comida));
  setText("total-cat-decoracao", formatarMoeda(resumo.totais.decoracao));
  setText("total-cat-vasilhames", formatarMoeda(resumo.totais.vasilhames));
  setText("total-cat-outros", formatarMoeda(resumo.totais.outros));
  setText("total-geral-despesas", formatarMoeda(resumo.totalGeral));
  setText("contador-despesas", String(estado.despesas.length));

  const lista = document.getElementById("lista-despesas");
  if (lista) {
    if (estado.despesas.length === 0) {
      lista.innerHTML = `
        <div class="rounded-2xl border border-dashed border-dourado-300/25 bg-pinheiro-950/55 p-6 text-center text-sm text-pinheiro-100/70">
          Nenhuma despesa lançada ainda. Adicione os gastos acima para ver o rateio automático.
        </div>
      `;
    } else {
      lista.innerHTML = estado.despesas
        .map((item) => {
          const cat = CATEGORIAS_DESPESA[item.categoria] || CATEGORIAS_DESPESA.outros;
          return `
            <div class="flex items-center justify-between gap-3 rounded-2xl bg-pinheiro-950/65 border border-dourado-300/18 px-4 py-3">
              <div class="min-w-0">
                <p class="font-semibold text-sm text-marfim truncate">${escaparHtml(item.descricao)}</p>
                <span class="inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${cat.badge}">
                  <span>${cat.emoji}</span>
                  <span>${cat.rotulo}</span>
                </span>
              </div>
              <div class="flex items-center gap-2.5 shrink-0">
                <strong class="text-sm font-bold text-dourado-300">${formatarMoeda(item.valor)}</strong>
                <button
                  type="button"
                  onclick="removerDespesa('${item.id}')"
                  aria-label="Remover despesa"
                  class="p-1.5 rounded-lg text-pinheiro-100/50 hover:text-vinho-100 hover:bg-vinho-700/40 transition-colors"
                >
                  <i data-lucide="trash-2" class="w-4 h-4"></i>
                </button>
              </div>
            </div>
          `;
        })
        .join("");
    }
  }

  atualizarIcones();
}

window.atualizarConfigRateio = function () {
  const inputPagantes = document.getElementById("input-total-pagantes");
  const inputIsentos = document.getElementById("input-isentos-comida");
  const inputPix = document.getElementById("input-chave-pix");

  const totalPagantes = Math.max(1, parseInt(inputPagantes ? inputPagantes.value : "1", 10) || 1);
  let isentosComida = Math.max(0, parseInt(inputIsentos ? inputIsentos.value : "0", 10) || 0);

  if (isentosComida > totalPagantes) {
    isentosComida = totalPagantes;
    if (inputIsentos) inputIsentos.value = String(isentosComida);
  }

  estado.rateioConfig = {
    totalPagantes,
    isentosComida,
    chavePix: inputPix ? inputPix.value.trim() : "",
  };

  salvarRateioLocal();
  renderizarCalculadora();
};

window.importarParticipantesParaRateio = function () {
  const ativo = obterPacoteSorteioAtivo();
  const qtd =
    estado.participantes.length > 0
      ? estado.participantes.length
      : ativo
      ? ativo.pacote.registros.length
      : 0;

  if (qtd === 0) {
    mostrarToast("Cadastre participantes no Amigo Oculto primeiro para sincronizar.", "info");
    return;
  }

  const inputPagantes = document.getElementById("input-total-pagantes");
  if (inputPagantes) inputPagantes.value = String(qtd);

  window.atualizarConfigRateio();
  mostrarToast(`Total de pagantes atualizado para ${qtd} com base no Amigo Oculto!`);
};

window.adicionarDespesa = function (event) {
  event.preventDefault();

  const inputDesc = document.getElementById("input-desc-despesa");
  const inputValor = document.getElementById("input-valor-despesa");
  const selectCat = document.getElementById("select-categoria-despesa");

  if (!inputDesc || !inputValor || !selectCat) return;

  const descricao = inputDesc.value.trim();
  const valor = parseFloat(inputValor.value);
  const categoria = selectCat.value;

  if (!descricao || !Number.isFinite(valor) || valor <= 0) {
    mostrarToast("Preencha uma descrição válida e um valor maior que zero.", "erro");
    return;
  }

  estado.despesas.unshift({
    id: gerarIdUnico(),
    descricao,
    valor,
    categoria,
  });

  salvarRateioLocal();
  inputDesc.value = "";
  inputValor.value = "";
  inputDesc.focus();

  renderizarCalculadora();
  mostrarToast(`Despesa "${descricao}" adicionada ao rateio!`);
};

window.removerDespesa = function (id) {
  estado.despesas = estado.despesas.filter((d) => d.id !== id);
  salvarRateioLocal();
  renderizarCalculadora();
  mostrarToast("Despesa removida.", "info");
};

window.limparDespesas = function () {
  if (estado.despesas.length === 0) {
    mostrarToast("A lista de despesas já está vazia.", "info");
    return;
  }

  if (!window.confirm("Deseja apagar todas as despesas lançadas na calculadora?")) {
    return;
  }

  estado.despesas = [];
  salvarRateioLocal();
  renderizarCalculadora();
  mostrarToast("Todas as despesas foram removidas.", "info");
};

window.copiarResumoWhatsApp = async function () {
  const r = calcularResumoRateio();

  const linhas = [
    `🎄 *NATAL TEIXEIRA — RESUMO DO RATEIO* 🎅`,
    ``,
    `👥 *Participantes no Rateio:*`,
    `• Total de Pagantes (Estrutura): *${r.totalPagantes}*`,
    `• Pagantes da Comida: *${r.pagantesComida}*`,
    `• Isentos da Comida (levam pratos): *${r.isentosComida}*`,
    ``,
    `🧾 *Resumo das Despesas:*`,
    `• 🍽️ Comida: ${formatarMoeda(r.totais.comida)}`,
    `• 🎄 Decoração: ${formatarMoeda(r.totais.decoracao)}`,
    `• 🥤 Vasilhames/Descartáveis: ${formatarMoeda(r.totais.vasilhames)}`,
    `• ✨ Outros: ${formatarMoeda(r.totais.outros)}`,
    `💰 *Total Geral:* *${formatarMoeda(r.totalGeral)}*`,
    ``,
    `📌 *VALORES POR PESSOA:*`,
    `✅ *Cota Completa (Comida + Estrutura):* *${formatarMoeda(r.cotaCompleta)}*`,
    `🎁 *Cota Sem Comida (Só Estrutura):* *${formatarMoeda(r.cotaSemComida)}*`,
  ];

  if (estado.rateioConfig.chavePix) {
    linhas.push(``, `💳 *Chave Pix para acerto:* \`${estado.rateioConfig.chavePix}\``);
  }

  linhas.push(``, `_Feliz Natal, Família Teixeira!_ ✨`);

  const ok = await copiarParaAreaDeTransferencia(linhas.join("\n"));
  if (ok) {
    mostrarToast("Resumo formatado copiado! Agora é só colar no grupo do WhatsApp.");
  } else {
    mostrarToast("Não foi possível copiar o resumo automaticamente.", "erro");
  }
};

/* ==========================================================================
   Carregamento de Estado Persistido e Inicialização (DOMContentLoaded)
   ========================================================================== */

function carregarEstadoPersistido() {
  try {
    const participantesSalvos = localStorage.getItem(STORAGE_KEYS.PARTICIPANTES);
    if (participantesSalvos) {
      const parsed = JSON.parse(participantesSalvos);
      if (Array.isArray(parsed)) estado.participantes = parsed;
    }

    const sorteioLocal = localStorage.getItem(STORAGE_KEYS.SORTEIO_LOCAL);
    if (sorteioLocal) {
      estado.sorteioCodificadoLocal = sorteioLocal;
    }

    const configSalva = localStorage.getItem(STORAGE_KEYS.RATEIO_CONFIG);
    if (configSalva) {
      const parsed = JSON.parse(configSalva);
      if (parsed && typeof parsed === "object") {
        estado.rateioConfig = {
          totalPagantes: Math.max(1, parseInt(parsed.totalPagantes, 10) || 10),
          isentosComida: Math.max(0, parseInt(parsed.isentosComida, 10) || 2),
          chavePix: typeof parsed.chavePix === "string" ? parsed.chavePix : "",
        };
      }
    }

    const despesasSalvas = localStorage.getItem(STORAGE_KEYS.DESPESAS);
    if (despesasSalvas) {
      const parsed = JSON.parse(despesasSalvas);
      if (Array.isArray(parsed)) estado.despesas = parsed;
    } else {
      estado.despesas = [
        { id: "ex-1", descricao: "Peru, Chester e acompanhamentos", valor: 480.0, categoria: "comida" },
        { id: "ex-2", descricao: "Guirlanda, velas e luzes", valor: 140.0, categoria: "decoracao" },
        { id: "ex-3", descricao: "Pratos, copos, guardanapos e gelo", valor: 90.0, categoria: "vasilhames" },
      ];
    }

    const animacoesSalvas = localStorage.getItem(STORAGE_KEYS.ANIMACOES_PAUSADAS);
    if (animacoesSalvas === "1") {
      estado.animacoesPausadas = true;
    }
  } catch (_) {
    // Mantém valores padrão em caso de erro de leitura do localStorage
  }

  const inputPagantes = document.getElementById("input-total-pagantes");
  const inputIsentos = document.getElementById("input-isentos-comida");
  const inputPix = document.getElementById("input-chave-pix");

  if (inputPagantes) inputPagantes.value = String(estado.rateioConfig.totalPagantes);
  if (inputIsentos) inputIsentos.value = String(estado.rateioConfig.isentosComida);
  if (inputPix) inputPix.value = estado.rateioConfig.chavePix;
}

window.addEventListener("DOMContentLoaded", () => {
  carregarEstadoPersistido();
  aplicarPreferenciaAnimacoes(estado.animacoesPausadas);
  inicializarParticulasFundo();

  atualizarContagemRegressiva();
  setInterval(atualizarContagemRegressiva, 1000);

  renderizarGaleria();
  renderizarSugestoesChaves();
  renderizarPainelOrganizador();
  renderizarConsultaSorteio();
  renderizarCalculadora();
  inicializarScrollReveal();
  atualizarIcones();

  // Fechar Lightbox ao clicar no fundo escuro
  const modal = document.getElementById("modal-lightbox");
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        window.fecharLightbox();
      }
    });
  }

  // Atalhos de teclado do Lightbox (Esc, Setas)
  document.addEventListener("keydown", (event) => {
    const modalAberto = modal && !modal.classList.contains("hidden");
    if (!modalAberto) return;

    if (event.key === "Escape") window.fecharLightbox();
    if (event.key === "ArrowLeft") window.navegarLightbox(-1);
    if (event.key === "ArrowRight") window.navegarLightbox(1);
  });

  // Privacidade & Performance: oculta resultado e pausa o Canvas ao sair da aba
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
      window.esconderResultadoAmigoOculto();
      pararLoopParticulas();
    } else {
      iniciarLoopParticulas();
    }
  });
});
