const CHAVE = "tarefas_v2";
const ROTULOS = { pendente: "Pendente", andamento: "Em andamento", concluida: "Concluída" };

let tarefas = carregar();
let filtroAtual = "todas";

const form = document.getElementById("form-tarefa");
const campoTitulo = document.getElementById("titulo");
const campoPrazo = document.getElementById("prazo");
const lista = document.getElementById("lista");
const vazio = document.getElementById("vazio");
const vazioTexto = document.getElementById("vazio-texto");
const filtros = document.getElementById("filtros");
const btnLimpar = document.getElementById("limpar");
const barra = document.getElementById("barra-progresso");
const progressoTexto = document.getElementById("progresso-texto");

/* ---------- Dados ---------- */

function carregar() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE));
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

function salvar() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(tarefas));
  } catch {
    // se o navegador bloquear o armazenamento, o app continua funcionando sem salvar
  }
}

/* ---------- Utilidades ---------- */

function hoje() {
  return new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD no fuso local
}

function formatarData(iso) {
  return iso.split("-").reverse().join("/");
}

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

/* ---------- Tela ---------- */

function renderizar() {
  const total = tarefas.length;
  const contagem = { todas: total, pendente: 0, andamento: 0, concluida: 0 };
  tarefas.forEach((t) => {
    if (contagem[t.status] !== undefined) contagem[t.status]++;
  });

  Object.keys(contagem).forEach((chave) => {
    document.getElementById("c-" + chave).textContent = contagem[chave];
  });

  const pct = total ? Math.round((contagem.concluida / total) * 100) : 0;
  barra.style.width = pct + "%";
  progressoTexto.textContent = total
    ? `${contagem.concluida} de ${total} concluídas (${pct}%)`
    : "Nenhuma tarefa ainda";
  btnLimpar.hidden = contagem.concluida === 0;

  // Concluídas por último; depois ordena por prazo
  const visiveis = tarefas
    .filter((t) => filtroAtual === "todas" || t.status === filtroAtual)
    .sort((a, b) => {
      const aFeita = a.status === "concluida";
      const bFeita = b.status === "concluida";
      if (aFeita !== bFeita) return aFeita ? 1 : -1;
      if (a.prazo && b.prazo) return a.prazo.localeCompare(b.prazo);
      if (a.prazo) return -1;
      if (b.prazo) return 1;
      return a.id - b.id;
    });

  lista.innerHTML = visiveis.map(montarItem).join("");

  vazio.hidden = visiveis.length > 0;
  vazioTexto.textContent = total
    ? "Nenhuma tarefa neste filtro."
    : "Adicione sua primeira tarefa acima!";
}

function montarItem(t) {
  const feita = t.status === "concluida";
  const atrasada = t.prazo && t.prazo < hoje() && !feita;
  const venceHoje = t.prazo && t.prazo === hoje() && !feita;

  let textoPrazo = "Sem prazo";
  if (t.prazo) {
    textoPrazo = "Prazo: " + formatarData(t.prazo);
    if (atrasada) textoPrazo += " · atrasada";
    if (venceHoje) textoPrazo += " · vence hoje";
  }

  const opcoes = Object.entries(ROTULOS)
    .map(([valor, rotulo]) =>
      `<option value="${valor}" ${t.status === valor ? "selected" : ""}>${rotulo}</option>`)
    .join("");

  return `
    <li class="item ${t.status} ${atrasada ? "atrasada" : ""}" data-id="${t.id}">
      <label class="check">
        <input type="checkbox" data-acao="check" ${feita ? "checked" : ""} />
        <span class="marca"></span>
      </label>
      <div class="info">
        <span class="nome">${escapar(t.titulo)}</span>
        <span class="prazo">${textoPrazo}</span>
      </div>
      <select class="status" data-acao="status">${opcoes}</select>
      <button type="button" class="remover" data-acao="remover" aria-label="Remover tarefa">✕</button>
    </li>`;
}

function definirFiltro(valor) {
  filtroAtual = valor;
  filtros.querySelectorAll(".filtro").forEach((botao) => {
    botao.classList.toggle("ativo", botao.dataset.filtro === valor);
  });
  renderizar();
}

/* ---------- Eventos ---------- */

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const titulo = campoTitulo.value.trim();
  if (!titulo) return;

  tarefas.push({ id: Date.now(), titulo, prazo: campoPrazo.value, status: "pendente" });
  salvar();
  form.reset();
  campoTitulo.focus();
  definirFiltro("todas");
});

filtros.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".filtro");
  if (botao) definirFiltro(botao.dataset.filtro);
});

lista.addEventListener("change", (evento) => {
  const alvo = evento.target;
  const item = alvo.closest(".item");
  if (!item) return;

  const tarefa = tarefas.find((t) => String(t.id) === item.dataset.id);
  if (!tarefa) return;

  if (alvo.dataset.acao === "check") {
    tarefa.status = alvo.checked ? "concluida" : "pendente";
  } else if (alvo.dataset.acao === "status") {
    tarefa.status = alvo.value;
  }
  salvar();
  renderizar();
});

lista.addEventListener("click", (evento) => {
  const botao = evento.target.closest('[data-acao="remover"]');
  if (!botao) return;

  const id = botao.closest(".item").dataset.id;
  tarefas = tarefas.filter((t) => String(t.id) !== id);
  salvar();
  renderizar();
});

btnLimpar.addEventListener("click", () => {
  if (!confirm("Remover todas as tarefas concluídas?")) return;
  tarefas = tarefas.filter((t) => t.status !== "concluida");
  salvar();
  renderizar();
});

/* ---------- Início ---------- */

document.querySelectorAll(".estrelas").forEach((el) => {
  el.innerHTML = "<span>✦</span>".repeat(12);
});

document.getElementById("data-hoje").textContent = new Date().toLocaleDateString("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

renderizar();