class Aluno {
    #notas;

    constructor(nome) {
        this.nome = nome;
        this.#notas = [];
    }

    adicionarNota(nota) {
        this.#notas.push(nota);
    }

    media() {
        if (this.#notas.length === 0) {
            return 0;
        }

        return this.#notas.reduce((soma, nota) => soma + nota, 0) / this.#notas.length;
    }
}

function testMediaAluno() {
    const aluno = new Aluno("Tiago");

    aluno.adicionarNota(8);
    aluno.adicionarNota(7);
    aluno.adicionarNota(9);

    console.assert(aluno.media() === 8, "Teste de média com notas falhou.");
}

function testMediaSemNotas() {
    const aluno = new Aluno("Tiago");

    console.assert(aluno.media() === 0, "Teste de média sem notas falhou.");
}

testMediaAluno();
testMediaSemNotas();

console.log("=== Exercício 3 ===");
console.log("Todos os testes foram executados com sucesso.");

const aluno = new Aluno("Tiago");
aluno.adicionarNota(8);
aluno.adicionarNota(7);
aluno.adicionarNota(9);

console.log("Aluno:", aluno.nome);
console.log("Média:", aluno.media());
