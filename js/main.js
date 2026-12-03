(function () {
  var d = document, WA = '5519995298874';

  /* nav sólida ao rolar */
  var nav = d.getElementById('topo');
  function navSolida() { nav.classList.toggle('solida', scrollY > 30); }
  addEventListener('scroll', navSolida, { passive: true }); navSolida();

  /* entrada ao rolar */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  d.querySelectorAll('.rev').forEach(function (el) { io.observe(el); });

  /* marcos do desenvolvimento (textos das artes da Iza) */
  var MARCOS = [
    ['Olha para o seu rosto e sorri quando você fala ou sorri para ele', 'Mantém a cabeça erguida quando está de bruços', 'Olha para um brinquedo por vários segundos', 'Faz outros sons além de chorar'],
    ['Quando está com fome, abre a boca quando vê o peito ou a mamadeira', 'Faz sons como “uuh” e “aah” e responde quando você fala com ele', 'Segura um brinquedo quando você o coloca na mão', 'Sorri sozinho para chamar a sua atenção'],
    ['Fecha os lábios para mostrar que não quer mais comida', 'Se reveza fazendo sons com você e conhece pessoas familiares', 'Se estica para pegar um brinquedo que quer', 'Empurra com os braços retos quando está de bruços'],
    ['Olha quando você chama o nome dele e ri no esconde-esconde', 'Senta sem apoio e passa as coisas de uma mão para a outra', 'Faz sons diferentes como “mamamama” e “bababa”', 'Procura objetos quando estão fora de vista'],
    ['Faz brincadeiras com você, como bater palminhas', 'Anda segurando nos móveis e pega coisas com o polegar e o indicador', 'Chama os pais de “mamã”, “papá” ou outro nome especial', 'Coloca algo dentro de um recipiente, como um bloco num copo'],
    ['Mostra um objeto de que gosta e abraça um boneco de pelúcia', 'Tenta usar as coisas do jeito certo, como um telefone, um copo ou um livro', 'Aponta para pedir algo e olha para um objeto familiar quando você o nomeia', 'Dá alguns passos sozinho']
  ];
  var caixa = d.getElementById('mCartoes'), abas = d.querySelectorAll('.m-idades button');
  function mostra(i, anima) {
    caixa.innerHTML = MARCOS[i].map(function (t) { return '<div class="mc' + (anima ? ' entra' : '') + '">' + t + '</div>'; }).join('');
    abas.forEach(function (b) { b.setAttribute('aria-selected', b.dataset.i == i ? 'true' : 'false'); });
  }
  abas.forEach(function (b) { b.addEventListener('click', function () { mostra(+b.dataset.i, true); }); });
  mostra(0, false);

  /* portas de entrada preenchem o tema do formulário */
  var form = d.getElementById('form'), erro = d.getElementById('erro');
  d.querySelectorAll('[data-tema]').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = form.querySelector('input[name="tema"][value="' + a.dataset.tema + '"]');
      if (r) r.checked = true;
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = new FormData(form), nome = (f.get('nome') || '').trim();
    if (!nome) { erro.hidden = false; form.nome.focus(); return; }
    erro.hidden = true;
    var cri = (f.get('crianca') || '').trim(), ideia = (f.get('ideia') || '').trim();
    var l = ['Olá, Izabela! Sou *' + nome + '* e gostaria de agendar uma conversa.', ''];
    if (cri) l.push('*Criança:* ' + cri);
    l.push('*Idade:* ' + f.get('idade'));
    l.push('*Motivo:* ' + f.get('tema'));
    l.push('*Diagnóstico:* ' + f.get('diag'));
    l.push('*Melhor período:* ' + f.get('quando'));
    if (ideia) l.push('*O que temos percebido:* ' + ideia);
    l.push('', '(pedido enviado pelo site)');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(l.join('\n')), '_blank', 'noopener');
  });
  form.nome.addEventListener('input', function () { erro.hidden = true; });
})();
