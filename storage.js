// Dados do ORGANIZADOR, guardados no localStorage do navegador dele.
// Os participantes não usam isso: cada um recebe um link com o resultado embutido.
const Dados = {
  ler(chave) {
    try { return JSON.parse(localStorage.getItem(chave)) || []; } catch (e) { return []; }
  },
  gravar(chave, lista) { localStorage.setItem(chave, JSON.stringify(lista)); },
  participantes() { return this.ler('participantes'); },
  sorteio() { return this.ler('sorteio'); }, // [{de, para}]
  adicionar(nome) {
    const p = this.participantes();
    if (p.some((n) => n.toLowerCase() === nome.toLowerCase())) return false;
    p.push(nome);
    this.gravar('participantes', p);
    return true;
  },
  removerParticipante(nome) {
    this.gravar('participantes', this.participantes().filter((n) => n !== nome));
  },
  // Embaralha e forma um círculo: cada um tira o próximo. Ninguém tira a si mesmo
  // e cada pessoa é sorteada exatamente uma vez.
  gerarSorteio() {
    const p = this.participantes().slice();
    for (let i = p.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [p[i], p[j]] = [p[j], p[i]];
    }
    const s = p.map((de, i) => ({ de, para: p[(i + 1) % p.length] }));
    this.gravar('sorteio', s);
    return s;
  },
  reiniciarSorteio() { localStorage.removeItem('sorteio'); },
  limpar() { localStorage.removeItem('participantes'); localStorage.removeItem('sorteio'); },
  baixar(chave) {
    const blob = new Blob([JSON.stringify(this.ler(chave), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = chave + '.json';
    a.click();
    URL.revokeObjectURL(a.href);
  },
  // Codificação do link (base64 url-safe de um JSON em UTF-8). É ofuscação, não criptografia.
  codificar(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = ''; bytes.forEach((b) => (bin += String.fromCharCode(b)));
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  decodificar(txt) {
    let b = txt.replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    const bin = atob(b);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  },
};