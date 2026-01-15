// Script otimizado para performance
const header = document.querySelector('.cabecalho');
window.addEventListener("scroll", () => {
    header.classList.toggle('rolagem', window.scrollY > 0);
});

// Scroll Spy: Ativa o link do menu conforme a seção visível
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navegacao-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        // Calcula a posição da seção em relação ao topo da página
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        // Se a rolagem passou de um certo ponto da seção (-150px para compensar o header)
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('ativo');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('ativo');
        }
    });
});

// Lógica do Carrossel de Projetos
const track = document.querySelector('.carrossel-track');
let index = 0;
const totalCards = document.querySelectorAll('.card-projeto').length;

// Função para saber quantos cards cabem na tela atual
function getVisibleCards() {
    if (window.innerWidth <= 768) return 1; // Mobile
    if (window.innerWidth <= 992) return 2; // Tablet
    return 3; // Desktop
}

let visibleCards = getVisibleCards();

function moveCarousel() {
    // Atualiza a contagem caso a tela tenha sido redimensionada
    visibleCards = getVisibleCards();
    
    index++;
    
    // Se chegar no final (total - visíveis), volta para o início
    if (index > totalCards - visibleCards) {
        index = 0;
    }

    // Calcula a largura do card + o gap (40px) para mover a distância exata
    const card = document.querySelector('.card-projeto');
    const slideWidth = card.offsetWidth + 40;
    
    track.style.transform = `translateX(-${index * slideWidth}px)`;
}

// Roda a função a cada 3 segundos (3000ms)
setInterval(moveCarousel, 6000);

// Reseta o carrossel se redimensionar a tela para evitar bugs de alinhamento
window.addEventListener('resize', () => {
    index = 0;
    visibleCards = getVisibleCards();
    track.style.transform = `translateX(0px)`;
});

// Lógica do Formulário de Contato para WhatsApp
const form = document.getElementById('formContato');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede o recarregamento da página

    const nome = document.getElementById('nome').value;
    const mensagem = document.getElementById('mensagem').value;
    const telefone = "5587981779951"; // COLOQUE SEU NÚMERO AQUI (com DDD)

    const textoZap = `Olá, me chamo ${nome}. ${mensagem}`;
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(textoZap)}`;

    window.open(url, '_blank');
});