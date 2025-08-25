document.addEventListener("DOMContentLoaded", () => {
  const googleBtn = document.querySelector(".btn.google");
  const appleBtn = document.querySelector(".btn.apple");
  const emailBtn = document.querySelector(".btn.email");

  googleBtn.addEventListener("click", () => {
    window.location.href = "/auth/google"; // Redirige a OAuth de Google
  });

  appleBtn.addEventListener("click", () => {
    window.location.href = "/auth/apple"; // Redirige a OAuth de Apple
  });

  emailBtn.addEventListener("click", () => {
    // Aquí se podría abrir un modal o redirigir a /register-email.html
    window.location.href = "/register-email.html";
  });
});
