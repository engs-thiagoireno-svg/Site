const form = document.getElementById("formInscricao");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const newsletter = document.getElementById("newsletter").checked;

    const ingresso = document.querySelector('input[name="ingresso"]:checked');

    if(!ingresso){
        alert("Selecione o tipo de ingresso!");
        return;
    }

    let mensagem =
        "Inscrição realizada com sucesso!\n\n" +
        "Nome: " + nome +
        "\nEmail: " + email +
        "\nTelefone: " + telefone +
        "\nIngresso: " + ingresso.value +
        "\nNewsletter: " + (newsletter ? "Sim" : "Não");

    alert(mensagem);

    form.reset();
});