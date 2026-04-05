function verificar() {
    let numero = Number(document.getElementById("numero").value);
    let resposta = document.getElementById("Resposta");
    
    if (numero % 2 === 0) {
        resposta.textContent = "Resposta: "+numero+" é par.";
    } else {
        resposta.textContent = "Resposta: "+numero+" é ímpar.";
    }
}
document.getElementById("resposta").addEventListener("click", verificar);