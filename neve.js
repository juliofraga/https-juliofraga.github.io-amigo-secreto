// Neve decorativa (canvas)
(function () {
  const canvas = document.getElementById('neve');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w, h, flocos = [];

  function ajusta() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const qtd = Math.min(90, Math.floor(w / 12));
    flocos = Array.from({ length: qtd }, () => novo(true));
  }
  function novo(aleatorioY) {
    return { x: Math.random() * w, y: aleatorioY ? Math.random() * h : -10, r: Math.random() * 2.6 + .8, v: Math.random() * 1 + .4, d: Math.random() * Math.PI * 2 };
  }
  function anima() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    flocos.forEach((f, i) => {
      f.d += .01; f.y += f.v; f.x += Math.sin(f.d) * .5;
      if (f.y > h + 10) flocos[i] = novo(false);
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    });
    requestAnimationFrame(anima);
  }
  window.addEventListener('resize', ajusta);
  ajusta(); anima();
})();
