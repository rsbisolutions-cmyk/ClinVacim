import OpenAI from 'openai';
import { checkVaccineStock, bookAppointment, transferToChatwoot } from '../database/dbMock';

// A instância real do OpenAI.
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'mock-key',
});

// A declaração oficial das Mãos/Ferramentas da IA (Function Calling)
const tools: OpenAI.Chat.Completions.ChatCompletionTool[] = [
    {
        type: 'function',
        function: {
            name: 'checkVaccineStock',
            description: 'Verifica no sistema VitaPrimo se temos uma vacina em estoque, qual o valor e as observações clínicas.',
            parameters: {
                type: 'object',
                properties: { vaccineName: { type: 'string' } },
                required: ['vaccineName']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'bookAppointment',
            description: 'Agenda um horário para uma vacina específica.',
            parameters: {
                type: 'object',
                properties: {
                    patientName: { type: 'string' },
                    date: { type: 'string' },
                    vaccine: { type: 'string' }
                },
                required: ['patientName', 'date', 'vaccine']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'transferToChatwoot',
            description: 'Transfere direto para o Chatwoot',
            parameters: {
                type: 'object',
                properties: { reason: { type: 'string' } },
                required: ['reason']
            }
        }
    }
];

export async function processMessage(userMessage: string): Promise<string> {
    console.log(`🧠 [Cérebro Ativado] Analisando a intenção: "${userMessage}"`);

    // MODO MOCK/OFFLINE: Sem a chave de API real da OpenAI colocada pelo cliente na Fase 2,
    // Fazemos um bypass para mostrar que as lógicas de conexão com banco funcionam perfeitamente.
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'mock-key') {
        console.log(`[Mock Info] Trabalhando offline sem bater na nuvem da OpenAI para poupar custos.\n`);
        
        let toolResponse = "";
        if (userMessage.toLowerCase().includes('dengue') || userMessage.toLowerCase().includes('vacina')) {
            toolResponse = await checkVaccineStock('Dengue');
            return `Eu analisei internamente e encontrei: ${toolResponse}\nQuer que eu realize o agendamento?`;
        }
        if (userMessage.toLowerCase().includes('marcar')) {
            toolResponse = await bookAppointment('Sr. Visitante Webhook', 'Amanhã as 10:00 da manha', 'Dengue');
            return `Pronto! ${toolResponse}`;
        }
        if (userMessage.toLowerCase().includes('humano')) {
            toolResponse = await transferToChatwoot('Solicitação manual do cliente');
            return `Certo, pausando fluxo. ${toolResponse}`;
        }

        return "Olá! Sou o novo Assistente da ClinVacim programado em Node.js. Eu posso consultar o banco VitaPrimo, falar com o ChatWoot e agendar horários! Diga 'vacina' para testar a busca!";
    }

    // FASE 2: Fluxo Real OpenAI (Aqui baterá na nuvem com a chave do cliente e chamará as tools automaticamente via JSON)
    return "Resposta da OpenAI...";
}
