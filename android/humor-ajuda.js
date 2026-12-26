/* Ajuda do humor (RN-15a, 26/12): dentro do próprio passo do humor, "Escolher" ou "Descrever com palavras". As 97
   palavras em 7 categorias (as do teste do web app), filtradas por categoria ou pela busca; a sugestão aparece na hora,
   e o nível só entra com o toque em "Usar". Só protótipo: nada é salvo. */
(function () {
  var PAL = [["sem-freio", "Sem freio", "Ânimo e sentimentos", "mc"], ["euforia", "Euforia", "Ânimo e sentimentos", "mc"], ["sensacao-de-poder-tudo", "Sensação de poder tudo", "Ânimo e sentimentos", "mc"], ["bom-humor", "De bom humor", "Ânimo e sentimentos", "c"], ["alegria", "Alegria", "Ânimo e sentimentos", "c"], ["animacao", "Animação", "Ânimo e sentimentos", "c"], ["otimismo", "Otimismo", "Ânimo e sentimentos", "c"], ["leveza", "Leveza", "Ânimo e sentimentos", "c"], ["entusiasmo", "Entusiasmo", "Ânimo e sentimentos", "c"], ["esperanca", "Esperança", "Ânimo e sentimentos", "c"], ["gratidao", "Gratidão", "Ânimo e sentimentos", "c"], ["confianca", "Confiança", "Ânimo e sentimentos", "c"], ["em-paz", "Em paz", "Ânimo e sentimentos", "m"], ["calma", "Calma", "Ânimo e sentimentos", "m"], ["tranquilidade", "Tranquilidade", "Ânimo e sentimentos", "m"], ["equilibrio", "Equilíbrio", "Ânimo e sentimentos", "m"], ["triste", "Triste", "Ânimo e sentimentos", "b"], ["desanimo", "Desânimo", "Ânimo e sentimentos", "b"], ["melancolia", "Melancolia", "Ânimo e sentimentos", "b"], ["choro-facil", "Choro fácil", "Ânimo e sentimentos", "b"], ["desmotivacao", "Desmotivação", "Ânimo e sentimentos", "b"], ["vazio", "Vazio por dentro", "Ânimo e sentimentos", "mb"], ["tristeza-profunda", "Tristeza profunda", "Ânimo e sentimentos", "mb"], ["nada-tem-graca", "Nada tem graça", "Ânimo e sentimentos", "mb"], ["choro-sem-parar", "Choro sem parar", "Ânimo e sentimentos", "mb"], ["mil", "A mil por hora", "Energia", "mc"], ["energia-de-sobra", "Energia de sobra", "Energia", "mc"], ["sem-conseguir-parar", "Sem conseguir parar", "Energia", "mc"], ["energia", "Com energia", "Energia", "c"], ["disposicao", "Disposição", "Energia", "c"], ["com-pique", "Com pique", "Energia", "c"], ["ritmo", "No meu ritmo", "Energia", "m"], ["energia-de-sempre", "Energia de sempre", "Energia", "m"], ["cansaco", "Cansaço", "Energia", "b"], ["lentidao", "Lentidão", "Energia", "b"], ["pouca-energia", "Pouca energia", "Energia", "b"], ["sem-forcas", "Sem forças", "Energia", "mb"], ["exaustao", "Exaustão", "Energia", "mb"], ["dificil-sair-da-cama", "Difícil sair da cama", "Energia", "mb"], ["correndo", "Pensamentos correndo", "Cabeça", "mc"], ["uma-ideia-atras-da-outra", "Uma ideia atrás da outra", "Cabeça", "mc"], ["dificil-focar-de-tanta-i", "Difícil focar de tanta ideia", "Cabeça", "mc"], ["ideias", "Muitas ideias", "Cabeça", "c"], ["criatividade", "Criatividade", "Cabeça", "c"], ["cabeca-rapida", "Cabeça rápida", "Cabeça", "c"], ["tranquila", "Cabeça tranquila", "Cabeça", "m"], ["foco-de-sempre", "Foco de sempre", "Cabeça", "m"], ["lenta", "Cabeça lenta", "Cabeça", "b"], ["dificil-concentrar", "Difícil concentrar", "Cabeça", "b"], ["dificil-decidir", "Difícil decidir", "Cabeça", "b"], ["esquecimento", "Esquecimento", "Cabeça", "b"], ["travada", "Cabeça travada", "Cabeça", "mb"], ["branco-total", "Branco total", "Cabeça", "mb"], ["pensar-custa", "Pensar custa", "Cabeça", "mb"], ["tudo", "Querendo fazer tudo de uma vez", "Vontade", "mc"], ["comecando-muitas-coisas-", "Começando muitas coisas ao mesmo tempo", "Vontade", "mc"], ["vontade", "Com vontade de fazer coisas", "Vontade", "c"], ["motivacao", "Motivação", "Vontade", "c"], ["produtividade", "Produtividade", "Vontade", "c"], ["comum", "Um dia comum", "Vontade", "m"], ["fiz-o-de-sempre", "Fiz o de sempre", "Vontade", "m"], ["sem-vontade", "Sem vontade de nada", "Vontade", "b"], ["adiando-tudo", "Adiando tudo", "Vontade", "b"], ["pouco-interesse", "Pouco interesse", "Vontade", "b"], ["custa", "Tudo custa", "Vontade", "mb"], ["nem-o-basico-deu", "Nem o básico deu", "Vontade", "mb"], ["sem-prazer-em-nada", "Sem prazer em nada", "Vontade", "mb"], ["falando-sem-parar", "Falando sem parar", "Com as pessoas", "mc"], ["querendo-estar-com-todo-", "Querendo estar com todo mundo", "Com as pessoas", "mc"], ["vontade-de-conversar", "Vontade de conversar", "Com as pessoas", "c"], ["gostando-da-companhia", "Gostando da companhia", "Com as pessoas", "c"], ["convivencia-de-sempre", "Convivência de sempre", "Com as pessoas", "m"], ["querendo-ficar-so", "Querendo ficar só", "Com as pessoas", "b"], ["pouca-vontade-de-convers", "Pouca vontade de conversar", "Com as pessoas", "b"], ["solidao", "Solidão", "Com as pessoas", "b"], ["sem-falar-com-ninguem", "Sem falar com ninguém", "Com as pessoas", "mb"], ["isolamento", "Isolamento", "Com as pessoas", "mb"], ["corpo-leve", "Corpo leve", "Corpo", "c"], ["corpo-como-sempre", "Corpo como sempre", "Corpo", "m"], ["corpo-pesado", "Corpo pesado", "Corpo", "b"], ["moleza", "Moleza", "Corpo", "b"], ["inquietacao", "Inquietação", "Corpo", ""], ["tensao-no-corpo", "Tensão no corpo", "Corpo", ""], ["aperto-no-peito", "Aperto no peito", "Corpo", ""], ["coracao-acelerado", "Coração acelerado", "Corpo", ""], ["sem-fome", "Sem fome", "Corpo", ""], ["fome-fora-do-normal", "Fome fora do normal", "Corpo", ""], ["ansiedade", "Ansiedade", "Também senti", ""], ["preocupacao", "Preocupação", "Também senti", ""], ["medo", "Medo", "Também senti", ""], ["irritacao", "Irritação", "Também senti", ""], ["raiva", "Raiva", "Também senti", ""], ["impaciencia", "Impaciência", "Também senti", ""], ["culpa", "Culpa", "Também senti", ""], ["vergonha", "Vergonha", "Também senti", ""], ["sensibilidade-a-flor-da-", "Sensibilidade à flor da pele", "Também senti", ""], ["tedio", "Tédio", "Também senti", ""]];
  var CATS = []; PAL.forEach(function (w) { if (CATS.indexOf(w[2]) < 0) CATS.push(w[2]); });
  var CURTO = { 'Ânimo e sentimentos': 'Ânimo', 'Energia': 'Energia', 'Cabeça': 'Cabeça', 'Vontade': 'Vontade',
    'Com as pessoas': 'Pessoas', 'Corpo': 'Corpo', 'Também senti': 'Também senti' };
  var NIVEL = { acelerado: ['Acelerado ou fora do controle', 'e1'], animado: ['Animado', 'e3'], normal: ['Normal para mim', 'e4'],
    baixo: ['Pra baixo', 'e5'], 'muito-baixo': ['Muito para baixo, tudo custa', 'e7'] };
  function sugerir(ids) {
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
  // Ao abrir "Descrever com palavras", a tela rola até a pergunta: a busca e as palavras ficam à vista.
  function rolar() { setTimeout(function () { var e = document.querySelector('.body h2.q'), b = document.querySelector('.body'); if (e && b) b.scrollTop += e.getBoundingClientRect().top - b.getBoundingClientRect().top - 8; }, 0); }
  window.addEventListener('load', function () { if (window.__mhComp && window.__mhComp.state.mh && window.__mhComp.state.mh.modo === 'descrever') rolar(); });
  function novo() { return { modo: 'escolher', cat: CATS[0], pal: [], busca: '' }; }

  function vals(c, ctx) {
    var s = c.state, mh = s.mh || (s.mh = novo());
    var set = function (o) { c.setState({ mh: Object.assign({}, mh, o) }); };
    var desc = mh.modo === 'descrever';
    var r = sugerir(mh.pal), nivel = r && r.tipo === 'nivel' ? NIVEL[r.nivel] : null;
    var b = norm(mh.busca);
    var n = mh.pal.length, nTxt = n === 1 ? '1 palavra' : n + ' palavras';
    var v = {
      mhEscolher: !desc, mhDescrever: desc,
      mhModos: [['escolher', 'Escolher'], ['descrever', 'Descrever com palavras']].map(function (m) { var on = mh.modo === m[0];
        return { label: m[1], cls: on ? 'on' : '', on: on ? 'true' : 'false', pick: function () { set({ modo: m[0] }); if (m[0] === 'descrever') rolar(); } }; }),
      mhUsado: !desc && !!s.mhUsado,
      mhCaso: !desc && !!s.mhCaso,
      mhCasoTxt: s.mhCaso === 'dois' ? 'Suas palavras foram pra cima e pra baixo. Escolha a opção que pesou mais na maior parte do dia. Se o humor mudou muito no dia, dá para marcar isso no passo “Aconteceu algo hoje?”.'
        : 'Suas palavras não dizem se o dia foi pra cima ou pra baixo. Escolha a opção mais perto.',
      mhApoioDesc: 'Marque o que combina com a maior parte do dia ' + ctx.dia + '. O app sugere, você decide.',
      mhBusca: mh.busca, mhBuscando: !!b,
      mhCats: CATS.map(function (g) { var on = !b && mh.cat === g;
        var k = PAL.filter(function (w) { return w[2] === g && mh.pal.indexOf(w[0]) >= 0; }).length;
        return { label: CURTO[g] + (k ? ' · ' + k : ''), cls: on ? 'on' : '', on: on ? 'true' : 'false', aria: g + (k ? ', ' + k + ' marcadas' : ''),
          pick: function () { set({ cat: g, busca: '' }); } }; })
    };
    var pick = function (w) { var on = mh.pal.indexOf(w[0]) >= 0;
      return { label: w[1], cls: on ? 'on' : '', on: on ? 'true' : 'false',
        pick: function () { set({ pal: on ? mh.pal.filter(function (x) { return x !== w[0]; }) : mh.pal.concat([w[0]]) }); } }; };
    if (b) {
      v.mhGrupos = CATS.map(function (g) { var ws = PAL.filter(function (w) { return w[2] === g && norm(w[1]).indexOf(b) >= 0; });
        return { nome: g, mostra: ws.length > 0, words: ws.map(pick) }; }).filter(function (g) { return g.mostra; });
      v.mhSemRes = !v.mhGrupos.length;
    } else {
      v.mhGrupos = [{ nome: '', words: PAL.filter(function (w) { return w[2] === mh.cat; }).map(pick) }];
      v.mhSemRes = false;
    }
    v.mhGrupoNome = !!b;
    // Faixa de baixo (fixa): a sugestão ao vivo e uma só ação principal.
    v.mhNada = desc && !n; v.mhTemNivel = desc && !!nivel; v.mhSemNivel = desc && n > 0 && !nivel;
    v.mhNivelNome = nivel ? nivel[0] : ''; v.mhNivelCor = nivel ? nivel[1] : '';
    v.mhLead = 'Pelas ' + nTxt + ', parece:'; v.mhUsarAria = nivel ? 'Usar ' + nivel[0] + ' como o humor do dia' : '';
    v.mhMarcadas = n > 0; v.mhMarcadasTxt = n === 1 ? '1 palavra marcada' : n + ' palavras marcadas';
    v.mhSemTit = r && r.tipo === 'dois_lados' ? 'Pra cima e pra baixo' : 'Sem lado definido';
    v.mhLimpar = function () { set({ pal: [] }); };
    v.mhUsar = function () { c.setState({ humor: nivel[0], mhUsado: true, mhCaso: null, mh: Object.assign({}, mh, { modo: 'escolher' }) }); };
    v.mhIrEscolher = function () { c.setState({ mhCaso: r && r.tipo === 'dois_lados' ? 'dois' : 'sem', mhUsado: null, mh: Object.assign({}, mh, { modo: 'escolher' }) }); };
    v.mhVoltar = function () { set({ modo: 'escolher' }); };
    return v;
  }
  // Busca: o motor do protótipo só ouve toques; aqui a digitação atualiza a lista e o foco volta ao campo.
  document.addEventListener('input', function (ev) {
    if (!ev.target || ev.target.id !== 'mh-busca' || !window.__mhComp) return;
    var c = window.__mhComp, t = ev.target.value, pos = ev.target.selectionStart;
    c.setState({ mh: Object.assign({}, c.state.mh, { busca: t }) });
    var el = document.getElementById('mh-busca'); if (el) { el.value = t; el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} }
  });
  window.MH = { vals: vals, novo: novo, sugerir: sugerir, NIVEL: NIVEL, CATS: CATS };
})();
