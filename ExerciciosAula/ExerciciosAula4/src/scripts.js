// exercicio1.js

let nome = prompt("Digite seu nome:");
let sobrenome = prompt("Digite seu sobrenome:");

let nomeCompleto = (nome + " " + sobrenome).trim();

alert("Nome completo: " + nomeCompleto.toLowerCase());
alert("Quantidade de caracteres: " + nomeCompleto.length);


//  exercicio2.js

let valorConta = parseFloat(prompt("Digite o valor total da conta:"));
let quantidadePessoas = parseInt(prompt("Digite a quantidade de pessoas:"));

let valorPorPessoa = valorConta / quantidadePessoas;

alert("Cada amigo deve pagar R$ " + valorPorPessoa.toFixed(2));


// exercicio3.js

let valorCompra = parseFloat(prompt("Digite o valor da compra:"));
let cupom = prompt("Você tem cupom? (sim ou nao)").toLowerCase();

if (valorCompra > 150 || cupom === "sim") {
    console.log("Frete Grátis Liberado");
} else {
    console.log("Frete Pago");
}


//  exercicio4.js

let numeroUsuario = parseInt(prompt("Escolha um número de 1 a 10:"));

let numeroSorteado = Math.floor(Math.random() * 10) + 1;

if (numeroUsuario === numeroSorteado) {
    alert("Parabéns, você ganhou um brinde!");
} else {
    alert("Que pena, o número sorteado foi " + numeroSorteado);
}


//  exercicio5.js

class Veiculo {
    constructor(modelo, marca, ano) {
        this.modelo = modelo;
        this.marca = marca;
        this.ano = ano;
    }

    idadeVeiculo(anoAtual) {
        return anoAtual - this.ano;
    }
}

let anoAtual = new Date().getFullYear();

let carro = new Veiculo("Corolla", "Toyota", 2020);

let idade = carro.idadeVeiculo(anoAtual);

alert("Modelo: " + carro.modelo + 
      "\nMarca: " + carro.marca +
      "\nIdade do veículo: " + idade + " anos");