/* Ajuda do humor (RN-15a): as 4 perguntas, as 97 palavras e as duas regras (as do teste do web app, commit e1283cb),
   com o desenho do app: botão de texto no passo do humor e folha de baixo. Só protótipo: nada é salvo. */
(function () {
  var PER = [["energia", "Energia", "Como esteve a sua energia, comparada com o seu normal?", [[2, "A mil por hora"], [1, "Mais que o normal"], [0, "Como sempre"], [-1, "Menos que o normal"], [-2, "Sem forças"]]], ["pensamentos", "Pensamentos", "E os pensamentos?", [[2, "Correndo, um atrás do outro"], [1, "Mais rápidos"], [0, "Como sempre"], [-1, "Mais lentos"], [-2, "Travados"]]], ["animo", "Ânimo", "E o ânimo?", [[2, "Muito pra cima, sem freio"], [1, "Pra cima"], [0, "Como sempre"], [-1, "Pra baixo"], [-2, "Muito pra baixo"]]], ["vontade", "Vontade", "E a vontade de fazer as coisas?", [[2, "Querendo fazer tudo de uma vez"], [1, "Mais que o normal"], [0, "Como sempre"], [-1, "Menos que o normal"], [-2, "Tudo custa"]]]];
  var PAL = [["sem-freio", "Sem freio", "Ânimo e sentimentos", "mc"], ["euforia", "Euforia", "Ânimo e sentimentos", "mc"], ["sensacao-de-poder-tudo", "Sensação de poder tudo", "Ânimo e sentimentos", "mc"], ["bom-humor", "De bom humor", "Ânimo e sentimentos", "c"], ["alegria", "Alegria", "Ânimo e sentimentos", "c"], ["animacao", "Animação", "Ânimo e sentimentos", "c"], ["otimismo", "Otimismo", "Ânimo e sentimentos", "c"], ["leveza", "Leveza", "Ânimo e sentimentos", "c"], ["entusiasmo", "Entusiasmo", "Ânimo e sentimentos", "c"], ["esperanca", "Esperança", "Ânimo e sentimentos", "c"], ["gratidao", "Gratidão", "Ânimo e sentimentos", "c"], ["confianca", "Confiança", "Ânimo e sentimentos", "c"], ["em-paz", "Em paz", "Ânimo e sentimentos", "m"], ["calma", "Calma", "Ânimo e sentimentos", "m"], ["tranquilidade", "Tranquilidade", "Ânimo e sentimentos", "m"], ["equilibrio", "Equilíbrio", "Ânimo e sentimentos", "m"], ["triste", "Triste", "Ânimo e sentimentos", "b"], ["desanimo", "Desânimo", "Ânimo e sentimentos", "b"], ["melancolia", "Melancolia", "Ânimo e sentimentos", "b"], ["choro-facil", "Choro fácil", "Ânimo e sentimentos", "b"], ["desmotivacao", "Desmotivação", "Ânimo e sentimentos", "b"], ["vazio", "Vazio por dentro", "Ânimo e sentimentos", "mb"], ["tristeza-profunda", "Tristeza profunda", "Ânimo e sentimentos", "mb"], ["nada-tem-graca", "Nada tem graça", "Ânimo e sentimentos", "mb"], ["choro-sem-parar", "Choro sem parar", "Ânimo e sentimentos", "mb"], ["mil", "A mil por hora", "Energia", "mc"], ["energia-de-sobra", "Energia de sobra", "Energia", "mc"], ["sem-conseguir-parar", "Sem conseguir parar", "Energia", "mc"], ["energia", "Com energia", "Energia", "c"], ["disposicao", "Disposição", "Energia", "c"], ["com-pique", "Com pique", "Energia", "c"], ["ritmo", "No meu ritmo", "Energia", "m"], ["energia-de-sempre", "Energia de sempre", "Energia", "m"], ["cansaco", "Cansaço", "Energia", "b"], ["lentidao", "Lentidão", "Energia", "b"], ["pouca-energia", "Pouca energia", "Energia", "b"], ["sem-forcas", "Sem forças", "Energia", "mb"], ["exaustao", "Exaustão", "Energia", "mb"], ["dificil-sair-da-cama", "Difícil sair da cama", "Energia", "mb"], ["correndo", "Pensamentos correndo", "Cabeça", "mc"], ["uma-ideia-atras-da-outra", "Uma ideia atrás da outra", "Cabeça", "mc"], ["dificil-focar-de-tanta-i", "Difícil focar de tanta ideia", "Cabeça", "mc"], ["ideias", "Muitas ideias", "Cabeça", "c"], ["criatividade", "Criatividade", "Cabeça", "c"], ["cabeca-rapida", "Cabeça rápida", "Cabeça", "c"], ["tranquila", "Cabeça tranquila", "Cabeça", "m"], ["foco-de-sempre", "Foco de sempre", "Cabeça", "m"], ["lenta", "Cabeça lenta", "Cabeça", "b"], ["dificil-concentrar", "Difícil concentrar", "Cabeça", "b"], ["dificil-decidir", "Difícil decidir", "Cabeça", "b"], ["esquecimento", "Esquecimento", "Cabeça", "b"], ["travada", "Cabeça travada", "Cabeça", "mb"], ["branco-total", "Branco total", "Cabeça", "mb"], ["pensar-custa", "Pensar custa", "Cabeça", "mb"], ["tudo", "Querendo fazer tudo de uma vez", "Vontade", "mc"], ["comecando-muitas-coisas-", "Começando muitas coisas ao mesmo tempo", "Vontade", "mc"], ["vontade", "Com vontade de fazer coisas", "Vontade", "c"], ["motivacao", "Motivação", "Vontade", "c"], ["produtividade", "Produtividade", "Vontade", "c"], ["comum", "Um dia comum", "Vontade", "m"], ["fiz-o-de-sempre", "Fiz o de sempre", "Vontade", "m"], ["sem-vontade", "Sem vontade de nada", "Vontade", "b"], ["adiando-tudo", "Adiando tudo", "Vontade", "b"], ["pouco-interesse", "Pouco interesse", "Vontade", "b"], ["custa", "Tudo custa", "Vontade", "mb"], ["nem-o-basico-deu", "Nem o básico deu", "Vontade", "mb"], ["sem-prazer-em-nada", "Sem prazer em nada", "Vontade", "mb"], ["falando-sem-parar", "Falando sem parar", "Com as pessoas", "mc"], ["querendo-estar-com-todo-", "Querendo estar com todo mundo", "Com as pessoas", "mc"], ["vontade-de-conversar", "Vontade de conversar", "Com as pessoas", "c"], ["gostando-da-companhia", "Gostando da companhia", "Com as pessoas", "c"], ["convivencia-de-sempre", "Convivência de sempre", "Com as pessoas", "m"], ["querendo-ficar-so", "Querendo ficar só", "Com as pessoas", "b"], ["pouca-vontade-de-convers", "Pouca vontade de conversar", "Com as pessoas", "b"], ["solidao", "Solidão", "Com as pessoas", "b"], ["sem-falar-com-ninguem", "Sem falar com ninguém", "Com as pessoas", "mb"], ["isolamento", "Isolamento", "Com as pessoas", "mb"], ["corpo-leve", "Corpo leve", "Corpo", "c"], ["corpo-como-sempre", "Corpo como sempre", "Corpo", "m"], ["corpo-pesado", "Corpo pesado", "Corpo", "b"], ["moleza", "Moleza", "Corpo", "b"], ["inquietacao", "Inquietação", "Corpo", ""], ["tensao-no-corpo", "Tensão no corpo", "Corpo", ""], ["aperto-no-peito", "Aperto no peito", "Corpo", ""], ["coracao-acelerado", "Coração acelerado", "Corpo", ""], ["sem-fome", "Sem fome", "Corpo", ""], ["fome-fora-do-normal", "Fome fora do normal", "Corpo", ""], ["ansiedade", "Ansiedade", "Também senti", ""], ["preocupacao", "Preocupação", "Também senti", ""], ["medo", "Medo", "Também senti", ""], ["irritacao", "Irritação", "Também senti", ""], ["raiva", "Raiva", "Também senti", ""], ["impaciencia", "Impaciência", "Também senti", ""], ["culpa", "Culpa", "Também senti", ""], ["vergonha", "Vergonha", "Também senti", ""], ["sensibilidade-a-flor-da-", "Sensibilidade à flor da pele", "Também senti", ""], ["tedio", "Tédio", "Também senti", ""]];
  var GRUPOS = []; PAL.forEach(function (w) { if (GRUPOS.indexOf(w[2]) < 0) GRUPOS.push(w[2]); });
  var NIVEL = { acelerado: ['Acelerado ou fora do controle', 'e1'], animado: ['Animado', 'e3'], normal: ['Normal para mim', 'e4'],
    baixo: ['Pra baixo', 'e5'], 'muito-baixo': ['Muito para baixo, tudo custa', 'e7'] };
  function sugerir(r) {
    var ids = PER.map(function (q) { return q[0]; });
    var resp = ids.filter(function (id) { return r[id] === 'ns' || [-2, -1, 0, 1, 2].indexOf(r[id]) >= 0; });
    if (!resp.length) return null;
    var num = resp.filter(function (id) { return r[id] !== 'ns'; });
    if (!num.length) return { tipo: 'sem_lado' };
    var cima = 0, baixo = 0;
    num.forEach(function (id) { if (r[id] > 0) cima += r[id]; else baixo -= r[id]; });
    if (cima && baixo && Math.min(cima, baixo) * 2 >= Math.max(cima, baixo)) return { tipo: 'dois_lados' };
    if (!cima && !baixo) return { tipo: 'nivel', nivel: 'normal' };
    var sobe = cima > baixo, liq = Math.abs(cima - baixo), lado = sobe ? 1 : -1;
    var muitos = num.filter(function (id) { return r[id] === 2 * lado; }).length;
    if (muitos >= 2 || liq >= 5) return { tipo: 'nivel', nivel: sobe ? 'acelerado' : 'muito-baixo' };
    if (liq >= 2 || r.animo === lado || r.animo === 2 * lado) return { tipo: 'nivel', nivel: sobe ? 'animado' : 'baixo' };
    return { tipo: 'nivel', nivel: 'normal' };
  }
  function sugerirPal(ids) {
    var n = { mc: 0, c: 0, m: 0, b: 0, mb: 0 }, tem = 0;
    PAL.forEach(function (w) { if (ids.indexOf(w[0]) >= 0) { tem++; if (w[3]) n[w[3]]++; } });
    if (!tem) return null;
    var cima = n.mc + n.c, baixo = n.mb + n.b;
    if (cima && baixo) return { tipo: 'dois_lados' };
    if (!cima && !baixo) return n.m ? { tipo: 'nivel', nivel: 'normal' } : { tipo: 'sem_lado' };
    var lado = cima ? cima : baixo;
    if (n.m >= lado) return { tipo: 'nivel', nivel: 'normal' };
    if (cima) return { tipo: 'nivel', nivel: n.mc > n.c ? 'acelerado' : 'animado' };
    return { tipo: 'nivel', nivel: n.mb > n.b ? 'muito-baixo' : 'baixo' };
  }
  function norm(t) { return (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
  function novo() { return { aberta: false, tela: 'q', i: 0, resp: {}, via: 'q', pal: [], busca: '', abertos: {}, de: 'q' }; }

  // Os campos da folha e do passo do humor, para o modelo da página. c = o componente (state.mh, state.humor).
  function vals(c, ctx) {
    var s = c.state, mh = s.mh || (s.mh = novo());
    var set = function (o) { c.setState({ mh: Object.assign({}, mh, o) }); };
    var dia = ctx.dia, data = ctx.data;
    var res = mh.via === 'q' ? sugerir(mh.resp) : sugerirPal(mh.pal);
    var v = {
      mhAbrir: function () { set({ aberta: true }); },
      mhAberta: !!mh.aberta,
      mhFechar: function () { set({ aberta: false }); },
      mhUsado: !!s.mhUsado, mhUsadoTxt: s.mhUsado === 'l' ? 'Sugestão pelas palavras que você marcou. Toque em outra opção para trocar.' : 'Sugestão pelas suas respostas. Toque em outra opção para trocar.',
      mhCaso: !!s.mhCaso, mhCasoTxt: s.mhCaso === 'dois' ? 'Seu dia teve os dois lados. Escolha a opção que pesou mais na maior parte do dia.' : 'Não deu para sugerir. Escolha a opção mais perto.',
      mhQ: mh.tela === 'q', mhRes: mh.tela === 'r', mhPal: mh.tela === 'l'
    };
    // Topo da folha
    if (mh.tela === 'q') { v.mhTitulo = 'Pergunta ' + (mh.i + 1) + ' de 4'; v.mhBack = mh.i > 0; v.mhBackLbl = 'Pergunta anterior'; v.mhVoltar = function () { set({ i: mh.i - 1 }); }; }
    if (mh.tela === 'r') { v.mhTitulo = 'Sugestão'; v.mhBack = true; v.mhBackLbl = mh.via === 'q' ? 'Pergunta anterior' : 'Voltar';
      v.mhVoltar = function () { set(mh.via === 'q' ? { tela: 'q', i: 3 } : { tela: 'l' }); }; }
    if (mh.tela === 'l') { v.mhTitulo = 'Marcar palavras'; v.mhBack = true; v.mhBackLbl = 'Voltar'; v.mhVoltar = function () { set({ tela: mh.de }); }; }
    // Perguntas
    var q = PER[mh.i];
    v.mhCtx = 'Compare com o seu normal, pensando na maior parte do dia ' + dia + ' (' + data + ').';
    v.qp = [0, 1, 2, 3].map(function (k) { return k <= mh.i ? 'on' : ''; });
    v.qTit = q[1]; v.qTxt = q[2];
    var avanca = function (resp) { set({ resp: resp });
      setTimeout(function () { var m2 = c.state.mh; c.setState({ mh: Object.assign({}, m2, mh.i < 3 ? { i: mh.i + 1 } : { tela: 'r', via: 'q' }) }); }, 260); };
    v.qResp = q[3].map(function (r) { var on = mh.resp[q[0]] === r[0];
      return { label: r[1], cls: on ? 'on' : '', on: on ? 'true' : 'false', aria: q[1] + ': ' + r[1],
        pick: function () { var o = Object.assign({}, mh.resp); o[q[0]] = r[0]; avanca(o); } }; });
    var nsOn = mh.resp[q[0]] === 'ns';
    v.nsCls = nsOn ? 'on' : ''; v.nsOn = nsOn ? 'true' : 'false';
    v.qNs = function () { var o = Object.assign({}, mh.resp); o[q[0]] = 'ns'; avanca(o); };
    // Sugestão
    var nivel = res && res.tipo === 'nivel' ? NIVEL[res.nivel] : null;
    v.resNivel = !!nivel; v.resDois = !!(res && res.tipo === 'dois_lados'); v.resSem = !nivel && !v.resDois;
    v.resLead = (mh.via === 'q' ? 'Pelas suas respostas, o dia ' : 'Pelas palavras que você marcou, o dia ') + dia + ' parece:';
    v.resNome = nivel ? nivel[0] : ''; v.resCor = nivel ? nivel[1] : '';
    v.semTxt = mh.via === 'q' ? 'Com “Não sei” em tudo, não dá para sugerir. Escolha a opção mais perto ou marque palavras.'
      : 'As palavras marcadas não dizem se o dia foi pra cima ou pra baixo. Escolha a opção mais perto.';
    v.usar = function () { c.setState({ humor: nivel[0], mhUsado: mh.via, mhCaso: null, mh: Object.assign({}, mh, { aberta: false }) }); };
    v.outro = function () { set({ aberta: false }); };
    v.escolher5 = function () { c.setState({ mhCaso: v.resDois ? 'dois' : 'sem', mhUsado: null, mh: Object.assign({}, mh, { aberta: false }) }); };
    v.irPal = function () { set({ tela: 'l', de: 'r' }); };
    v.deNovo = function () { set({ tela: 'q', i: 0, resp: {}, via: 'q' }); };
    // Palavras
    var b = norm(mh.busca);
    var grupos = GRUPOS.map(function (g) {
      var ws = PAL.filter(function (w) { return w[2] === g && (!b || norm(w[1]).indexOf(b) >= 0); });
      var marc = PAL.filter(function (w) { return w[2] === g && mh.pal.indexOf(w[0]) >= 0; }).length;
      var aberto = b ? ws.length > 0 : !!mh.abertos[g];
      return { nome: g, mostra: !b || ws.length > 0, cnt: marc ? (marc === 1 ? '1 marcada' : marc + ' marcadas') : '', aberto: aberto,
        exp: aberto ? 'true' : 'false', chev: aberto ? 'mh-chev up' : 'mh-chev',
        toggle: function () { var a = Object.assign({}, mh.abertos); a[g] = !a[g]; set({ abertos: a }); },
        words: ws.map(function (w) { var on = mh.pal.indexOf(w[0]) >= 0;
          return { label: w[1], cls: on ? 'on' : '', on: on ? 'true' : 'false',
            pick: function () { set({ pal: on ? mh.pal.filter(function (x) { return x !== w[0]; }) : mh.pal.concat([w[0]]) }); } }; }) };
    }).filter(function (g) { return g.mostra; });
    v.grupos = grupos; v.semRes = !!b && !grupos.length; v.busca = mh.busca;
    v.nPal = mh.pal.length; v.temPal = mh.pal.length > 0; v.semPal = !mh.pal.length;
    v.verSug = function () { set({ tela: 'r', via: 'l' }); };
    return v;
  }
  // Busca: o motor do protótipo só ouve toques; aqui a digitação atualiza a lista e o foco volta ao campo.
  document.addEventListener('input', function (ev) {
    if (!ev.target || ev.target.id !== 'mh-busca' || !window.__mhComp) return;
    var c = window.__mhComp, t = ev.target.value, pos = ev.target.selectionStart;
    c.setState({ mh: Object.assign({}, c.state.mh, { busca: t }) });
    var el = document.getElementById('mh-busca'); if (el) { el.value = t; el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} }
  });
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && window.__mhComp && window.__mhComp.state.mh && window.__mhComp.state.mh.aberta) {
    var c = window.__mhComp; c.setState({ mh: Object.assign({}, c.state.mh, { aberta: false }) }); } });
  window.MH = { vals: vals, novo: novo, sugerir: sugerir, sugerirPal: sugerirPal, NIVEL: NIVEL };
})();
