class funcionario {
    constructor(nome, cargo, salario){
        this.nome = nome;
        this.cargo = cargo;
        this.salario = salario;
    }

    apresentar(){
        console.log("Nome: " + this.nome);
        console.log("Cargo: " + this.cargo);
        console.log("Salário: " + this.salario);
    }

    aumentarSalario(percentual){
        this.salario  = this.salario + (this.salario * percentual / 100);
    }
}

var funcionario1 = new funcionario("Maria" , "Desenvolvedora", 3000);
var funcionario2 = new funcionario("Eduarda", "Designer", 2500);
var funcionario3 = new funcionario("Enzo", "Gerente", 5000);

funcionario1.apresentar();
funcionario2.apresentar();
funcionario3.apresentar();

funcionario1.aumentarSalario(10);

console.log("Depois do aumento: ")

funcionario1.apresentar()