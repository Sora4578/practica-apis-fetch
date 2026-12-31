const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");

async function enviarPublicacion(evento) {
  evento.preventDefault(); // evita que la página se recargue

  mensaje.textContent = "Enviando...";

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: titulo.value,
        body:texto.value,
        userId: 1
      })
    });

    if (!res.ok) {
      throw new Error(`Error ${res.status}`);
    }

    const creado = await res.json();

    // Muestra en pantalla lo que respondió la API:
    // el id nuevo, el título y el texto
    resultado.innerHTML = `
  <h2>Publicación #${creado.id}</h2>
  <p><strong>${creado.title}</strong></p>
  <p>${creado.body}</p>
`;;
    mensaje.textContent = "Publicación creada";
    formulario.reset();
  } catch (error) {
    mensaje.textContent = "Error: " + error.message;
  }
}

formulario.addEventListener("submit", enviarPublicacion);