// elementos DOM
const loginSection = document.getElementById('login-section');
const forumSection = document.getElementById('forum-section');
const loginForm = document.getElementById('login-form');
const newTopicForm = document.getElementById('new-topic-form');
const topicsList = document.getElementById('topics-list');
const topicModal = document.getElementById('topic-modal');
const modalTopicContent = document.getElementById('modal-topic-content');
const repliesList = document.getElementById('replies-list');
const replyForm = document.getElementById('reply-form');
const togglePassword = document.getElementById('toggle-password');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('error-message');
const logoutBtn = document.getElementById('logout-btn');
const closeModal = document.querySelector('.close-modal');

// credenciais p/ teste
const validUsername = "xofana";
const validPassword = "123";


let currentUser = null;
let currentTopicId = null;
let topics = [
    {
        id: 1,
        title: "Bem-vindos ao TechForum!",
        author: "Admin",
        date: "2025-09-25 12:30",
        content: "Sejam todos bem-vindos ao TechForum. Sintam-se à vontade para participar das discussões e criar novos tópicos!",
        replies: [
            {
                author: "PCLover",
                date: "2025-09-25 12:45",
                content: "Ótima iniciativa! Tô adorando o fórum!"
            },
            {
                author: "MaryJane",
                date: "2025-09-25 13:20",
                content: "Finalmente um fórum organizado! Parabéns pela iniciativa 😁."
            }
        ]
    },
    {
        id: 2,
        title: "Microsoft Vision 2030",
        author: "Luke5698",
        date: "2025-09-16 13:32",
        content: "Ei, vocês assistiram aquele vídeo da Microsoft, da visão deles para 2030? 🤔",
        replies: [
            {
                author: "Number1MicrosoftHater",
                date: "2025-09-25 13:57",
                content: "Aquele que o David Weston basicamente diz que eles querem reinventar o computador até 2030? Kakakakaka <br> Deveria ter uma tag de comédia naquele vídeo 😂."
            },
            {
                author: "TechMage",
                date: "2025-09-25 14:09",
                content: "Real 😒 <br> Não conseguem resolver os problemas que já tem e ainda tão querendo inventar moda. <br> Já faz mais de década que eles estão migrando o Painel de Controle pras Configurações e acham que, de 2025 pra 2030, vão revolucionar os computadores. A piada já vem pronta, não tem como não rir disso não KKKKKKKKKKKKKKKKKKKK"
            }
        ]
    }
];

// visibilidade da senha
togglePassword.addEventListener('click', function() {
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    this.textContent = type === 'password' ? '👁' : '⌣';
});

// processa login
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === validUsername && password === validPassword) {
        currentUser = username;
        loginSection.style.display = 'none';
        forumSection.style.display = 'block';
        errorMessage.style.display = 'none';
        
        // carregar os topicos
        renderTopics();
    } else {
        errorMessage.style.display = 'block';
    }
});

// processa logout
logoutBtn.addEventListener('click', function() {
    currentUser = null;
    forumSection.style.display = 'none';
    loginSection.style.display = 'block';
    loginForm.reset();
    closeModal.click(); // fechar modal (se tiver aberto)
});

// p/ criar novo topico
newTopicForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const title = document.getElementById('topic-title').value.trim();
    const content = document.getElementById('topic-content').value.trim();
    
    if (title && content && currentUser) {
        const now = new Date();
        const dateString = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const newTopic = {
            id: topics.length > 0 ? Math.max(...topics.map(t => t.id)) + 1 : 1,
            title: title,
            author: currentUser,
            date: dateString,
            content: content,
            replies: []
        };
        
        topics.unshift(newTopic); // adicionar no começo
        renderTopics();
        
        // limpa o formulario
        newTopicForm.reset();
        
        // criacao do topico: mensagem de sucesso
        alert('Tópico criado com sucesso!');
    }
});

// renderiza lista de topicos
function renderTopics() {
    topicsList.innerHTML = '';
    
    if (topics.length === 0) {
        topicsList.innerHTML = '<p class="no-topics">Nenhum tópico encontrado. Seja o primeiro a criar um!</p>';
        return;
    }
    
    topics.forEach(topic => {
        const topicElement = document.createElement('div');
        topicElement.className = 'topic';
        topicElement.setAttribute('data-id', topic.id);
        
        topicElement.innerHTML = `
            <div class="topic-header">
                <div class="topic-title">${topic.title}</div>
                <div class="topic-date">${topic.date}</div>
            </div>
            <div class="topic-author">Por: ${topic.author}</div>
            <div class="topic-content">${topic.content}</div>
            <div class="topic-stats">
                <span class="topic-replies">${topic.replies.length} resposta(s)</span>
            </div>
        `;
        
        topicElement.addEventListener('click', function() {
            openTopicModal(topic.id);
        });
        
        topicsList.appendChild(topicElement);
    });
}

// abre modal com topicos e respostas
function openTopicModal(topicId) {
    const topic = topics.find(t => t.id === topicId);
    
    if (!topic) return;
    
    currentTopicId = topicId;
    
    // preenche conteudo do topico no modal
    modalTopicContent.innerHTML = `
        <div class="modal-topic">
            <div class="topic-title">${topic.title}</div>
            <div class="topic-header">
                <div class="topic-author">Por: ${topic.author}</div>
                <div class="topic-date">${topic.date}</div>
            </div>
            <div class="topic-content">${topic.content}</div>
        </div>
    `;
    
    // preencher resposta
    renderReplies(topic.replies);
    
    // mostra modal
    topicModal.style.display = 'block';
}

// renderiza as respostas no modal
function renderReplies(replies) {
    repliesList.innerHTML = '';
    
    if (replies.length === 0) {
        repliesList.innerHTML = '<p class="no-replies">Nenhuma resposta ainda. Seja o primeiro a responder!</p>';
        return;
    }
    
    replies.forEach(reply => {
        const replyElement = document.createElement('div');
        replyElement.className = 'reply';
        
        replyElement.innerHTML = `
            <div class="reply-header">
                <span class="reply-author">${reply.author}</span>
                <span class="reply-date">${reply.date}</span>
            </div>
            <div class="reply-content">${reply.content}</div>
        `;
        
        repliesList.appendChild(replyElement);
    });
}

// adiciona respostas num topico
replyForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const content = document.getElementById('reply-content').value.trim();
    
    if (content && currentUser && currentTopicId) {
        const topic = topics.find(t => t.id === currentTopicId);
        
        if (!topic) return;
        
        const now = new Date();
        const dateString = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
        
        const newReply = {
            author: currentUser,
            date: dateString,
            content: content
        };
        
        topic.replies.push(newReply);
        renderReplies(topic.replies);
        
        // atualiza o contador de respostas na lista de topicos
        renderTopics();
        
        // limpa o formulario
        replyForm.reset();
    }
});

// fecha modal
closeModal.addEventListener('click', function() {
    topicModal.style.display = 'none';
    currentTopicId = null;
});

// fecha modal quando clica fora dele
window.addEventListener('click', function(e) {
    if (e.target === topicModal) {
        topicModal.style.display = 'none';
        currentTopicId = null;
    }
});

// inicializacao
window.addEventListener('DOMContentLoaded', function() {
    loginSection.style.display = 'block';
    forumSection.style.display = 'none';
});