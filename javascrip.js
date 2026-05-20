let personagem;
let obra = [];
let tipo = [];

while (true) {
    personagem = prompt("Digite o nome do personagem:");
    if (personagem.trim() == ""){
 alert ("Nome Inválido!");
    }else{
        break;
    }
   
}

while (true) {
    obra = prompt("Digite o nome da obra:");
    if (obra.trim() == ""){
 alert ("Nome Inválido!");
    }else{
        break;
    }
   
}

while (true) {
    tipo = prompt("Digite o tipo:");
    if (tipo.trim() == ""){
 alert ("Nome Inválido!");
    }else{
        break;
    }
}
alert("personagem:" + personagem + "\nobra:" + obra + "\ntipo:" + tipo);