// login.js
document.addEventListener("DOMContentLoaded", () => {
  const googleBtn = document.querySelector(".btn.google");
  const appleBtn = document.querySelector(".btn.apple");
  const emailBtn = document.querySelector(".btn.email");

  googleBtn.addEventListener("click", () => {
    // Redirigir a autenticación de Google
    window.location.href = "/auth/google";
  });

  appleBtn.addEventListener("click", () => {
    // Redirigir a autenticación de Apple
    window.location.href = "/auth/apple";
  });

  emailBtn.addEventListener("click", () => {
    // Mostrar un formulario modal de email/contraseña o redirigir a otra vista
    window.location.href = "/login-email.html";
  });
});
