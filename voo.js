
const prompt = require("prompt-sync")();

// Regiões
let encerrar = "não";

while (encerrar != "sim") {

    console.log("Bem vindo ao sistema de cotação de viagens aéreas ASAS");
    console.log("------------------------------------------------------");

    console.log("Digite 1 para Norte");
    console.log("Digite 2 para Sul");
    console.log("Digite 3 para Ásia");
    console.log("Digite 4 para Europa");
    console.log("Digite 5 para África");
    console.log("------------------------------------------------------");

    let regiao = prompt("Qual a região do destino? ");

    console.log("------------------------------------------------------");

    // Classes
    console.log("Digite 1 para classe econômica");
    console.log("Digite 2 para classe executiva");
    console.log("------------------------------------------------------");

    let classe = prompt("Qual a classe do voo? ");

    // Passageiros
    let adult = Number(prompt("Quantos adultos irão participar da viagem? "));
    let cria = Number(prompt("Quantas crianças irão participar da viagem? "));

    let Vadult = 0;
    let Vcria = 0;
    let nomeRegiao = "";
    let nomeClasse = "";

    // Norte
    if (regiao == "1" && classe == "1") {
        Vadult = adult * 2500;
        Vcria = cria * 2400;
        nomeRegiao = "Norte";
        nomeClasse = "Econômica";

    } else if (regiao == "1" && classe == "2") {
        Vadult = adult * (3500 * 1.20);
        Vcria = cria * (3400 * 1.10);
        nomeRegiao = "Norte";
        nomeClasse = "Executiva";

    // Sul
    } else if (regiao == "2" && classe == "1") {
        Vadult = adult * 2200;
        Vcria = cria * 2200;
        nomeRegiao = "Sul";
        nomeClasse = "Econômica";

    } else if (regiao == "2" && classe == "2") {
        Vadult = adult * 3400;
        Vcria = cria * 3400;
        nomeRegiao = "Sul";
        nomeClasse = "Executiva";

    // Ásia
    } else if (regiao == "3" && classe == "1") {
        Vadult = adult * 4600;
        Vcria = cria * 4600;
        nomeRegiao = "Ásia";
        nomeClasse = "Econômica";

    } else if (regiao == "3" && classe == "2") {
        Vadult = adult * 5000;
        Vcria = cria * 5000;
        nomeRegiao = "Ásia";
        nomeClasse = "Executiva";

    // Europa
    } else if (regiao == "4" && classe == "1") {
        Vadult = adult * 5800;
        Vcria = cria * 5800;
        nomeRegiao = "Europa";
        nomeClasse = "Econômica";

    } else if (regiao == "4" && classe == "2") {
        Vadult = adult * 6300;
        Vcria = cria * 6300;
        nomeRegiao = "Europa";
        nomeClasse = "Executiva";

    // África
    } else if (regiao == "5" && classe == "1") {
        Vadult = adult * 4200;
        Vcria = cria * 4200;
        nomeRegiao = "África";
        nomeClasse = "Econômica";

    } else if (regiao == "5" && classe == "2") {
        Vadult = adult * 5900;
        Vcria = cria * 5900;
        nomeRegiao = "África";
        nomeClasse = "Executiva";

    } else {
        console.log("Opção inválida!");
    }

    if (nomeRegiao != "") {
        console.log("------------------------------------------------------");
        console.log("RESUMO DA COTAÇÃO");
        console.log("------------------------------------------------------");
        console.log("Valor total da viagem: R$", Vadult + Vcria);
        console.log("Região escolhida:", nomeRegiao);
        console.log("Classe escolhida:", nomeClasse);
        console.log("Número de adultos:", adult);
        console.log("Número de crianças:", cria);
        console.log("------------------------------------------------------");
    }

    encerrar = prompt("Deseja encerrar? ");
}
