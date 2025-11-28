function inserirTitulo() {
    let inputValor = document.getElementById("txt-titulo").value;
    
    let tituloH1 = document.getElementById("titulo");

    tituloH1.innerText = inputValor;

    tituloH1.style.color = 'blue';
}