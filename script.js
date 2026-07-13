// =====================================================
// JAVASCRIPT — aqui a página "ganha vida"
// =====================================================

// 1) Faz as seções aparecerem suavemente quando você rola a tela até elas.
//    É como um sensor de presença: quando a seção "entra" na tela,
//    o JS adiciona a classe "show", e o CSS (lá no arquivo style.css)
//    cuida da animação de fade + subida.
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));


// 2) Faz os links do menu rolarem suavemente até a seção certa,
//    em vez de "pular" direto pra lá.
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const destino = document.querySelector(this.getAttribute('href'));
    destino.scrollIntoView({ behavior: 'smooth' });
  });
});
