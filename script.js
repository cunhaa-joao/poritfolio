// Animação de Scroll (Intersection Observer)
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Lógica de Troca de Tema (Dark/Light Mode)
const btnTema = document.getElementById('btn-tema');
const html = document.documentElement;

btnTema.addEventListener('click', () => {
    const temaAtual = html.getAttribute('data-theme');
    const novoTema = temaAtual === 'dark' ? 'light' : 'dark';
    
    // Aplica o novo tema no atributo data-theme da tag <html>
    html.setAttribute('data-theme', novoTema);
    
    // Atualiza o ícone do botão
    if (novoTema === 'dark') {
        btnTema.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        btnTema.innerHTML = '<i class="fas fa-moon"></i>';
    }
});