function entrarPagina() {
    var nome_Usuario, nome_Senha;

    var nome_Usuario = document.getElementById('inpUsuario').value;
    var nome_Senha = document.getElementById('inpSenha').value;
    
    if (nome_Usuario ==="Gustavo" && nome_Senha === "1234") {
        alert("Usuario logado com sucesso!");
        window.location.href ="cartaoBH.html";
    
    } else {
        alert("Usuario e/ou senha incorretos.tente novamente");
    }
}