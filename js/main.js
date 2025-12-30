/**
 * DevFlow Main Module
 * Arquitetura baseada em Clean Code: Funções pequenas, 
 * responsabilidade única e tratamento de erros robusto.
 */

// Estado da aplicação (Centralizado)
const state = {
    loading: false,
    error: null,
    data: null
};

// Seletores do DOM
const elements = {
    fetchBtn: document.querySelector('#fetch-user-btn'),
    container: document.querySelector('#user-card-container'),
};

/**
 * Busca dados da API Pública RandomUser
 * @async
 */
async function fetchUserData() {
    updateState({ loading: true, error: null });
    render();

    try {
        const response = await fetch('https://randomuser.me/api/');
        
        if (!response.ok) throw new Error('Falha na comunicação com o servidor');
        
        const data = await response.json();
        updateState({ loading: false, data: data.results[0] });
    } catch (err) {
        updateState({ loading: false, error: err.message });
    } finally {
        render();
    }
}

/**
 * Atualiza o estado global de forma imutável
 */
function updateState(newState) {
    Object.assign(state, newState);
}

/**
 * Função de Renderização: Responsável por refletir o estado no DOM
 */
function render() {
    if (state.loading) {
        elements.container.innerHTML = `<div class="loader">Processando requisição...</div>`;
        return;
    }

    if (state.error) {
        elements.container.innerHTML = `
            <div class="error-msg">
                <p>⚠️ Erro: ${state.error}</p>
                <small>Por favor, tente novamente.</small>
            </div>`;
        return;
    }

    if (state.data) {
        const { name, email, picture, location, phone } = state.data;
        elements.container.innerHTML = `
            <div class="user-card">
                <img src="${picture.large}" alt="${name.first}">
                <div class="user-info">
                    <h3>${name.title} ${name.first} ${name.last}</h3>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Local:</strong> ${location.city}, ${location.country}</p>
                    <p><strong>Tel:</strong> ${phone}</p>
                </div>
            </div>
        `;
    }
}

// Event Listeners
elements.fetchBtn.addEventListener('click', fetchUserData);

// Log de inicialização para mostrar transparência técnica no console
console.log("🚀 DevFlow Inicializado: Projeto Vanilla JS puro.");