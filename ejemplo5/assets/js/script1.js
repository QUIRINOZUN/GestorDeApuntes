let apiKey;
// const query = 'Nature';
let query;
let perPage;
let paginaActual;
let totalPaginas;

document.addEventListener('DOMContentLoaded', () => {
    apiKey = '9R7xJEiEZIULLOuhHpoTeyzuFmb6TJxN7vHzLdFndstL0e84pMOAWx73';
    perPage = 6;
    paginaActual = 1;
    totalPaginas = 1;
    query = document.getElementById('txtConsulta').value;
});

function buscar(pagina = 1) {
    const query = document.getElementById('txtConsulta').value;
  fetch(`https://api.pexels.com/v1/search?query=${query}&per_page=${perPage}&page=${pagina}`, {
    headers: {
      Authorization: apiKey
    }
  })
    .then(res => res.json())
    .then(data => {
      totalPaginas = Math.ceil(data.total_results / perPage);
      paginaActual = pagina;
      mostrarImagenes(data.photos);
      actualizarBotones();
    })
    .catch(console.error);
}

function mostrarImagenes(fotos) {
  const resultadoDiv = document.getElementById('resultado');
  resultadoDiv.innerHTML = '';

  if (fotos.length === 0) {
    resultadoDiv.textContent = 'No se encontraron imágenes.';
    return;
  }

  fotos.forEach(photo => {
    const img = document.createElement('img');
    img.src = photo.src.medium;
    img.alt = photo.alt || 'Imagen Pexels';
    img.style.cursor = 'pointer';

    // Al hacer click, mostrar la imagen grande
    img.addEventListener('click', () => {
      abrirModal(photo.src.large2x, photo.alt);
    });

    resultadoDiv.appendChild(img);
  });
}

function actualizarBotones() {
  document.getElementById('btnAnterior').disabled = paginaActual <= 1;
  document.getElementById('btnSiguiente').disabled = paginaActual >= totalPaginas;
}

function paginaAnterior() {
  if (paginaActual > 1) {
    buscar(paginaActual - 1);
  }
}

function paginaSiguiente() {
  if (paginaActual < totalPaginas) {
    buscar(paginaActual + 1);
  }
}

// Funciones para modal
function abrirModal(src, alt) {
  const modal = document.getElementById('modal');
  const imagenGrande = document.getElementById('imagenGrande');
  imagenGrande.src = src;
  imagenGrande.alt = alt || 'Imagen ampliada';
  modal.style.display = 'flex';


  fetch(`https://api.imgbb.com/1/upload?expiration=600&key=52efcd916165cc0768f4f96c1a2c2d77&image=${src}`, {
    method: 'POST'    
  })
    .then(resp => resp.json())
    .then(datos => {
        console.log(datos.data.image.extension);
        let imgNombre = document.getElementById("imgNombre");
        imgNombre.innerText = datos.data.image.extension;
    });
}

function cerrarModal(event) {
  // Evitar que el click en la imagen cierre el modal
  if (event.target.id === 'imagenGrande') return;

//   if (event.target.id === 'cerrar') {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
//   }
}