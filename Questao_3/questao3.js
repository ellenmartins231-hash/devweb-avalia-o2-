console.log("===== QUESTÃO 3 - SISTEMA DE NOTAS =====");

let alunos = [
    {
        id: 1,
        nome: "Maria",
        lista: 5,
        trabalho: 5,
        prova: 10
    },
    {
        id: 2,
        nome: "Ana",
        lista: 2,
        trabalho: 1,
        prova: 8
    },
    {
        id: 3,
        nome: "Carlos",
        lista: 1,
        trabalho: 1,
        prova: 4
    },
    {
        id: 4,
        nome: "Pedro",
        lista: 3,
        trabalho: 1,
        prova: 6
    }
];

function calcularNotas(aluno) {
    let soma = aluno.lista + aluno.trabalho + aluno.prova;
    let media = soma / 2;

    media = Math.round(media * 10) / 10;

    return {
        soma: soma,
        media: media
    };
}

alunos.forEach(function(aluno) {
    let resultado = calcularNotas(aluno);

    console.log("--------------------------------");
    console.log("Aluno: " + aluno.nome);
    console.log("Lista: " + aluno.lista);
    console.log("Trabalho: " + aluno.trabalho);
    console.log("Prova: " + aluno.prova);
    console.log("Soma: " + resultado.soma);
    console.log("Média: " + resultado.media);
});