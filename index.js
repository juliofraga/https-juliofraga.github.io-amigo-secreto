(function () {
  const $ = (id) => document.getElementById(id);
  const etapas = ['etapa-semlink', 'etapa-inicial', 'etapa-resultado', 'etapa-invalido'];
  function mostra(e) { etapas.forEach((x) => $(x).classList.toggle('d-none', x !== e)); }

  let dados = null;
  const codigo = location.hash.slice(1);
  if (!codigo) {
    mostra('etapa-semlink');
  } else {
    try {
      dados = Dados.decodificar(codigo);
      if (!dados.de || !dados.para) throw new Error('inválido');
      $('ola').textContent = 'Olá, ' + dados.de + '!';
      mostra('etapa-inicial');
      const lista = $('lista-participantes');
      (dados.todos || []).forEach((nome) => {
        const s = document.createElement('span');
        s.className = 'chip';
        s.textContent = nome;
        lista.appendChild(s);
      });
      $('contagem').textContent = (dados.todos || []).length + ' participantes';
    } catch (e) {
      mostra('etapa-invalido');
    }
  }
  if (!dados) $('sec-participantes').classList.add('d-none');

  $('btn-sortear').addEventListener('click', () => {
    $('nome-sorteado').textContent = dados.para;
    mostra('etapa-resultado');
  });
  $('btn-fechar').addEventListener('click', () => {
    $('nome-sorteado').textContent = '';
    mostra('etapa-inicial');
  });
})();