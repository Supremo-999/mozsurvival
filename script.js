
document.querySelectorAll('.menu nav a').forEach(link => {
  link.addEventListener('click', function(e) {

    const id = this.getAttribute('href');
    const destino = document.querySelector(id);

    if (!destino) return;

    e.preventDefault();

    const inicio = window.scrollY;
    const fim = destino.getBoundingClientRect().top + window.scrollY;
    const duracao = 3000;

    let tempoInicial = null;

    function rolar(tempoAtual) {
      if (tempoInicial === null) {
        tempoInicial = tempoAtual;
      }

      const progresso = Math.min(
        (tempoAtual - tempoInicial) / duracao, 1
      );

      const suavidade = progresso < 0.5
        ? 4 * progresso ** 3
        : 1 - Math.pow(-2 * progresso + 2, 3) / 2;

      window.scrollTo(
        0,
        inicio + (fim - inicio) * suavidade
      );

      if (progresso < 1) {
        requestAnimationFrame(rolar);
      }
    }

    requestAnimationFrame(rolar);
  });
});
