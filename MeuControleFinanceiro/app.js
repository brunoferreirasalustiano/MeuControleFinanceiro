"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const usuarios = "Bruno";
let saldoEuros = 0;
function depositar(valor) {
    saldoEuros += valor;
    console.log(`Recebido: euro${valor}. Saldo atual: euro${saldoEuros}`);
}
// Esta linha faz o computador esperar você apertar 'Enter' antes de fechar
process.stdin.resume();
console.log(`===Iniciando sistema de: ${usuarios} ===`);
depositar(2500);
console.log("Pressione qualquer tecla para sair...");
process.stdin.setRawMode(true);
process.stdin.on(`data`, () => process.exit());
//# sourceMappingURL=app.js.map