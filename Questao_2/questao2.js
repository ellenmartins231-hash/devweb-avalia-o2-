
 console.log("=====  QUESTÃO 2 - OPERAÇÕES ARITMÉTICAS =====");
 
// Importando o módulo readline
const readline = require('readline');

// Criando a interface de entrada
const entrada = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Solicitando o primeiro número
entrada.question("Digite o primeiro número: ", function(numero1) {

    // Solicitando o segundo número
    entrada.question("Digite o segundo número: ", function(numero2) {

        // Convertendo os valores para números
        numero1 = Number(numero1);
        numero2 = Number(numero2);

        // Realizando as operações
        let soma = numero1 + numero2;
        let produto = numero1 * numero2;
        let divisao = numero1 / numero2;
        let resto = numero1 % numero2;

        // Exibindo os resultados
        console.log("\n===== RESULTADOS =====");
        console.log("Soma: " + soma);
        console.log("Produto: " + produto);

        if (numero2 !== 0) {
            console.log("Divisão: " + divisao);
            console.log("Resto da divisão: " + resto);
        } else {
            console.log("Divisão: Não é possível dividir por zero.");
            console.log("Resto: Não é possível dividir por zero.");
        }

        // Encerrando a entrada
        entrada.close();
    });
});