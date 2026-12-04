// Conteúdo do guia + links do jw.org + leitura do Firebase.
// Usado pela página do guia (index.html) e pela página de edição (editar.html).
(function () {
  const FIREBASE = {
    apiKey: "AIzaSyCokf0iPhV7hwb56EBf4y4UB8SvYKQNxY0",
    authDomain: "guia-estudo-pioneiros.firebaseapp.com",
    projectId: "guia-estudo-pioneiros",
    storageBucket: "guia-estudo-pioneiros.firebasestorage.app",
    messagingSenderId: "1091677460282",
    appId: "1:1091677460282:web:2d218d61fdb7fc5ee8a203",
  };

  // Os 66 livros, na ordem usada pelo jw.org (número = posição)
  const LIVROS = ["Gênesis", "Êxodo", "Levítico", "Números", "Deuteronômio", "Josué", "Juízes", "Rute",
    "1 Samuel", "2 Samuel", "1 Reis", "2 Reis", "1 Crônicas", "2 Crônicas", "Esdras", "Neemias", "Ester", "Jó",
    "Salmo", "Provérbios", "Eclesiastes", "Cântico de Salomão", "Isaías", "Jeremias", "Lamentações", "Ezequiel",
    "Daniel", "Oseias", "Joel", "Amós", "Obadias", "Jonas", "Miqueias", "Naum", "Habacuque", "Sofonias", "Ageu",
    "Zacarias", "Malaquias", "Mateus", "Marcos", "Lucas", "João", "Atos", "Romanos", "1 Coríntios", "2 Coríntios",
    "Gálatas", "Efésios", "Filipenses", "Colossenses", "1 Tessalonicenses", "2 Tessalonicenses", "1 Timóteo",
    "2 Timóteo", "Tito", "Filêmon", "Hebreus", "Tiago", "1 Pedro", "2 Pedro", "1 João", "2 João", "3 João",
    "Judas", "Apocalipse"];

  // Publicações mais usadas (código do jw.org → nome)
  const PUBLICACOES = [
    { codigo: "lmd", nome: "Ame as Pessoas — Faça Discípulos" },
    { codigo: "lff", nome: "Seja Feliz para Sempre! (livro)" },
    { codigo: "lfb", nome: "Lições que Você Pode Aprender da Bíblia" },
    { codigo: "od", nome: "Organizados para Fazer a Vontade de Jeová" },
    { codigo: "jy", nome: "Jesus — o Caminho, a Verdade e a Vida" },
    { codigo: "lvs", nome: "Continue a Amar a Deus" },
    { codigo: "cl", nome: "Achegue-se a Jeová" },
    { codigo: "bhs", nome: "O Que a Bíblia Realmente Ensina?" },
    { codigo: "scl", nome: "Princípios Bíblicos para a Vida Cristã" },
    { codigo: "th", nome: "Melhore Sua Leitura e Seu Ensino" },
  ];

  const p2 = (n) => String(n).padStart(2, "0");
  const p3 = (n) => String(n).padStart(3, "0");

  /** Link no jw.org para uma referência. */
  function linkDe(r) {
    if (!r) return "";
    const base = "https://www.jw.org/finder?wtlocale=T&";
    if (r.tipo === "biblia" && r.livro && r.cap && r.v1) {
      const ini = p2(r.livro) + p3(r.cap) + p3(r.v1);
      const fim = r.v2 && Number(r.v2) > Number(r.v1) ? "-" + p2(r.livro) + p3(r.cap) + p3(r.v2) : "";
      return `${base}prefer=lang&pub=nwtsty&bible=${ini}${fim}`;
    }
    if (r.tipo === "sentinela" && r.ano && r.mes) return `${base}pub=w&issue=${r.ano}${p2(r.mes)}`;
    if (r.tipo === "pub" && r.codigo) return `${base}pub=${encodeURIComponent(r.codigo.trim())}`;
    if (r.tipo === "link" && /^https:\/\//i.test(r.url || "")) return r.url.trim();
    return "";
  }

  /** Texto sugerido para uma referência (o editor pode mudar). */
  function textoSugerido(r) {
    if (r.tipo === "biblia" && r.livro && r.cap && r.v1) {
      const v2 = Number(r.v2), v1 = Number(r.v1);
      const vers = v2 > v1 ? (v2 === v1 + 1 ? `${v1}, ${v2}` : `${v1}-${v2}`) : `${v1}`;
      return `${LIVROS[r.livro - 1]} ${r.cap}:${vers}`;
    }
    if (r.tipo === "sentinela" && r.ano && r.mes) return `w${String(r.ano).slice(2)}.${p2(r.mes)}`;
    if (r.tipo === "pub") return (PUBLICACOES.find((p) => p.codigo === r.codigo) || {}).nome || r.codigo || "";
    return r.url || "";
  }

  const B = (livro, cap, v1, v2, texto) => ({ tipo: "biblia", livro, cap, v1, v2: v2 || null, texto });
  const W = (ano, mes, texto) => ({ tipo: "sentinela", ano, mes, texto });
  const P = (codigo, texto) => ({ tipo: "pub", codigo, texto });

  // Guia inicial (é o que aparece se o Firebase ainda não tiver nada salvo)
  const PADRAO = {
    id: "pioneiros-2026",
    rotulo: "Reunião com os pioneiros · 2025-2026",
    titulo: "Guia de estudo – Reunião com os pioneiros",
    intro: "Esta reunião é uma recapitulação da reunião especial com os pioneiros e missionários em campo de 2025-2026, realizada em conjunto com a assembleia de circuito.",
    destaque: "Fique à vontade para trazer suas anotações dessa reunião.",
    temas: [
      { tema: "Brandura e humildade", perguntas: [
        { p: "Mesmo quando as pessoas parecem não nos ouvir, como nossa brandura e humildade podem ajudar a atraí-las à verdade?",
          refs: [W(2025, 3, "w25.03 16 § 7"), P("lmd", "Ame as Pessoas — Faça Discípulos, lição 4, ponto 5")] },
      ]},
      { tema: "Paz na congregação", perguntas: [
        { p: "Como a congregação se beneficia quando tomamos a iniciativa de resolver conflitos de forma humilde?",
          refs: [B(40, 5, 23, 24, "Mateus 5:23, 24"), W(2020, 5, "w20.05 19 § 5")] },
        { p: "Por que é importante restaurar a paz rapidamente?", refs: [] },
      ]},
      { tema: "Força interior", perguntas: [
        { p: "Por que a brandura é um sinal de força interior?", refs: [B(55, 2, 24, 25, "2 Timóteo 2:24, 25")] },
        { p: "Quando somos insultados ou perseguidos, como a humildade nos ajuda?",
          refs: [B(60, 2, 21, 23, "Leia 1 Pedro 2:21-23"), W(2020, 5, "w20.05 18 §§ 8-10")] },
      ]},
      { tema: "Coisas mais importantes", perguntas: [
        { p: "Que ajustes você fez para ‘se certificar de quais são as coisas mais importantes’?",
          refs: [B(50, 1, 10, null, "Filipenses 1:10")],
          nota: "Por exemplo: descansar o suficiente, manter a vida simples ou cumprir diligentemente sua designação." },
        { p: "Como fazer isso tem reanimado você?", refs: [] },
      ]},
      { tema: "Programação e estudos", perguntas: [
        { p: "Como você tem ajustado sua programação para alcançar mais pessoas?", refs: [] },
        { p: "Como podemos manter nossos estudos bíblicos simples e agradáveis para os nossos estudantes e para nós mesmos?",
          refs: [P("lmd", "Ame as Pessoas — Faça Discípulos, lição 11, ponto 3")] },
      ]},
      { tema: "Contentamento e perdão", perguntas: [
        { p: "Como o contentamento nos ajuda a continuar ativos espiritualmente?",
          refs: [B(40, 6, 11, null, "Mateus 6:11"), B(54, 6, 6, 7, "1 Timóteo 6:6, 7")] },
        { p: "Depois de termos nos arrependido de erros do passado, por que é importante confiar na promessa de Jeová de nos perdoar de verdade?",
          refs: [B(19, 130, 4, null, "Salmo 130:4"), B(23, 55, 7, null, "Isaías 55:7")] },
      ]},
    ],
  };

  const CACHE = "guia-conteudo";
  const DOC_URL = `https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents/guias/atual?key=${FIREBASE.apiKey}`;

  function valido(g) {
    return g && typeof g.id === "string" && Array.isArray(g.temas) && g.temas.every((t) => Array.isArray(t.perguntas));
  }

  /** Lê o guia publicado. Sem internet (ou demorando), usa a última cópia guardada ou o guia inicial. */
  async function carregar(espera = 3000) {
    let guardado = null;
    try { guardado = JSON.parse(localStorage.getItem(CACHE)); } catch {}
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), espera);
      const r = await fetch(DOC_URL, { signal: ctrl.signal, cache: "no-store" });
      clearTimeout(t);
      if (r.ok) {
        const doc = await r.json();
        const g = JSON.parse(doc.fields.json.stringValue);
        if (valido(g)) {
          try { localStorage.setItem(CACHE, JSON.stringify(g)); } catch {}
          return g;
        }
      } else if (r.status === 404) {
        return valido(guardado) ? guardado : PADRAO;
      }
    } catch {}
    return valido(guardado) ? guardado : PADRAO;
  }

  window.GuiaDados = { FIREBASE, LIVROS, PUBLICACOES, PADRAO, linkDe, textoSugerido, carregar, valido };
})();
