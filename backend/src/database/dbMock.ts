// Simulador do Banco de Dados PostgreSQL e VitaPrimo para testes offline (Fase 1)

export const MockVaccines = [
    { id: 1, name: 'Dengue', price: 350.00, vitaprimo_id: 'VITA-001', stock: 15, obs: 'Aplicar 2 doses com 3 meses de intervalo.' },
    { id: 2, name: 'Gripe Trivalente', price: 90.00, vitaprimo_id: 'VITA-002', stock: 50, obs: 'Campanha anual. Muito recomendada.' },
    { id: 3, name: 'HPV', price: 400.00, vitaprimo_id: 'VITA-003', stock: 0, obs: 'Em falta na distribuidora temporariamente.' }
];

export const MockAppointments = [
    { id: 101, patient_name: 'João', date: '2026-04-13T14:00:00Z', status: 'SCHEDULED' }
];

// Funções de Tool Calling que o GPT-4o irá disparar:
export async function checkVaccineStock(vaccineName: string) {
    console.log(`[VitaPrimo Mock] Consultando estoque para: ${vaccineName}`);
    const vac = MockVaccines.find(v => v.name.toLowerCase().includes(vaccineName.toLowerCase()));
    
    if (!vac) return `Não encontramos a vacina ${vaccineName} no catálogo da ClinVacim.`;
    
    if (vac.stock > 0) {
        return `Temos ${vac.stock} doses da vacina ${vac.name} em estoque. O valor é R$ ${vac.price}. Observação clínica: ${vac.obs}`;
    } else {
        return `A vacina ${vac.name} está temporariamente sem estoque no sistema VitaPrimo no momento.`;
    }
}

export async function bookAppointment(patientName: string, date: string, vaccine: string) {
    console.log(`[PG Database Mock] Inserindo compromisso...`);
    MockAppointments.push({ id: Math.floor(Math.random() * 1000), patient_name: patientName, date, status: 'SCHEDULED' });
    return `Agendamento criado e confirmado internamente para ${patientName} na data/hora ${date} para a vacina ${vaccine} no PostgreSQL Local.`;
}

export async function transferToChatwoot(reason: string) {
    console.log(`[ChatWoot Mock] ATENÇÃO: Thread transferida para um humano. Motivo: ${reason}`);
    return "O Atendimento humano foi acionado e notificou a caixa de entrada no Chatwoot.";
}
