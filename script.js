function mostrarSecao(id){

    let secoes = document.querySelectorAll(".secao");

    secoes.forEach(function(secao){
        secao.classList.remove("ativa");
    });

    document.getElementById(id).classList.add("ativa");
}

function irParaSecao(id){

    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });

}

const formulario = document.getElementById("formContato");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const erroNome = document.getElementById("erroNome");
    const erroEmail = document.getElementById("erroEmail");
    const erroMensagem = document.getElementById("erroMensagem");

    erroNome.textContent = "";
    erroEmail.textContent = "";
    erroMensagem.textContent = "";

    let valido = true;

    // Nome
    const regexNome = /^[A-Za-zÀ-ÿ\s]+$/;

    if(nome === ""){
        erroNome.textContent = "Digite seu nome.";
        valido = false;
    }
    else if(!regexNome.test(nome)){
        erroNome.textContent = "O nome deve conter apenas letras.";
        valido = false;
    }

    // Email
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email === ""){
        erroEmail.textContent = "Digite seu e-mail.";
        valido = false;
    }
    else if(!regexEmail.test(email)){
        erroEmail.textContent = "Formato de e-mail inválido.";
        valido = false;
    }

    // Mensagem
    if(mensagem === ""){
        erroMensagem.textContent = "Digite uma mensagem.";
        valido = false;
    }

    // Tudo certo
    if(valido){

    alert(
        "Mensagem enviada com sucesso!\n\n" +
        "Obrigado pelo contato. Retornarei em breve."
    );

    formulario.reset();

    document.getElementById("home").scrollIntoView({
    behavior: "smooth"
});

mostrarSecao("home");
    
}

});

function alternarTema(){

    document.body.classList.toggle("tema-claro");

    const botao = document.getElementById("temaBtn");

    if(document.body.classList.contains("tema-claro")){
        botao.textContent = "🌙";
    }
    else{
        botao.textContent = "☀️";
    }

}