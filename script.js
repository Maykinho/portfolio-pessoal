// Mostra / esconde o e-mail de contato
const botao = document.getElementById("btn-contato");
const email = document.getElementById("email");

botao.addEventListener("click", () => {
  const escondido = email.hidden;
  email.hidden = !escondido;
  botao.textContent = escondido ? "Esconder e-mail" : "Mostrar e-mail";
});
