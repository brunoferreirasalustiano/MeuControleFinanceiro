const usuarios: string = "Bruno"
let saldoEuros: number = 0;
function depositar(valor: number): void {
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

