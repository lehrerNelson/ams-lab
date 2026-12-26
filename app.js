// AMS Lab — modelador guiado pelas exigências do cliente e do mercado.
// Feito para alunos de até 15 anos: linguagem simples, exemplos do dia a dia
// da escola e uma explicação curta antes de cada tarefa.
// Cada etapa indica as aulas do RCO e o conteúdo curricular correspondente.
// Nada sai do aparelho: o progresso fica salvo no navegador (localStorage).

const PASSOS = [
  {
    id: "cliente",
    titulo: "1. Examinar o cliente",
    rco: "RCO · Aulas 64–65, 76–81 — Segmentação de clientes, Análise de perfis, Compreensão do usuário, Entrevistas, Personas e Mapas de empatia",
    explica:
      "Antes de inventar um app, a gente descobre para quem ele é. " +
      "“Cliente” aqui é a pessoa que vai usar o sistema: pode ser a tia da cantina, " +
      "o bibliotecário ou os próprios colegas. Examinar o cliente é conversar com ele, " +
      "ouvir o problema de verdade e anotar — não é adivinhar.",
    exemplo:
      "Exemplo: a fila da cantina no recreio é enorme. Conversando com a tia da cantina, " +
      "você descobre que o problema não é a comida, é que todo mundo paga na hora e trava a fila.",
    campos: [
      { id: "quem", rotulo: "Quem é o cliente? (quem vai usar o sistema)", dica: "Ex.: alunos que compram lanche na cantina" },
      { id: "problema", rotulo: "Qual é o problema dele hoje?", dica: "Ex.: fila gigante no recreio, perde o intervalo todo" },
      { id: "hoje", rotulo: "Como ele resolve isso hoje, sem o seu sistema?", dica: "Ex.: paga em dinheiro na hora, anota num caderninho" },
      { id: "persona", rotulo: "Persona: invente uma pessoa que representa esse cliente", dica: "Nome, idade e uma frase dela. Ex.: “Lia, 15 anos — ‘quero lanchar sem perder o recreio’”" },
    ],
  },
  {
    id: "mercado",
    titulo: "2. Examinar o mercado",
    rco: "RCO · Aulas 62–68, 94–95 — Briefing e Canvas, Canvas do Modelo de Negócio, Proposta de Valor, Relacionamento com Clientes, Fontes de Receita, Lean Canvas e Blueprint",
    explica:
      "Mercado é o mundo em volta do cliente: quem já resolve esse problema, quanto cobra " +
      "e onde falha. Se já existe algo parecido, seu sistema precisa ser melhor em alguma coisa — " +
      "mais rápido, mais simples ou funcionar sem internet, por exemplo.",
    exemplo:
      "Exemplo: já existe app de delivery, mas ele pede cartão de crédito e internet boa. " +
      "Na escola, aluno não tem cartão e o Wi-Fi cai. Aí está a sua chance.",
    campos: [
      { id: "concorrentes", rotulo: "Quem já resolve esse problema hoje?", dica: "Apps, sites ou até o jeito manual. Ex.: app de delivery, caderninho da cantina" },
      { id: "falha", rotulo: "Onde essas soluções falham para o seu cliente?", dica: "Ex.: pedem cartão, precisam de internet, são complicadas" },
      { id: "diferenca", rotulo: "O que o seu sistema vai fazer melhor?", dica: "Isso é a sua proposta de valor. Ex.: pede o lanche antes do recreio e paga na retirada" },
      { id: "receita", rotulo: "Se fosse um negócio, como ele ganharia dinheiro?", dica: "Ex.: a cantina paga uma mensalidade pequena; para o aluno é grátis" },
    ],
  },
  {
    id: "requisitos",
    titulo: "3. Requisitos",
    rco: "RCO · Competência técnica das aulas 66–97 — Dimensionar requisitos e funcionalidades do sistema; Realizar o levantamento de requisitos",
    explica:
      "Requisito é uma exigência escrita de forma clara. Requisito funcional é o que o sistema " +
      "faz (“o aluno escolhe o lanche e confirma o pedido”). Requisito não funcional é como ele " +
      "se comporta (“funciona sem internet”, “abre em menos de 3 segundos”). " +
      "Cada exigência do cliente e do mercado vira um requisito — um por linha.",
    exemplo:
      "Exemplo: “minha internet é ruim” (exigência) vira “o pedido fica salvo no celular e " +
      "envia quando a internet voltar” (requisito não funcional).",
    lista: {
      id: "requisitos",
      rotulo: "Adicione os requisitos, um de cada vez",
      dica: "Comece com os mais importantes. Ex.: RF1 — aluno monta o pedido antes do recreio",
      placeholder: "Ex.: RF1 — aluno escolhe o lanche e confirma",
    },
  },
  {
    id: "canvas",
    titulo: "4. Canvas do modelo",
    rco: "RCO · Aulas 63–68 — Canvas do Modelo de Negócio, Segmentação de Clientes, Proposta de Valor, Relacionamento com Clientes, Fontes de Receita",
    explica:
      "O Canvas é um mapa de uma página só com as peças do seu sistema-negócio. " +
      "Ele obriga você a pensar em tudo junto: quem usa, o que ganha, como chega até ele " +
      "e como o dinheiro entra. Se um quadrinho ficar vazio, é sinal de que falta pensar.",
    exemplo:
      "Exemplo: segmento = alunos da escola; proposta de valor = lanche sem fila; " +
      "canal = app no celular; receita = mensalidade da cantina.",
    campos: [
      { id: "segmento", rotulo: "Segmento de clientes — para quem é?", dica: "Ex.: alunos do ensino médio da escola" },
      { id: "proposta", rotulo: "Proposta de valor — o que ele ganha?", dica: "Ex.: pedir antes e só retirar, sem fila" },
      { id: "relacionamento", rotulo: "Relacionamento — como você cuida do cliente?", dica: "Ex.: avisos no app, suporte na secretaria" },
      { id: "canais", rotulo: "Canais — como o sistema chega até ele?", dica: "Ex.: celular, computador da escola" },
      { id: "fontes", rotulo: "Fontes de receita — de onde vem o dinheiro?", dica: "Ex.: mensalidade paga pela cantina" },
    ],
  },
  {
    id: "modelagem",
    titulo: "5. Modelagem",
    rco: "RCO · Aulas 81, 85–86 — Cenários e Histórias de Usuário, Ideias em Papel (Wireframes), Prototipação",
    explica:
      "Modelar é desenhar o sistema antes de programar, igual à planta de uma casa. " +
      "Caso de uso é uma ação completa (“fazer pedido”). Classe é um tipo de coisa do sistema " +
      "(Aluno, Pedido, Lanche). O fluxo mostra o caminho: o que entra, o que o sistema faz " +
      "com isso e o que sai.",
    exemplo:
      "Exemplo: entra o pedido do aluno → o sistema confere o estoque e soma o preço → " +
      "sai a senha de retirada.",
    campos: [
      { id: "casos", rotulo: "Casos de uso — o que o usuário faz no sistema? (um por linha)", dica: "Ex.: fazer pedido; cancelar pedido; ver cardápio" },
      { id: "classes", rotulo: "Classes — quais são as “coisas” do sistema? (uma por linha)", dica: "Ex.: Aluno; Pedido; Lanche; Cantina" },
      { id: "fluxo", rotulo: "Fluxo — o que entra, o que acontece e o que sai?", dica: "Ex.: entra o pedido → confere estoque e soma → sai a senha" },
      { id: "telas", rotulo: "Telas do wireframe — quais telas o app terá? (uma por linha)", dica: "Ex.: cardápio; meu pedido; senha de retirada" },
    ],
  },
  {
    id: "mvp",
    titulo: "6. MVP e usabilidade",
    rco: "RCO · Aulas 83, 87–89, 96–97 — MVP e MLP, Heurísticas de Nielsen, Leis de Usabilidade, Desenvolvimento e Validação do MVP",
    explica:
      "MVP é a menor versão do sistema que já resolve o problema de verdade. Não é a versão " +
      "“mais ou menos”: é o mínimo completo. Depois, você confere a usabilidade com as " +
      "heurísticas de Nielsen — regras simples para o app não confundir ninguém.",
    exemplo:
      "Exemplo: o MVP da cantina é só cardápio + pedido + senha. Pagamento pelo app e " +
      "avaliação do lanche ficam para depois.",
    lista: {
      id: "mvpItens",
      rotulo: "O que entra no MVP? (um item de cada vez)",
      dica: "Só o essencial para resolver o problema do cliente",
      placeholder: "Ex.: ver o cardápio do dia",
    },
    checks: [
      "O usuário sempre sabe onde está e o que está acontecendo (visibilidade do estado)",
      "As palavras são as que o aluno usa no dia a dia, sem termos difíceis",
      "Dá para desfazer ou voltar sem perder tudo (controle e liberdade)",
      "Botões e telas seguem sempre o mesmo padrão (consistência)",
      "O app ajuda a não errar antes de acontecer (prevenção de erros)",
      "A pessoa reconhece as opções em vez de ter que decorar (reconhecimento)",
      "Quem já sabe usar consegue ir mais rápido (flexibilidade)",
      "A tela só mostra o que importa, sem enfeite que atrapalha (design simples)",
      "Se der erro, a mensagem explica em português claro o que fazer",
      "Existe ajuda fácil de achar quando a pessoa trava",
    ],
  },
];

// Roteiro curricular do RCO (2º e 3º trimestres) para consulta na tela final.
const ROTEIRO_RCO = [
  ["2º trimestre", "34–42", "Agilidade e Scrum: épicos, histórias de usuário, backlog, releases"],
  ["2º trimestre", "43–48", "Gestão de riscos, entregas incrementais, mudanças ágeis"],
  ["2º trimestre", "49–52", "Qualidade: garantia, gerenciamento e responsabilidades"],
  ["2º trimestre", "53–55", "Kanban, gestão visual e priorização de tarefas"],
  ["2º trimestre", "56–61", "Liderança, comunicação e gestão de pessoas"],
  ["2º trimestre", "62–65", "Briefing, Canvas, segmentação de clientes e perfis"],
  ["3º trimestre", "66–68", "Proposta de valor, relacionamento com clientes, fontes de receita"],
  ["3º trimestre", "69–84", "UX: fundamentos, pesquisa com usuários, entrevistas, personas, MVP/MLP"],
  ["3º trimestre", "85–89", "Wireframes, prototipação e heurísticas de usabilidade"],
  ["3º trimestre", "90–95", "Design de serviços, Lean Canvas e blueprint"],
  ["3º trimestre", "96–97", "Desenvolvimento e validação do MVP"],
];

const estado = JSON.parse(localStorage.getItem("amsLab") || "{}");
let atual = 0;

function salvar() {
  localStorage.setItem("amsLab", JSON.stringify(estado));
  atualizarProgresso();
}

function campoPreenchido(passo) {
  const dados = estado[passo.id] || {};
  if (passo.lista) return (dados[passo.lista.id] || []).length > 0;
  return (passo.campos || []).some((c) => (dados[c.id] || "").trim());
}

function atualizarProgresso() {
  const feitos = PASSOS.filter(campoPreenchido).length;
  document.getElementById("barra").style.width = (feitos / PASSOS.length) * 100 + "%";
  document.getElementById("progressoTexto").textContent =
    feitos + " de " + PASSOS.length + " etapas com conteúdo";
  document.querySelectorAll("nav button").forEach((b, i) => {
    b.classList.toggle("ativo", i === atual);
    b.classList.toggle("feito", campoPreenchido(PASSOS[i]));
  });
}

function desenharNav() {
  const nav = document.getElementById("passos");
  nav.innerHTML = "";
  PASSOS.forEach((p, i) => {
    const b = document.createElement("button");
    b.textContent = p.titulo;
    b.onclick = () => { atual = i; desenhar(); };
    nav.appendChild(b);
  });
}

function desenhar() {
  const passo = PASSOS[atual];
  estado[passo.id] = estado[passo.id] || {};
  const dados = estado[passo.id];
  let html = "<section><h2>" + passo.titulo + "</h2>";
  html += '<div class="rco">📚 <strong>Conteúdo curricular:</strong> ' + passo.rco + "</div>";
  html += "<p>" + passo.explica + "</p>";
  html += '<p class="dica">💡 ' + passo.exemplo + "</p>";

  (passo.campos || []).forEach((c) => {
    html += "<label>" + c.rotulo + "</label>";
    html += '<textarea data-campo="' + c.id + '">' + (dados[c.id] || "") + "</textarea>";
    html += '<p class="dica">' + c.dica + "</p>";
  });

  if (passo.lista) {
    const itens = dados[passo.lista.id] || [];
    html += "<label>" + passo.lista.rotulo + "</label>";
    html += '<ul class="lista">' + itens.map((item, i) =>
      "<li><span>" + item + '</span><button data-remover="' + i + '" title="Remover">✕</button></li>'
    ).join("") + "</ul>";
    html += '<div class="adicionar"><input id="novoItem" placeholder="' + passo.lista.placeholder +
      '"><button class="acao" id="adicionarItem">Adicionar</button></div>';
    html += '<p class="dica">' + passo.lista.dica + "</p>";
  }

  if (passo.checks) {
    html += "<label>Checklist de usabilidade (heurísticas de Nielsen)</label>";
    passo.checks.forEach((texto, i) => {
      const marcado = (dados.checks || [])[i] ? " checked" : "";
      html += '<div class="check"><input type="checkbox" data-check="' + i + '"' + marcado +
        "><span>" + texto + "</span></div>";
    });
  }

  if (atual === PASSOS.length - 1) {
    html += "<label>Roteiro curricular de AMS no RCO (2º e 3º trimestres)</label><table>" +
      "<tr><th>Trimestre</th><th>Aulas</th><th>Conteúdo</th></tr>" +
      ROTEIRO_RCO.map((l) => "<tr><td>" + l[0] + "</td><td>" + l[1] + "</td><td>" + l[2] + "</td></tr>").join("") +
      "</table>";
  }

  html += "</section>";
  document.getElementById("app").innerHTML = html;

  document.querySelectorAll("[data-campo]").forEach((el) => {
    el.oninput = () => { dados[el.dataset.campo] = el.value; salvar(); };
  });
  document.querySelectorAll("[data-check]").forEach((el) => {
    el.onchange = () => {
      dados.checks = dados.checks || [];
      dados.checks[Number(el.dataset.check)] = el.checked;
      salvar();
    };
  });
  const botao = document.getElementById("adicionarItem");
  if (botao) {
    const adicionar = () => {
      const input = document.getElementById("novoItem");
      if (!input.value.trim()) return;
      dados[passo.lista.id] = dados[passo.lista.id] || [];
      dados[passo.lista.id].push(input.value.trim());
      salvar(); desenhar();
    };
    botao.onclick = adicionar;
    document.getElementById("novoItem").onkeydown = (e) => { if (e.key === "Enter") adicionar(); };
    document.querySelectorAll("[data-remover]").forEach((b) => {
      b.onclick = () => { dados[passo.lista.id].splice(Number(b.dataset.remover), 1); salvar(); desenhar(); };
    });
  }
  atualizarProgresso();
}

function exportar() {
  let md = "# AMS Lab — documento do projeto\n\n";
  md += "AMS — Análise e Método para Sistemas · 1º Ano N · Colégio Estadual Pedro Macedo\n\n";
  PASSOS.forEach((passo) => {
    const dados = estado[passo.id] || {};
    md += "## " + passo.titulo + "\n\n";
    md += "> Conteúdo curricular: " + passo.rco + "\n\n";
    (passo.campos || []).forEach((c) => {
      md += "**" + c.rotulo + "**\n\n" + ((dados[c.id] || "").trim() || "_(em branco)_") + "\n\n";
    });
    if (passo.lista) {
      md += "**" + passo.lista.rotulo + "**\n\n";
      const itens = dados[passo.lista.id] || [];
      md += itens.length ? itens.map((i) => "- " + i).join("\n") + "\n\n" : "_(em branco)_\n\n";
    }
    if (passo.checks) {
      md += "**Checklist de usabilidade (Nielsen)**\n\n";
      passo.checks.forEach((texto, i) => {
        md += "- [" + ((dados.checks || [])[i] ? "x" : " ") + "] " + texto + "\n";
      });
      md += "\n";
    }
  });
  const blob = new Blob([md], { type: "text/markdown" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "ams-lab-projeto.md";
  a.click();
  URL.revokeObjectURL(a.href);
}

document.getElementById("anterior").onclick = () => { if (atual > 0) { atual--; desenhar(); } };
document.getElementById("proximo").onclick = () => { if (atual < PASSOS.length - 1) { atual++; desenhar(); } };
document.getElementById("exportar").onclick = exportar;

desenharNav();
desenhar();
