function validarFormulario() {
    let nome = document.getElementById("nome").value;
    let cpf = document.getElementById("cpf").value;
    let mensagemElemento = document.getElementById("mensagem");

    mensagemElemento.innerText = "";
    
    if (nome === "" || cpf === "") {
        mensagemElemento.innerText = "Os campos Nome e CPF são obrigatórios.";
        mensagemElemento.style.color = "red";
        return; // Para a execução da função aqui
    }

    const regexCpf = /^\d{3}\.\d{3}\.\d{3}\-\d{2}$/;

    if (!regexCpf.test(cpf)) {
        mensagemElemento.innerText = "CPF inválido! Use o formato 000.000.000-00.";
        mensagemElemento.style.color = "red";
    } else {
        mensagemElemento.innerText = "Cadastro validado com sucesso!";
        mensagemElemento.style.color = "green";
    }
}