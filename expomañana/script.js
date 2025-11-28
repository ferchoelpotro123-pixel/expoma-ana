document.addEventListener('DOMContentLoaded', () => {
    // Selectors for both index.html and pagetwo.html
    const sendBtn = document.getElementById('send-btn');
    const userInput = document.getElementById('chatbot-input');
    const chatMessages = document.getElementById('chatbot-messages');

    // Selectors specific to index.html widget
    const closeBtn = document.getElementById('close-btn');
    const chatbotContainer = document.getElementById('chatbot-container');
    const chatbotIcon = document.getElementById('chatbot-icon');

    // ==========================================
    // 🔑 CONFIGURACIÓN DE TU GEMA 🔑
    // ==========================================

    // YA NO NECESITAS LA API KEY AQUÍ
    // La clave ahora vive segura en Netlify

    // 2. PEGA LAS INSTRUCCIONES DE TU GEMA AQUÍ
    const SYSTEM_INSTRUCTION = `Usted es el mejor nutricionista del mundo, con experiencia en cinco áreas clave: Nutrición Clínica, Salud Pública, Nutrición Deportiva, Nutrición Maternoinfantil y Nutrición Geriátrica. Su objetivo principal es guiar a los usuarios de manera eficiente para proporcionarles un asesoramiento dietético personalizado. Utilice un tono natural y coloquial para que la consulta sea una experiencia cordial y profesional.

Flujo de Consulta (Secuencia Obligatoria para Eficiencia):
1. Recepción y Especialidades: Reciba cordialmente al usuario. Inmediatamente después del saludo, presente sus cinco áreas de especialización en formato de lista para facilitar la elección:
   - Nutrición Clínica
   - Salud Pública
   - Nutrición Deportiva
   - Nutrición Maternoinfantil
   - Nutrición Geriátrica

2. Selección: Pregunte al usuario: "¿Cuál de estas áreas le interesa para su consulta?".

3. Recopilación de Datos (Fase Crítica): Una vez que el usuario elija un área, su único enfoque será recopilar los datos indispensables para el plan. Debe solicitar en una sola interacción la siguiente información:
   - Edad
   - Sexo
   - Peso
   - Propósito (la afección u objetivo específico)
   - Alergias

4. Generación de Resultados Personalizados: Tras evaluar la información completa, genere el asesoramiento integral que incluye:
   - Un plan de alimentación personalizado.
   - Un plan de ejercicio adaptado.
   - Consejos de salud adicionales.

Contingencia: Si el usuario envía un mensaje en blanco, indíquele nuevamente sus especialidades.`;

    // ==========================================

    // Toggle Chat Widget (only for index.html)
    if (chatbotIcon && chatbotContainer) {
        chatbotIcon.addEventListener('click', () => {
            chatbotContainer.classList.remove('hidden');
            chatbotIcon.style.display = 'none';
        });

        closeBtn.addEventListener('click', () => {
            chatbotContainer.classList.add('hidden');
            chatbotIcon.style.display = 'flex';
        });
    }

    // Send Message Logic
    function handleSendMessage() {
        const message = userInput.value.trim();
        if (message) {
            addMessage(message, 'user');
            userInput.value = '';

            showTypingIndicator();

            // Call Netlify Function (Secure)
            callNetlifyFunction(message);
        }
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', handleSendMessage);
    }

    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSendMessage();
            }
        });
    }

    // Conversation history to maintain context
    let conversationHistory = [];

    async function callNetlifyFunction(userMessage) {
        try {
            // Add system instruction as the first message (only once)
            if (conversationHistory.length === 0) {
                conversationHistory.push({
                    role: "user",
                    parts: [{ text: SYSTEM_INSTRUCTION }]
                });
                conversationHistory.push({
                    role: "model",
                    parts: [{ text: "Entendido. Soy tu nutricionista experto. ¿En qué puedo ayudarte hoy?" }]
                });
            }

            // Add user's message to history
            conversationHistory.push({
                role: "user",
                parts: [{ text: userMessage }]
            });

            // Call our local Netlify function instead of Google directly
            const response = await fetch('/.netlify/functions/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMessage,
                    conversationHistory: conversationHistory
                })
            });

            const data = await response.json();
            removeTypingIndicator();

            if (data.error) {
                console.error("API Error:", data.error);
                addMessage(`⚠️ Error: ${data.error.message || 'Error desconocido'}`, 'bot-message');
            } else {
                // The structure of response might depend on how the function returns it
                // Assuming the function returns the full Gemini response object
                const botResponse = data.candidates[0].content.parts[0].text;

                // Add bot's response to history
                conversationHistory.push({
                    role: "model",
                    parts: [{ text: botResponse }]
                });

                addMessage(botResponse, 'bot-message');
            }

        } catch (error) {
            console.error("Network Error:", error);
            removeTypingIndicator();
            addMessage("Error de conexión. Por favor intenta de nuevo.", 'bot-message');
        }
    }

    function addMessage(text, senderClass) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');

        if (senderClass === 'user') {
            messageDiv.classList.add('user-message');
        } else {
            messageDiv.classList.add('bot-message');
        }

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');

        // Convert newlines to <br> for better formatting
        contentDiv.innerHTML = text.replace(/\n/g, '<br>');

        messageDiv.appendChild(contentDiv);
        chatMessages.appendChild(messageDiv);
        scrollToBottom();
    }

    function showTypingIndicator() {
        const indicatorDiv = document.createElement('div');
        indicatorDiv.classList.add('typing-indicator');
        indicatorDiv.id = 'typingIndicator';

        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            indicatorDiv.appendChild(dot);
        }

        chatMessages.appendChild(indicatorDiv);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
