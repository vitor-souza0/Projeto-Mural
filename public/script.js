// ==================
// Modo Escuro / Claro
// ==================

const toggleBtn = document.getElementById("toggle-theme");

// Carrega tema salvo
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️";
}

// Alternar tema
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Muda ícone
    if (document.body.classList.contains("dark")) {
        toggleBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        toggleBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});

// ==================
//  Seu código original
// ==================

const API_URL = '/api/mensagens';

const formRecado = document.getElementById('form-recado');
const inputAutor = document.getElementById('autor');
const inputMensagem = document.getElementById('mensagem');
const listaRecados = document.getElementById('lista-recados');

async function carregarMensagens() {
    try {
        const response = await fetch(API_URL);
        const mensagens = await response.json();

        listaRecados.innerHTML = '';

        if (mensagens.length === 0) {
            listaRecados.innerHTML = '<p>Nenhum recado ainda. Seja o primeiro!</p>';
            return;
        }

        mensagens.forEach(msg => {
            const item = document.createElement('div');
            item.className = 'recado-item';

            const dataFormatada = new Date(msg.data_criacao).toLocaleString('pt-BR');

            // Avatar via DiceBear Lorelei
            const avatarUrl = `https://api.dicebear.com/7.x/lorelei/svg?seed=${encodeURIComponent(msg.autor)}`;

            item.innerHTML = `
    <div class="recado-header">
        <img class="avatar" src="${avatarUrl}" alt="avatar de ${msg.autor}">
        <strong>${msg.autor}</strong>
    </div>

    <p>${msg.mensagem}</p>

    <div class="info">
        <em>Enviado em: ${dataFormatada}</em>
    </div>
`;


            listaRecados.appendChild(item);
        });

    } catch (error) {
        console.error('Erro ao carregar recados:', error);
        listaRecados.innerHTML = '<p>Erro ao carregar recados.</p>';
    }
}

formRecado.addEventListener('submit', async (e) => {
    e.preventDefault();

    const autor = inputAutor.value;
    const mensagem = inputMensagem.value;

    if (!autor || !mensagem) {
        alert('Por favor, preencha seu nome e o recado!');
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ autor, mensagem }),
        });

        if (response.ok) {
            inputAutor.value = '';
            inputMensagem.value = '';
            await carregarMensagens();
        } else {
            alert('Erro ao salvar o recado.');
        }
    } catch (error) {
        console.error('Erro ao enviar recado:', error);
    }
});

document.addEventListener('DOMContentLoaded', carregarMensagens);
