class Produto {

    constructor(nome, preco, quantidade) {
        this.nome = nome;
        this.preco = preco;
        this.quantidade = quantidade;
    }

    mostrarProduto() {
        console.log("Nome: " + this.nome);
        console.log("Preço: R$ " + this.preco);
        console.log("Quantidade: " + this.quantidade);
    }
}


class Carrinho {

    constructor() {
        this.produtos = [];
    }

    adicionarProduto(produto) {
        this.produtos.push(produto);
    }

    calcularTotal() {

        var total = 0;

        this.produtos.forEach(function(produto) {
            total = total + (produto.preco * produto.quantidade);
        });

        return total;
    }

    removerProduto(nome) {
        this.produtos = this.produtos.filter(function(produto) {
            return produto.nome != nome;
        });
    }
}



var produto1 = new Produto("Arroz", 25, 2);
var produto2 = new Produto("Feijão", 10, 3);

var carrinho = new Carrinho();

carrinho.adicionarProduto(produto1);
carrinho.adicionarProduto(produto2);

carrinho.produtos.forEach(function(produto) {
    produto.mostrarProduto();
});

console.log("Total da compra: R$ " + carrinho.calcularTotal());

carrinho.removerProduto("Arroz");

console.log("Depois de remover o Arroz:");

carrinho.produtos.forEach(function(produto) {
    produto.mostrarProduto();
});

console.log("Novo total: R$ " + carrinho.calcularTotal());