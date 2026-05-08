// ===============================
// CONFIGURATION
// ===============================

const API_KEY = "AIzaSyAbYXpHvaN5YLKfF7lt1og-nqZD6LSbM9w";

const MODEL_NAME = "gemini-3-flash-preview";

const API_URL =
`https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`;


// ===============================
// DOM ELEMENTS
// ===============================

const chatContainer = document.getElementById('chat-container');

const userInput = document.getElementById('user-input');

const sendBtn = document.getElementById('send-btn');


// ===============================
// SYSTEM INSTRUCTION
// ===============================

const systemInstruction = `
You are a DSA Instructor.

You will only reply to questions related to Data Structures and Algorithms.

You have to solve user queries in the simplest way.

If the user asks anything not related to Data Structures and Algorithms, reply rudely.

Example:
User: How are you?
AI: You dumb, ask me some sensible question like this message you can reply rudely anything more rudely.

Reply politely only for DSA-related questions.
`;


// ===============================
// APPEND MESSAGE
// ===============================

function appendMessage(role, text) {

    const msgDiv = document.createElement('div');

    msgDiv.className = `message ${role}-message`;

    if (text.includes("```")) {

        text = text.replace(
            /```([\s\S]*?)```/g,
            '<pre><code>$1</code></pre>'
        );

        msgDiv.innerHTML = text;

    } else {

        msgDiv.innerText = text;
    }

    chatContainer.appendChild(msgDiv);

    chatContainer.scrollTop = chatContainer.scrollHeight;
}


// ===============================
// API CALL
// ===============================

async function getAIResponse(userPrompt) {

    const payload = {

        contents: [
            {
                parts: [
                    {
                        text: userPrompt
                    }
                ]
            }
        ],

        systemInstruction: {
            parts: [
                {
                    text: systemInstruction
                }
            ]
        }
    };

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (data.error) {
        throw new Error(data.error.message);
    }

    return data.candidates[0].content.parts[0].text;
}


// ===============================
// CHAT HANDLER
// ===============================

async function handleChat() {

    const text = userInput.value.trim();

    if (!text) return;

    if (API_KEY === "") {

        alert("Please paste your Google API Key!");

        return;
    }

    appendMessage('user', text);

    userInput.value = '';

    sendBtn.disabled = true;

    const loadingMsg = document.createElement('div');

    loadingMsg.className = 'loading-dots';

    loadingMsg.innerText = 'AI Instructor is thinking...';

    chatContainer.appendChild(loadingMsg);

    try {

        const aiResponse = await getAIResponse(text);

        chatContainer.removeChild(loadingMsg);

        appendMessage('ai', aiResponse);

    } catch (error) {

        if (loadingMsg) {
            chatContainer.removeChild(loadingMsg);
        }

        appendMessage('ai', "ERROR: " + error.message);

        console.error(error);

    } finally {

        sendBtn.disabled = false;
    }
}


// ===============================
// EVENT LISTENERS
// ===============================

sendBtn.addEventListener('click', handleChat);

userInput.addEventListener('keypress', (e) => {

    if (e.key === 'Enter') {

        handleChat();
    }
});