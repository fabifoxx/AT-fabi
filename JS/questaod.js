function verificarLados() {
    let ladoA = Number(document.getElementById("ladoA").value);
    let ladoB = Number(document.getElementById("ladoB").value);
    let ladoC = Number(document.getElementById("ladoC").value); 

    let lados = document.getElementById("lados");
    let tipo = document.getElementById("tipo");

    // validação básica
    if (ladoA <= 0 || ladoB <= 0 || ladoC <= 0) {
        lados.textContent = "Lados inválidos";
        tipo.textContent = "";
        return;
    }

    // regra do triângulo
    if (ladoA + ladoB <= ladoC || 
        ladoA + ladoC <= ladoB || 
        ladoB + ladoC <= ladoA) {
        lados.textContent = "Não forma um triângulo";
        tipo.textContent = "";
        return;
    }

    // classificação
    if (ladoA === ladoB && ladoB === ladoC) {              
        lados.textContent = "Lados podem formar um triângulo equilátero";
        tipo.textContent = "Tipo: Equilátero";
    } else if (ladoA === ladoB || ladoB === ladoC || ladoA === ladoC) {
        lados.textContent = "Lados podem formar um triângulo isósceles";
        tipo.textContent = "Tipo:  Isósceles";
    } else {
        lados.textContent = "Lados podem formar um triângulo escaleno";
        tipo.textContent = "Tipo: Escaleno";
    }   
}

document.getElementById("verificar").addEventListener("click", verificarLados);
