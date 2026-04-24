document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const cadastroForm = document.getElementById("cadastroForm");

  // LOGIN
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const user = document.getElementById("username").value.trim();
      const pass = document.getElementById("password").value.trim();
      const message = document.getElementById("message");

      const savedUser = localStorage.getItem("usuario");
      const savedPass = localStorage.getItem("senha");

      if (user === savedUser && pass === savedPass) {
        message.style.color = "green";
        message.textContent = "Login realizado com sucesso!";

        setTimeout(() => {
          window.location.href = "home.html";
        }, 1000);
      } else {
        message.style.color = "red";
        message.textContent = "Usuário ou senha inválidos.";
      }
    });
  }

  // CADASTRO
  if (cadastroForm) {
    cadastroForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const novoUsuario = document.getElementById("novoUsuario").value.trim();
      const novaSenha = document.getElementById("novaSenha").value.trim();
      const cadastroMessage = document.getElementById("cadastroMessage");

      if (novoUsuario === "" || novaSenha === "") {
        cadastroMessage.style.color = "red";
        cadastroMessage.textContent = "Preencha todos os campos.";
        return;
      }

      localStorage.setItem("usuario", novoUsuario);
      localStorage.setItem("senha", novaSenha);

      cadastroMessage.style.color = "green";
      cadastroMessage.textContent = "Cadastro realizado com sucesso!";

      setTimeout(() => {
        window.location.href = "login.html";
      }, 1000);
    });
  }
});
