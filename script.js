var nome_Usuario, Senha_Usuario;

var nome_Usuario = document.getElementById('inpUsuario').value;
var Senha_Usuario = document.getElementById('inpSenha').value;

if (nome_Usuario ==="Gustavo" && Senha_Usuario === "1234") {
    alert("Usuario logado com sucesso!");
    window.location.href ="cartaoBH.html";

} else {
    alert("Usuario e/ou senha incorretos.tente novamente");
}