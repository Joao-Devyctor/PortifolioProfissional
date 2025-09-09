// --- LÓGICA PARA O MENU HAMBÚRGUER ---
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
});


// --- LÓGICA PARA ROLAGEM SUAVE E FECHAR MENU ---
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", (event) => {
        // Previne o comportamento padrão de pular para a âncora
        event.preventDefault();

        // Pega o ID da seção (ex: #projetos)
        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        // Realiza a rolagem suave até a seção
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: "smooth" });
        }
        
        // Fecha o menu hambúrguer após o clique
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    });
});


// --- LÓGICA PARA O MODO ESCURO (DARK MODE) ---
const themeSwitch = document.querySelector('#checkbox');
const body = document.body;

// Função para aplicar o tema salvo
const applyTheme = (theme) => {
    if (theme === 'light') {
        body.classList.add('light-mode');
        themeSwitch.checked = true;
    } else {
        body.classList.remove('light-mode');
        themeSwitch.checked = false;
    }
};

// Verifica se há um tema salvo no localStorage ao carregar a página
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    applyTheme(savedTheme);
}

// Adiciona o evento de clique ao interruptor
themeSwitch.addEventListener('change', () => {
    if (themeSwitch.checked) {
        body.classList.add('light-mode');
        // Salva a preferência do usuário
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.remove('light-mode');
        // Salva a preferência do usuário
        localStorage.setItem('theme', 'dark');
    }
});