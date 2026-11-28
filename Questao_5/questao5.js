console.log("===== QUESTÃO 5 - VALIDAÇÕES =====");

const readline = require('readline');

const entrada = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let alunos = [
    { id: 1, nome: "Maria", lista: 5, trabalho: 5, prova: 10 },
    { id: 2, nome: "Ana", lista: 2, trabalho: 1, prova: 8 },
    { id: 3, nome: "Carlos", lista: 1, trabalho: 1, prova: 4 },
    { id: 4, nome: "Pedro", lista: 3, trabalho: 1, prova: 6 }
];

function adicionarAluno(nome, lista = 0, trabalho = 0, prova = 0) {
    if (!nome || nome.trim() === "") {
        console.log("Ops, o aluno a ser inserido deve possuir um nome válido.");
        return;
    }

    let id = Math.max(...alunos.map(aluno => aluno.id)) + 1;

    let novoAluno = {
        id: id,
        nome: nome,
        lista: lista,
        trabalho: trabalho,
        prova: prova
    };

    alunos.push(novoAluno);

    console.log("O aluno " + nome + " foi inserido no sistema com sucesso.");
}

function removerAluno(id) {
    if (!id || id.trim() === "" || isNaN(Number(id))) {
        console.log("Ops, não foi possível identificar o aluno com o id informado.");
        return;
    }

    let indice = alunos.findIndex(aluno => aluno.id === Number(id));

    if (indice !== -1) {
        let nome = alunos[indice].nome;
        alunos.splice(indice, 1);

        console.log("O aluno(a) " + nome + " foi removido do sistema com sucesso.");
    } else {
        console.log("Ops, não foi possível identificar o aluno com o id informado.");
    }
}

function listarAlunos() {
    alunos.forEach(aluno => {
        let soma = aluno.lista + aluno.trabalho + aluno.prova;
        let media = Math.round((soma / 2) * 10) / 10;

        console.log(
            "ID: " + aluno.id +
            " | Aluno: " + aluno.nome +
            " | Lista: " + aluno.lista +
            " | Trabalho: " + aluno.trabalho +
            " | Prova: " + aluno.prova +
            " | Soma: " + soma +
            " | Média: " + media
        );
    });
}

entrada.question("Nome do novo aluno: ", function(nome) {
    if (!nome || nome.trim() === "") {
        adicionarAluno(nome);
        entrada.close();
        return;
    }

    entrada.question("Nota da lista: ", function(lista) {
        entrada.question("Nota do trabalho: ", function(trabalho) {
            entrada.question("Nota da prova: ", function(prova) {

                adicionarAluno(
                    nome,
                    lista.trim() === "" ? 0 : Number(lista),
                    trabalho.trim() === "" ? 0 : Number(trabalho),
                    prova.trim() === "" ? 0 : Number(prova)
                );

                console.log("\nLista de alunos:");
                listarAlunos();

                entrada.question("\nDigite o ID do aluno que deseja remover: ", function(id) {
                    removerAluno(id);

                    console.log("\nLista atualizada:");
                    listarAlunos();

                    entrada.close();
                });
            });
        });
    });
});