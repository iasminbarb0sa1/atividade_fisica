const loginForm = document.getElementById('loginForm');
const registroForm = document.getElementById('registroForm');

const API_URL = "http://localhost:3000/api"; // ajuste para o seu backend

// LOGIN
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
      });

      if (res.ok) {
        window.location.href = "dashboard.html";
      } else {
        alert("Email ou senha incorretos");
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao fazer login");
    }
  });
}

// REGISTRO
if (registroForm) {
  registroForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    try {
      const res = await fetch(`${API_URL}/usuarios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email, senha })
      });

      if (res.ok) {
        alert("Conta criada com sucesso!");
        window.location.href = "index.html";
      } else {
        alert("Erro ao criar conta");
      }
    } catch (err) {
      console.error(err);
      alert("Erro ao criar conta");
    }
  });
}
