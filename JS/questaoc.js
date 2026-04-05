function calcularDeposito(){
    let valor = parseFloat(document.getElementById("valor").value);
    let tempo;
    let troco;

    if (valor < 1) {
        document.getElementById("tempo").textContent = "Valor insuficiente";
        document.getElementById("troco").textContent = "";
        return;
    } else if (valor < 1.75) {
        tempo = 30;
        troco = valor - 1;
    } else if (valor < 3) {
        tempo = 60;
        troco = valor - 1.75;
    } else {
        tempo = 120;
        troco = valor - 3;
    }

    document.getElementById("tempo").textContent = "Tempo: " + tempo + " min";
    document.getElementById("troco").textContent = "Troco: R$ " + troco.toFixed(2);
}

