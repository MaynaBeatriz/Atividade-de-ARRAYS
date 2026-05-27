let soma = 0;

for (let i = 0; i <= 5; i++) {
    let nome = prompt("Digite o produto:");
    let preco = Number(prompt("Digite o preço do produto:"));

    soma += preco;
    
}
alert("O valor total dos produtos é $" + soma);