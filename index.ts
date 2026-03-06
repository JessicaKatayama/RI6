import * as readline from 'readline';

 import Soma from './soma';
 import Subtracao from './subtracao';
 import Multiplicacao from './multiplicacao';
 import Divisao from './divisao';
 import Potencia from './potencia';
 import Calculo from './calculo';
 import Bhaskara from './bhaskara';
 
 let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== CALCULADORA CLI ===");
console.log("Formato esperado: Numero1 Numero2 Operacao");
console.log("Operações: Somar, Subtrair, Multiplicar, Dividir, Potencia");

leitor.question(`\nQuais são seus números e a operação desejada?\n> `, (valor) => {
    
    let instrucoes = valor.split(' ');
    
    let numero1 = Number(instrucoes[0]);
    let numero2 = Number(instrucoes[1]);
    let numero3 = Number(instrucoes[2])

    let operacao = instrucoes[instrucoes.length - 1];

    console.log(`\nEstas foram suas instruções: ${instrucoes}`);

    let calculo: Calculo;

    switch (operacao) {
        case 'Somar':
            calculo = new Soma();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
            break;
        case 'Subtrair':
            calculo = new Subtracao();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
            break;
        case 'Multiplicar':
            calculo = new Multiplicacao();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
            break;
        case 'Dividir':
            calculo = new Divisao();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
            break;
        case 'Potencia':
            calculo = new Potencia();
            console.log(`O resultado da operação é: ${calculo.calcular(numero1, numero2)}\n`);
            break;
        case 'Bhaskara':
            calculo = new Bhaskara();
            console.log(`Resultado: ${calculo.calcular(numero1, numero2, numero3)}\n`);
            break;
        default:
            console.log("Operação não reconhecida. Tente novamente.");
            break;
    }

    leitor.close();
});
