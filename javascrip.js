function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email === "admin" && password === "123") {
    alert("Login com sucesso");
    window.location.href = "../PainelADMIN/PainelADMIN.html";
  } else {
    alert("Dados incorretos");
  }
}
