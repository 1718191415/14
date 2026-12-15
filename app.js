const DADOS_INICIAIS = [
  // OP1 - PAULO
  ["OP1", "PAULO", 1, "ANANINDEUA I", "Pendente", "Pendente"],
  ["OP1", "PAULO", 2, "ANANINDEUA II", "Pendente", "Pendente"],
  ["OP1", "PAULO", 3, "BREVES", "Pendente", "Pendente"],
  ["OP1", "PAULO", 4, "ICOARACI", "Pendente", "Pendente"],
  ["OP1", "PAULO", 5, "MARABÁ", "Pendente", "Pendente"],
  ["OP1", "PAULO", 6, "NOVO REPARTIMENTO", "Pendente", "Pendente"],
  ["OP1", "PAULO", 7, "PARAGOMINAS", "Pendente", "Pendente"],
  ["OP1", "PAULO", 8, "PARAUAPEBAS", "Pendente", "Pendente"],
  ["OP1", "PAULO", 9, "PEDREIRA I", "Pendente", "Pendente"],
  ["OP1", "PAULO", 10, "PEDREIRA II", "Pendente", "Pendente"],
  ["OP1", "PAULO", 11, "REDENÇÃO/C. ARAGUAIA/STN ARAGUAIA", "Pendente", "Pendente"],
  ["OP1", "PAULO", 12, "SOURE", "Pendente", "Pendente"],
  ["OP1", "PAULO", 13, "TUCURUÍ", "Pendente", "Pendente"],
  ["OP1", "PAULO", 14, "SÃO FELIX DO XINGU", "Pendente", "Pendente"],

  // OP2 - SILVIA
  ["OP2", "SILVIA", 1, "ALENQUER", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 2, "ALTAMIRA", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 3, "BRAGANÇA", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 4, "CAPANEMA", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 5, "CASTANHAL I", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 6, "CASTANHAL II", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 7, "ITAITUBA", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 8, "MACAPÁ", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 9, "MONTE ALEGRE", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 10, "REDUTO I", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 11, "REDUTO II", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 12, "SANTANA", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 13, "SANTARÉM", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 14, "SÃO MIGUEL DO GUAMÁ", "Pendente", "Pendente"],
  ["OP2", "SILVIA", 15, "ÓBIDOS", "Pendente", "Pendente"],

  // OP3 - FABRICIO
  ["OP3", "FABRICIO", 1, "ARIQUEMES", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 2, "BOA VISTA", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 3, "BRASILÉIA / XAPURI", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 4, "CARACARAÍ", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 5, "CRUZEIRO DO SUL", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 6, "FEIJÓ/TARAUACÁ", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 7, "GUAJARÁ-MIRIM", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 8, "HUMAITÁ", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 9, "ITACOATIARA / MAUÉS", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 10, "JI-PARANÁ", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 11, "MANACAPURU", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 12, "MANAUS I", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 13, "MANAUS II", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 14, "PARINTINS", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 15, "PORTO VELHO I", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 16, "PORTO VELHO II", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 17, "RIO BRANCO I", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 18, "RIO BRANCO II / BOCA DO ACRE", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 19, "RORAINÓPOLIS", "Pendente", "Pendente"],
  ["OP3", "FABRICIO", 20, "SENA MADUREIRA", "Pendente", "Pendente"],

  // OP4 - RAILSON
  ["OP4", "RAILSON", 1, "ABAETETUBA I", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 2, "ABAETETUBA II", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 3, "ARAGUAÍNA", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 4, "BACABAL", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 5, "CAMETÁ", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 6, "CAROATÁ", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 7, "CAXIAS", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 8, "GURUPI", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 9, "IGARAPÉ-MIRI", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 10, "IMPERATRIZ", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 11, "LAGOA DA CONFUSÃO", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 12, "MIRANORTE", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 13, "PALMAS / MIRACEMA", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 14, "PARAÍSO DO TOCANTINS", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 15, "SÃO LUÍS I", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 16, "SÃO LUÍS II", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 17, "TAILÂNDIA", "Pendente", "Pendente"],
  ["OP4", "RAILSON", 18, "TOMÉ-AÇU", "Pendente", "Pendente"],

  // RURAL - GUILHERME
  ["RURAL", "GUILHERME", 1, "ABAETETUBA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 2, "ALTAMIRA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 3, "ANANINDEUA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 4, "BOA VISTA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 5, "BRAGANÇA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 6, "CAPANEMA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 7, "CASTANHAL RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 8, "CRUZEIRO SUL RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 9, "ITACOATIARA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 10, "MACAPÁ RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 11, "MANACAPURU RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 12, "MANAUS RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 13, "PEDREIRA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 14, "PORTO VEL RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 15, "RIO BRANCO RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 16, "SANTARÉM RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 17, "SÃO MIGUEL DO GUAMÁ RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 18, "SENA MADUREIRA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 19, "TAILÂNDIA RURAL", "Pendente", "Pendente"],
  ["RURAL", "GUILHERME", 20, "TOMÉ-AÇU RURAL", "Pendente", "Pendente"]
];

let registros = [];

const elOperacao = document.getElementById("filtro-operacao");
const elGerencia = document.getElementById("filtro-gerencia");
const elS1 = document.getElementById("filtro-s1");
const elS2 = document.getElementById("filtro-s2");
const elBusca = document.getElementById("filtro-busca");
const elTabela = document.getElementById("corpo-tabela");
const elStatus = document.getElementById("status-conexao");

function normalizarStatus(valor, padrao = "Pendente") {
  const limpo = String(valor || "").trim().toLowerCase();
  if (limpo === "entregue") return "Entregue";
  if (limpo === "pendente") return "Pendente";
  return padrao;
}

function parseCSV(texto) {
  const linhas = texto.trim().split(/\r?\n/).filter(Boolean);
  if (linhas.length <= 1) return [];

  return linhas.slice(1).map((linha) => {
    const cols = linha.split(",").map((c) => c.replace(/^"|"$/g, "").trim());
    return {
      operacao: cols[0] || "",
      gerencia: cols[1] || "",
      numero: cols[2] || "",
      umf: cols[3] || "",
      s1: normalizarStatus(cols[4]),
      s2: normalizarStatus(cols[5])
    };
  }).filter((item) => item.umf);
}

function dadosFallback() {
  return DADOS_INICIAIS.map(([operacao, gerencia, numero, umf, s1, s2]) => ({
    operacao,
    gerencia,
    numero,
    umf,
    s1,
    s2
  }));
}

async function carregarDados() {
  const url = (APP_CONFIG && APP_CONFIG.SHEETS_CSV_URL || "").trim();

  if (!url) {
    registros = dadosFallback();
    elStatus.textContent = "Exibindo base inicial (configure SHEETS_CSV_URL em config.js para ler o Google Sheets ao vivo)";
    popularSelects();
    renderizar();
    return;
  }

  try {
    elStatus.textContent = "Sincronizando com o Google Sheets...";
    const resp = await fetch(`${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`);
    if (!resp.ok) throw new Error("Falha ao buscar CSV");
    const csv = await resp.text();
    const lidos = parseCSV(csv);
    if (!lidos.length) throw new Error("Planilha vazia ou cabeçalho diferente");

    registros = lidos;
    elStatus.textContent = `Conectado ao Google Sheets • ${registros.length} UMFs carregadas`;
  } catch (err) {
    registros = dadosFallback();
    elStatus.textContent = "Não foi possível ler o Sheets agora; exibindo base inicial.";
  }

  popularSelects();
  renderizar();
}

function popularSelects() {
  const ops = [...new Set(registros.map((r) => r.operacao).filter(Boolean))];
  const gerencias = [...new Set(registros.map((r) => r.gerencia).filter(Boolean))];

  const opAtual = elOperacao.value || "TODAS";
  const gerAtual = elGerencia.value || "TODAS";

  elOperacao.innerHTML = `<option value="TODAS">Todas</option>` +
    ops.map((o) => `<option value="${o}">${o}</option>`).join("");
  elGerencia.innerHTML = `<option value="TODAS">Todas</option>` +
    gerencias.map((g) => `<option value="${g}">${g}</option>`).join("");

  if (ops.includes(opAtual)) elOperacao.value = opAtual;
  if (gerencias.includes(gerAtual)) elGerencia.value = gerAtual;
}

function badgeHTML(status) {
  const classe = status === "Entregue" ? "entregue" : "pendente";
  return `<span class="badge ${classe}">${status}</span>`;
}

function renderizar() {
  const op = elOperacao.value;
  const ger = elGerencia.value;
  const s1 = elS1.value;
  const s2 = elS2.value;
  const busca = elBusca.value.trim().toLowerCase();

  const filtrados = registros.filter((item) => {
    if (op !== "TODAS" && item.operacao !== op) return false;
    if (ger !== "TODAS" && item.gerencia !== ger) return false;
    if (s1 !== "TODOS" && item.s1 !== s1) return false;
    if (s2 !== "TODOS" && item.s2 !== s2) return false;
    if (busca && !item.umf.toLowerCase().includes(busca)) return false;
    return true;
  });

  document.getElementById("total-umfs").textContent = filtrados.length;
  document.getElementById("entregues-s1").textContent =
    filtrados.filter((i) => i.s1 === "Entregue").length;
  document.getElementById("entregues-s2").textContent =
    filtrados.filter((i) => i.s2 === "Entregue").length;

  if (!filtrados.length) {
    elTabela.innerHTML = `<tr><td colspan="6">Nenhuma UMF encontrada com esses filtros.</td></tr>`;
    return;
  }

  elTabela.innerHTML = filtrados.map((item) => `
    <tr>
      <td>${item.operacao}</td>
      <td>${item.gerencia}</td>
      <td>${item.numero}</td>
      <td><strong>${item.umf}</strong></td>
      <td>${badgeHTML(item.s1)}</td>
      <td>${badgeHTML(item.s2)}</td>
    </tr>
  `).join("");
}

[elOperacao, elGerencia, elS1, elS2].forEach((el) => el.addEventListener("change", renderizar));
elBusca.addEventListener("input", renderizar);

document.getElementById("btn-limpar").addEventListener("click", () => {
  elOperacao.value = "TODAS";
  elGerencia.value = "TODAS";
  elS1.value = "TODOS";
  elS2.value = "TODOS";
  elBusca.value = "";
  renderizar();
});

document.getElementById("btn-atualizar").addEventListener("click", carregarDados);

carregarDados();
