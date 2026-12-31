const numero = document.getElementById("numero");
const boton = document.getElementById("buscar");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");

async function buscarPublicacion() {
  const id = numero.value;

  if (id === "") {
    mensaje.textContent = "Escribe un número primero";
    return;
  }

  mensaje.textContent = "Buscando...";
  resultado.innerHTML = "";

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

    // Si el estado es 404, mostramos un mensaje amable
    if (res.status === 404) {
      mensaje.textContent = "No encontramos una publicación con ese número";
      return;
    }

    // Cualquier otro error
    if (!res.ok) {
      throw new Error(`Error ${res.status}`);
    }

    const post = await res.json();

    mensaje.textContent = "";
        resultado.innerHTML = `
  <h2>Publicación #${post.id}</h2>
  <p><strong>${post.title}</strong></p>
  <p>${post.body}</p>
`;;;
  } catch (error) {
    mensaje.textContent = "Algo salió mal: " + error.message;
  }
}

boton.addEventListener("click", buscarPublicacion);