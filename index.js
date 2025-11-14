const prompt = require("prompt-sync")();
let nota, media=0,controle=0;
const quantidadeNotas = 4;

while (controle<quantidadeNotas) {
    do {
        nota = Number(prompt("Informe a nota: "));
        if (nota < 0 || nota >10) {
            console.log("A nota tem que ser entre 0 e 10");
        }
    } while (nota < 0 || nota >10);
    
    media = media + nota;
    controle++;
}

media= media/4;

console.log("A media é: "+media);


if(media > 5 || media >7){

}