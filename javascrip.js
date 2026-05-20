let numeros = [];

for (let i = 0; i < 5; i++) {

    while (true) {
        numeros[i]= Number(prompt("Digite um número:"));

    if (isNaN(numeros[i])) {
        alert("Você não digitou um número")
    }else{
        break;
    } 
}
} let mensagem = "=== NUMEROS === \n";

for (let i = 0; i < numeros.length; i++) {
mensagem += "números....." + numeros[i] + "\n";

}
alert(mensagem)