const senhaBanco = "123456";
const senhaDigitada = "123456";

function validarSenha(senhaBanco, senhaDigitada) {
    if (senhaBanco === senhaDigitada) {
        console.log("Acesso permitido");
    } else {
        console.log("Acesso negado");
    }
}

validarSenha(senhaBanco, senhaDigitada);