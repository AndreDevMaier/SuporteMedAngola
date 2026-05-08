(function() {
  // ----- Elementos do chat -----
  const chatBubble = document.getElementById('chatBubble');
  const chatWindow = document.getElementById('chatWindow');
  const closeChat = document.getElementById('closeChat');
  const sendBtn = document.getElementById('sendChat');
  const chatInput = document.getElementById('chatInput');
  const chatBody = document.getElementById('chatBody');

  // Abrir/fechar janela do chat
  chatBubble.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
  });

  closeChat.addEventListener('click', () => {
    chatWindow.classList.remove('active');
  });

  // Fechar ao clicar fora
  window.addEventListener('click', (e) => {
    if (!chatWindow.contains(e.target) && e.target !== chatBubble && !chatBubble.contains(e.target)) {
      chatWindow.classList.remove('active');
    }
  });

  // ----- Função para adicionar mensagens ao chat -----
  function addMessage(text, isUser = false) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    msgDiv.innerHTML = `<span>${text}</span>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  // ----- Envio de mensagem com integração da API OpenAI -----
  async function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // Mostra a mensagem do utilizador
    addMessage(text, true);
    chatInput.value = '';

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': ''   // ← SUBSTITUIR pela tua chave real
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'És um assistente virtual de saúde pública angolano. Ajudas com marcação de consultas, rastreio de contactos e informações oficiais. Não dás diagnósticos médicos.'
            },
            {
              role: 'user',
              content: text
            }
          ],
          temperature: 0.7
        })
      });

      const data = await response.json();
      const reply = data.choices[0].message.content;
      // Mostra a resposta do assistente
      addMessage(reply, false);

    } catch (error) {
      console.error('Erro ao comunicar com a API:', error);
      addMessage('⚠️ Desculpe, houve um problema de ligação. Tente novamente.', false);
    }
  }

  // Eventos do botão e tecla Enter para enviar
  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      sendMessage();
    }
  });

  // ----- Formulário de campanha -----
  const campaignForm = document.getElementById('campaignForm');
  if (campaignForm) {
    campaignForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const orgName = document.getElementById('orgName').value.trim();
      if (orgName) {
        alert(`Obrigado, ${orgName}! A nossa equipa de saúde pública entrará em contacto brevemente.`);
        this.reset();
      } else {
        alert('Por favor, preencha o nome da organização.');
      }
    });
  }

})();