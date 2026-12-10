
const senhas = {
    ester: "cavalolindaobombado",
    pj: "senhaboladonacavalesca",
    marcely: "risadasaleatorias",
    rany: "baixinhoseperigosos",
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