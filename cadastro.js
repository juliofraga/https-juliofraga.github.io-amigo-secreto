(function () {
  const $ = (id) => document.getElementById(id);
  function aviso(msg, tipo) {
    $('alerta').textContent = msg;
    $('alerta').className = 'alert mt-3 mb-0 alert-' + tipo;
  }

  function linkDe(nome) {
    const todos = Dados.participantes();
    const par = Dados.sorteio().find((s) => s.de === nome);
    const base = new URL('index.html', location.href).href.split('#')[0];
    return base + '#' + Dados.codificar({ de: nome, para: par.para, todos });
  }

  async function copiar(texto) {
    try { await navigator.clipboard.writeText(texto); aviso('Link copiado!', 'success'); }
    catch (e) { window.prompt('Copie o link:', texto); }
  }

  function desenha() {
    const p = Dados.participantes();
    const sorteado = Dados.sorteio().length > 0;
    $('total').textContent = p.length + ' participante(s)' + (sorteado ? ' · sorteio gerado' : '');
    $('btn-adicionar').disabled = sorteado;
    $('nome').disabled = sorteado;
    $('btn-gerar').classList.toggle('d-none', sorteado);
    $('btn-gerar').disabled = p.length < 2;
    $('reiniciar').classList.toggle('d-none', !sorteado);
    $('baixar-s').classList.toggle('d-none', !sorteado);

    const ul = $('lista');
    ul.innerHTML = '';
    p.forEach((nome) => {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex align-items-center gap-2 flex-wrap';
      const span = document.createElement('span');
      span.className = 'me-auto fw-semibold';
      span.textContent = nome;
      li.appendChild(span);
      if (sorteado) {
        const c = document.createElement('button');
        c.className = 'btn btn-sm btn-outline-secondary';
        c.textContent = '📋 Copiar link';
        c.onclick = () => copiar(linkDe(nome));
        const w = document.createElement('a');
        w.className = 'btn btn-sm btn-success';
        w.textContent = 'WhatsApp';
        w.target = '_blank';
        w.rel = 'noopener';
        w.href = 'https://wa.me/?text=' + encodeURIComponent('🎄 Amigo Secreto! ' + nome + ', abra seu link (não mostre a ninguém): ' + linkDe(nome));
        li.append(c, w);
      } else {
        const x = document.createElement('button');
        x.className = 'btn btn-sm btn-outline-danger';
        x.textContent = '✕';
        x.setAttribute('aria-label', 'Remover ' + nome);
        x.onclick = () => { Dados.removerParticipante(nome); desenha(); };
        li.appendChild(x);
      }
      ul.appendChild(li);
    });
  }

  $('form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const nome = $('nome').value.trim().replace(/\s+/g, ' ');
    if (!nome) { aviso('Informe o nome do participante.', 'warning'); return $('nome').focus(); }
    if (Dados.adicionar(nome)) { aviso('✅ ' + nome + ' foi adicionado(a)!', 'success'); $('nome').value = ''; }
    else aviso('"' + nome + '" já está cadastrado(a).', 'warning');
    desenha();
    $('nome').focus();
  });
  $('btn-gerar').addEventListener('click', () => {
    if (Dados.participantes().length < 2) return aviso('Cadastre ao menos 2 participantes.', 'warning');
    Dados.gerarSorteio();
    aviso('Sorteio gerado! Envie o link para cada pessoa.', 'success');
    desenha();
  });
  $('reiniciar').addEventListener('click', () => {
    if (confirm('Reiniciar o sorteio? Os links já enviados deixam de valer como oficiais (o novo sorteio será diferente).')) {
      Dados.reiniciarSorteio(); aviso('Sorteio reiniciado. Os participantes foram mantidos.', 'info'); desenha();
    }
  });
  $('limpar').addEventListener('click', () => {
    if (confirm('Apagar TODOS os participantes e o sorteio?')) { Dados.limpar(); aviso('Tudo apagado.', 'info'); desenha(); }
  });
  $('baixar-p').addEventListener('click', () => Dados.baixar('participantes'));
  $('baixar-s').addEventListener('click', () => Dados.baixar('sorteio'));
  desenha();
})();