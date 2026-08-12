class Livro {
    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
        this.disponivel = true;
    }
}

class Usuario {
    constructor(nome) {
        this.nome = nome;
        this.emprestimos = [];
    }
}

class Emprestimo {
    constructor(livro, usuario) {
        this.livro = livro;
        this.usuario = usuario;
    }
}

const livro = new Livro("Dom Casmurro", "Machado de Assis");
const usuario = new Usuario("Tiago");
const emprestimo = new Emprestimo(livro, usuario);

usuario.emprestimos.push(emprestimo);
livro.disponivel = false;

console.log("=== Exercício 1 ===");
console.log("Livro:", livro.titulo);
console.log("Autor:", livro.autor);
console.log("Usuário:", usuario.nome);
console.log("Empréstimos do usuário:", usuario.emprestimos.length);
console.log("Livro disponível:", livro.disponivel);
