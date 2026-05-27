let produtos = [];
let soma = 0;
let preco
for (let i = 0; i < 5; i++) {
        let nome;

        while(true){
            nome = prompt("Digite o nome do produto:");

            //trim remove os espaços das variável
            if (nome.trim() == "") {
                alert("Nome inválido!");
                
            }else{
                break; // Vai "brecar" o looping
            }
        }

    while(true){
        preco = Number(prompt("Digite o preço do produto:"));

        if (isNaN(preco)) {
            alert("Você não digitou um número!");

        }else{
            break;
        }

      
    }
  soma = soma + preco
    produtos[i] = {
        nomeProduto: nome,
        precoProduto: preco,
        somaProduto: soma,

        
    }
    
}
// \n quebra de linha no alert!
let mensagem = "=== PRODUTOS ===\n\n";

for (let i = 0; i < produtos.length; i++) {
    mensagem += "Produto: " + produtos[i].nomeProduto + "\n";
    mensagem += "Preço: " + produtos[i].precoProduto     + "\n";
    mensagem +=  "soma dos produtos é:"  + produtos[i].somaProduto + "\n";
    mensagem += "-------------------\n";

}
alert(mensagem);
