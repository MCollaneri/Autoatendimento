const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const tickets = [];

function abrirTicket() {
    console.log("\n==================================");
    console.log("   PORTAL DE AUTOATENDIMENTO VET");
    console.log("==================================");
    
    rl.question("Nome do Responsável: ", (nomeTutor) => {
        rl.question("Nome do Pet: ", (pet) => {
            rl.question("Idade do Pet: ", (idade) => {
                rl.question("Data do último atendimento (DD/MM/AAAA): ", (dataUltimo) => {
                    rl.question("Nome do médico veterinário responsável: ", (medico) => {
                        rl.question("\nDescreva o motivo do contato: ", (descricao) => {
                            
                            const analise = analisarGravidade(descricao);
                            
                            const novoTicket = {
                                id: tickets.length + 1001,
                                responsavel: nomeTutor,
                                paciente: pet,
                                idade: idade,
                                ultimoAtendimento: dataUltimo,
                                veterinario: medico,
                                assunto: descricao,
                                prioridade: analise.prioridade,
                                status: "Aberto",
                                prazo: analise.prazo
                            };

                            tickets.push(novoTicket);
                            exibirResumo(novoTicket);
                            rl.close();
                        });
                    });
                });
            });
        });
    });
}

function analisarGravidade(texto) {
    const termo = texto.toLowerCase();
    if (termo.includes("sangue") || termo.includes("dor") || termo.includes("convulsão") || termo.includes("respiração") || termo.includes("vomit")) {
        return { prioridade: "ALTA (P1)", prazo: "15 minutos" };
    } else if (termo.includes("exame") || termo.includes("receita") || termo.includes("vacina")) {
        return { prioridade: "MÉDIA (P2)", prazo: "4 horas" };
    } else {
        return { prioridade: "BAIXA (P3)", prazo: "24 horas" };
    }
}

function exibirResumo(t) {
    console.log(`\n✅ CHAMADO #${t.id} REGISTRADO COM SUCESSO!`);
    console.log(`-----------------------------------------`);
    console.log(`Paciente: ${t.paciente} (${t.idade} anos)`);
    console.log(`Último atendimento: ${t.ultimoAtendimento} com Dr(a). ${t.veterinario}`);
    console.log(`Assunto: ${t.assunto}`);
    console.log(`Prioridade: ${t.prioridade} | Prazo: ${t.prazo}`);
    console.log(`-----------------------------------------`);
    
    if (t.prioridade === "ALTA (P1)") {
        console.log("\n⚠️ ALERTA DE EMERGÊNCIA: Caso crítico detectado!");
        console.log("Hospitais 24h parceiros:");
        
        const hospitais = [
            { nome: "Hospital Vet Popular", endereco: "Av. Conselheiro Carrão, 2694", tel: "(11) 2090-0000" },
            { nome: "Centro Veterinário Seres", endereco: "Rua Augusta, 1234", tel: "(11) 3255-0000" },
            { nome: "Hospital Veterinário Sena Madureira", endereco: "Rua Sena Madureira, 898", tel: "(11) 5572-0000" }
        ];

        hospitais.forEach(h => {
            console.log(`- ${h.nome.padEnd(25)} | 📍 ${h.endereco} | 📞 ${h.tel}`);
        });
    }
}

abrirTicket();
