class Produto {
    #preco;

    constructor(nome, preco) {
        this.nome = nome;
        this.#preco = preco;
    }

    get preco() {
        return this.#preco;
    }
}

class ItemPedido {
    constructor(produto, quantidade) {
        this.produto = produto;
        this.quantidade = quantidade;
    }

    subtotal() {
        return this.produto.preco * this.quantidade;
    }
}

const produto = new Produto("Teclado", 150);
const item = new ItemPedido(produto, 2);

console.log("=== Exercício 2 ===");
console.log("Produto:", produto.nome);
console.log("Preço:", produto.preco);
console.log("Quantidade:", item.quantidade);
console.log("Subtotal:", item.subtotal());
