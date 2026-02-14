"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log('Hello world');
// Configuração inicial do seu App de Finanças
const dono = "Corey";
let saldoAtual = 1000;
const custoVidaPortugal = 1500;
console.log(`=== Sistema de Controle: ${dono} ===`);
// Função para processar gastos
function registrarDespesa(item, valor) {
    saldoAtual -= valor;
    console.log(`Pago: ${item} | Valor: -€${valor}`);
    if (saldoAtual < custoVidaPortugal) {
        console.log("Atenção: Saldo abaixo do custo de vida estimado para Portugal.");
    }
}
// Executando um teste
registrarDespesa("Passagem para Lisboa", 450);
console.log(`Saldo Final: €${saldoAtual}`);
//# sourceMappingURL=app.js.map