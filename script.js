
const senhas = {
    ester: "cavalolindaobombado",
    pj: "senha_pj",
    marcely: "senha_marcely",
    rany: "senha_rany"
};

function acessarCarta(pessoa) {
    const senhaDigitada = prompt("Digite sua senha:");

    if (senhaDigitada === null) return;

    if (senhas[pessoa] === senhaDigitada) {
        sessionStorage.setItem("carta_autorizada", pessoa);

        window.location.assign("./cartas/" + pessoa + ".html");
    } else {
        alert("Senha incorreta!");
    }
}