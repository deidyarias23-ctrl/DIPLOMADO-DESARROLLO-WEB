const form = document.getElementById("formRegistro");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;
  const mensaje = document.getElementById("mensaje").value;

  // Guardar en LocalStorage (Insertar)
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  usuarios.push({ nombre, email, mensaje });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));

  resultado.innerHTML = "<p>Usuario registrado correctamente ✅</p>";
});

// Leer registros
function mostrarUsuarios(){
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  resultado.innerHTML = "<h3>Usuarios registrados:</h3>";
  usuarios.forEach(u => {
    resultado.innerHTML += `<p>${u.nombre} - ${u.email}</p>`;
  });
}

mostrarUsuarios();