class Pedido {
    #status;

    constructor(numero) {
        this.numero = numero;
        this.#status = "Pendente";
    }

    get status() {
        return this.#status;
    }

    atualizarStatus(novoStatus) {
        const statusValidos = [
            "Pendente",
            "Processando",
            "Enviado",
            "Entregue",
            "Cancelado"
        ];

        if (!statusValidos.includes(novoStatus)) {
            throw new Error("Status inválido.");
        }

        this.#status = novoStatus;
    }
}

const pedido = new Pedido(1);

console.log("=== Exercício 4 ===");
console.log("Pedido:", pedido.numero);
console.log("Status inicial:", pedido.status);

pedido.atualizarStatus("Processando");

console.log("Status atualizado:", pedido.status);
