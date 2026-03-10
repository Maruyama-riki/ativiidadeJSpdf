// Ex1
let nome = "Gabriel";
let idade = 17;
let curso = "Programação";
console.log("Meu nome é " + nome + ", tenho " + idade + " anos e faço o curso de " + curso + ".");

// Ex2
let num1 = 10;
let num2 = 5;
let soma = num1 + num2;
console.log("A soma é: " + soma);

// Ex3
let a = 20;
let b = 4;
console.log("Soma:", a + b);
console.log("Subtração:", a - b);
console.log("Multiplicação:", a * b);
console.log("Divisão:", a / b);
console.log("Resto da divisão:", a % b);

// Ex4
let numero = "30";
let numeroConvertido = Number(numero);
console.log("Resultado da soma:", numeroConvertido + 20);

// Ex5
let x = 10;
let y = "10";
console.log("x == y:", x == y);
console.log("x === y:", x === y);
console.log("x != y:", x != y);
console.log("x !== y:", x !== y);

// Ex6
let idadePessoa = 17;
if (idadePessoa >= 18) {
    console.log("A pessoa é maior de idade");
} else {
    console.log("A pessoa é menor de idade");
}

// Ex7
let numeroTeste = -3;
if (numeroTeste > 0) {
    console.log("Número positivo");
} else if (numeroTeste < 0) {
    console.log("Número negativo");
} else {
    console.log("O número é zero");
}

// Ex8
let nota = 6;
if (nota >= 7) {
    console.log("Aprovado");
} else if (nota >= 5 && nota < 7) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
}

// Ex9
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Ex10
let somaTotal = 0;
for (let i = 1; i <= 100; i++) {
    somaTotal += i;
}
console.log("Soma de 1 até 100:", somaTotal);

// Ex11
let contador = 5;
while (contador >= 1) {
    console.log(contador);
    contador--;
}

// Ex12
function somar(n1, n2) {
    return n1 + n2;
}
console.log("Resultado da função soma:", somar(8, 4));

// Ex13
function verificarParOuImpar(numero) {
    if (numero % 2 === 0) {
        return "Par";
    } else {
        return "Ímpar";
    }
}
console.log("O número é:", verificarParOuImpar(7));