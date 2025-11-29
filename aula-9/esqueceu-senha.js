window.onload = function (e) {

    var txtEmail = document.getElementById("txtEmail");
    txtEmail.focus();

    form.onsubmit = function (e) {
        e.preventDefault();

        var email = txtEmail.value;

        if (email == "") {

            var mensagem = "E-mail obrigatório."

            exibirMensagemDeErro(mensagem);
        }
        else {
            esqueceuSenha(email);
        }
      }
  };


function esqueceuSenha(email) {
    var data = JSON.stringify({
        "email": "email"
    });

    var xhr = new XMLHttpRequest();
    xhr.withCredentials = true;

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {

            var result = JSON.parse(this.responseText);

            if (result.Sucesso) {
                "E-mail enviado com sucesso!";
            }
            else {
                exibirMensagemDeErro(result.Mensagem);
            }
        }
    });

    xhr.open("POST", "https://localhost:7193/api/usuario/esqueceuSenha");
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.send(data);
}

function exibirMensagemDeErro(mensagem) {

    var spnErro = document.getElementById("spnErro");
    spnErro.innerText = mensagem;
    spnErro.style.display = "block";

    setTimeout(function () {
        spnErro.style.display = "none";
    }, 5000);
}

