/*
  Propósito: Scripts do site "Universo em Foco".
  - Rolagem suave para âncoras internas
  - Feedback de envio do formulário (demo)
  - Espaço para futuras interações
*/

/* ===========================
   ROLAGEM SUAVE NOS LINKS DO MENU
   - Intercepta cliques em <a href="#..."> e faz scroll suave
=========================== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    // Ignora se for apenas "#"
    if (targetId.length > 1) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Fecha o menu colapsado no mobile após o clique
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('#menuPrincipal');
        if (navbarToggler && navbarCollapse.classList.contains('show')) {
          navbarToggler.click();
        }
      }
    }
  });
});

/* ===========================
   FORMULÁRIO DE CONTATO (DEMO)
   - Exibe mensagem de sucesso sem enviar a um backend real
   - Você pode conectar a um serviço (EmailJS, Formspree, etc.) depois
=========================== */
const form = document.getElementById('contatoForm');
const feedback = document.getElementById('formFeedback');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede envio real neste demo

    // Validação simples de campos obrigatórios
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();

    if (!nome || !email || !mensagem) {
      feedback.className = 'alert alert-warning';
      feedback.textContent = 'Por favor, preencha todos os campos obrigatórios.';
      return;
    }

    // Mensagem de sucesso demonstrativa
    feedback.className = 'alert alert-success';
    feedback.textContent = 'Mensagem enviada! Em breve entraremos em contato.';

    // Limpa o formulário
    form.reset();
  });
}

/* ===========================
   FUTURAS FUNÇÕES
   - Exemplo: trocar background do hero dinamicamente
   - Exemplo: carregar imagens reais da galeria de um JSON
=========================== */
// function trocarFundoHero(url) {
//   document.querySelector('.hero').style.backgroundImage = `url("${url}")`;
// }
