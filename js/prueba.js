function traerTareas() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Comprar", "Leer"]), 500);
  });
}

async function cargar() {
  console.log("Pidiendo tareas...");
  try {
    const tareas = await traerTareas();
    console.log("Llegaron:", tareas.length);
  } catch (error) {
    console.log("Error al cargar");
  }
}

cargar();
console.log("Esto sale antes que las tareas");

/*
const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoDescripcion = document.querySelector("#descripcion");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");
const lista = document.querySelector("#lista-tareas");

let tareas = [];

function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

async function cargarTareasIniciales() {
  try {
    const respuesta = await fetch("./datos/actividades.json");
    if (!respuesta.ok) {
      throw new Error(`Error HTTP ${respuesta.status}`);
    }
    const datos = await respuesta.json();
    if (Array.isArray(datos)) {
      tareas = datos;
    }
  } catch (error) {
    console.error("No se pudo cargar datos/tareas.json:", error);
    aviso.textContent = "No se pudieron cargar las tareas iniciales.";
  }

  renderTareas();
}

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  aviso.textContent = "";

  const titulo = campoTitulo.value.trim();
  if (!esTituloValido(titulo)) {
    aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
    return;
  }

  tareas.push({
    titulo: titulo,
    descripcion: campoDescripcion ? campoDescripcion.value.trim() : "",
    prioridad: campoPrioridad.value,
    estado: "pendiente"
  });

  renderTareas();
  campoTitulo.value = "";
  if (campoDescripcion) campoDescripcion.value = "";
});

function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];
    const li = document.createElement("li");
    li.textContent = `${tarea.titulo} (${tarea.prioridad}) `;
    li.classList.add("tarea");
    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }
    li.dataset.indice = i;

    const completar = document.createElement("button");
    completar.type = "button";
    completar.textContent = "Completar";
    completar.classList.add("completar");

    const borrar = document.createElement("button");
    borrar.type = "button";
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");

    li.append(completar, borrar);
    lista.append(li);
  }
}

lista.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li || li.dataset.indice === undefined) return;
  const indice = Number(li.dataset.indice);

  if (e.target.classList.contains("completar")) {
    tareas[indice].estado = "completada";
    renderTareas();
  }

  if (e.target.classList.contains("borrar")) {
    tareas.splice(indice, 1);
    renderTareas();
  }
});

cargarTareasIniciales();

*/

let tareas = [];
const lista = document.querySelector("#lista-tareas");
const aviso = document.querySelector("#aviso");

function render() {
  lista.innerHTML = "";
  for (const t of tareas) {
    const li = document.createElement("li");
    li.textContent = t.titulo;
    lista.append(li);
  }
}

async function cargarTareas() {
  try {
    const res = await fetch("datos/actividades.json");
    if (!res.ok) throw new Error("fallo");
    tareas = await res.json();
    render();
  } catch (error) {
    aviso.textContent = "No se pudieron cargar. Recarga.";
  }
}

cargarTareas();
