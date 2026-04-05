function verificarVelocidade(){
    let velocidadePermitida = Number(document.getElementById("velocidadePermitida").value);
    let velocidadeCondutor =Number(document.getElementById("velocidadeCondutor").value);
    let Situacao= document.getElementById("Situacao");
    if (velocidadeCondutor <= velocidadePermitida) {
        Situacao.textContent = "Sem Multa"
    } else if (velocidadeCondutor <= velocidadePermitida * 1.2) {
        Situacao.textContent = "Multa Leve"
    } else {
        Situacao.textContent = "Multa Grave"
    }       
}
let situacao = document.getElementById("Situacao").addEventListener("click",   verificarVelocidade)

