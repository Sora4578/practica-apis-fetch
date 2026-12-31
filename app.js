const lista = document.getElementById("lista");
const mensaje = document.getElementById("mensaje");

async function cargarPublicaciones() {
  mensaje.textContent = "Cargando...";

  try {
    // _limit=5 es un parámetro que pide solo 10 resultados
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");

    if (!res.ok) {
      throw new Error(`Error ${res.status}`);
    }

    const posts = await res.json();

    // map convierte cada post en un <li>, y join los une en un solo texto
    lista.innerHTML = posts
      .map(post => `<li> ${post.id} ${post.title}</li>`)
      .join("");

    mensaje.textContent = "";
  } catch (error) {
    mensaje.textContent = "No se pudieron cargar las publicaciones: " + error.message;
  }
}

cargarPublicaciones();