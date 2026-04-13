import express from 'express';
import { processMessage } from './ai/brain';

const app = express();
app.use(express.json());

// Interface Visual para você testar no Navegador!
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Teste ClinVacim AI</title>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap" rel="stylesheet">
        <style>
            body { font-family: 'Inter', sans-serif; background: linear-gradient(135deg, #ece9e6, #ffffff); margin: 0; display: flex; justify-content: center; height: 100vh; align-items: center; }
            .chat-container { width: 400px; height: 650px; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.1); border-radius: 20px; display: flex; flex-direction: column; overflow: hidden; border: 1px solid #eee; }
            .header { background: linear-gradient(90deg, #128C7E, #25D366); color: #fff; padding: 20px; font-weight: 600; text-align: center; font-size: 1.1rem;}
            .messages { flex: 1; padding: 20px; overflow-y: auto; background: #e5ddd5; display: flex; flex-direction: column; gap: 12px; }
            .msg { padding: 12px 18px; border-radius: 15px; max-width: 80%; font-size: 0.95rem; line-height: 1.4; box-shadow: 0 1px 2px rgba(0,0,0,0.1); }
            .user { background: #dcf8c6; align-self: flex-end; border-bottom-right-radius: 4px; }
            .bot { background: #fff; align-self: flex-start; border-bottom-left-radius: 4px; }
            .input-area { padding: 15px 20px; background: #f0f0f0; display: flex; gap: 10px; align-items: center;}
            input { flex: 1; padding: 15px; border-radius: 25px; border: 1px solid #ddd; outline: none; font-size: 0.95rem; transition: border 0.3s; }
            input:focus { border-color: #128C7E; }
            button { background: #128C7E; color: white; border: none; padding: 15px 20px; border-radius: 25px; cursor: pointer; font-weight: 600; transition: transform 0.2s; }
            button:hover { transform: scale(1.05); }
        </style>
    </head>
    <body>
        <div class="chat-container">
            <div class="header">🟢 ClinVacim Mock Test</div>
            <div class="messages" id="chat">
                <div class="msg bot">Olá! Sou o Motor da Inteligência Artificial. Estou rodando offline.<br><br>Para testar nossas ferramentas locais de Banco de Dados escreva algo como:<br><i>"Queria saber sobre a vacina da Dengue pra agendar"</i></div>
            </div>
            <div class="input-area">
                <input type="text" id="msgInput" placeholder="Digite sua mensagem de teste..." onkeypress="if(event.key === 'Enter') sendMsg()">
                <button onclick="sendMsg()">Enviar</button>
            </div>
        </div>
        <script>
            async function sendMsg() {
                const input = document.getElementById('msgInput');
                const text = input.value;
                if(!text) return;
                
                const chat = document.getElementById('chat');
                chat.innerHTML += '<div class="msg user">' + text + '</div>';
                input.value = '';
                chat.scrollTop = chat.scrollHeight;

                const res = await fetch('/api/webhook', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: text })
                });
                const data = await res.json();
                
                chat.innerHTML += '<div class="msg bot">' + data.reply + '</div>';
                chat.scrollTop = chat.scrollHeight;
            }
        </script>
    </body>
    </html>
    `);
});

// Rota Oficial ("O Ouvido") que será conectada ao Meta (WhatsApp)
app.post('/api/webhook', async (req, res) => {
    // Isso simula o JSON cru que vem do Webhook do WhatsApp
    const inboundMessage = req.body.message || "(Vazio)";
    
    console.log(`\n===========================================`);
    console.log(`📥 [Meta Webhook Simulador] Mensagem Chegou: ${inboundMessage}`);
    
    // Repassa para a Inteligência Artificial pensar e interagir com o Banco
    const aiResponse = await processMessage(inboundMessage);

    // O retorno simulando a re-conexão para enviar via Graph API do WhatsApp
    console.log(`📤 [Meta Sender Simulador] IA enviando de volta: ${aiResponse}`);
    console.log(`===========================================\n`);

    res.status(200).send({ status: 'recebido e respondido', reply: aiResponse });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`🚀 [ClinVacim Core Backend] Inicializado com Sucesso na Porta ${PORT}`);
    console.log(`Modo MOCK(Simulação) Ativo. Sem impacto em produção externa.`);
});
