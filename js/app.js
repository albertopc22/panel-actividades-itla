// Lista de tareas: es un arreglo de objetos
/*
const tareas = [
    {titulo: "Comprar cafe", prioridad: "alta", estado: "pendiente"},
    {titulo: "Leer", prioridad: "baja", estado: "completada"}
];

// ¿Es válido el título? (entre 3 y 80 caracteres)
function esTituloValido(titulo) {
    return titulo.length >= 3 && titulo.length <= 80;
};

// Crear una tarea solo si el título es válido. Devuelve true o false.
function crearTarea(titulo, prioridad) {
    if (!esTituloValido(titulo)) {
        console.log("Titulo no valido");
        return false;
    }

    tareas.push({titulo: titulo, prioridad: prioridad, estado: "pendiente"});
    return true;
}

// Contar las pendientes
function contarPendientes() {
  return tareas.filter(t => t.estado === "pendiente").length;
}

// Listar todas en la consola
function listar() {
    for(const t of tareas) {
        console.log(`${t.titulo}, ${t.prioridad}, ${t.estado}`);
    }
}


const titulo = document.querySelector("h1");
console.log(titulo.textContent); 

const tareas = document.querySelectorAll(".tarea");
console.log("Tareas:", tareas.length);

for (const t of tareas) {
    const hecha = t.classList.contains("hecha");
    console.log(t.textContent, hecha ? "(hecha)" : "");
} 

const tirulo = document.querySelector("h2");
tirulo.textContent = "Mi lista de Tarea";

const primera = document.querySelector(".tarea");
primera.classList.toggle("hecha");

const li = document.createElement("li");
li.textContent = "Preparar informe";
li.classList.add("tarea");

const Lista = document.querySelector("#lista-tareas");
Lista.append(li); 

const tareas = [
    { titulo: "Comprar Cafe", estado: "pendiente"},
    { titulo: "Leer", estado: "completada"}
];

const lista = document.querySelector("#lista-tareas");

function renderTareas() {
    lista.innerHTML = "";
    for (const tarea of tareas) {
        const li = document.createElement("li");
        li.textContent = tarea.titulo;
        lista.append(li);
    }
}

renderTareas(); 


const tareas = [
    { titulo: "Comprar cafe", prioridad: "alta", estado: "pendiente" },
    { titulo: "Leer", prioridad: "baja", estado: "completada"}
];

const lista = document.querySelector("#lista-tareas");

function renderTareas() {
    lista.innerHTML = "";

    if (tareas.length === 0) {
        lista.innerHTML = "<li>No hay tareas. Crea la primera.</li>";
        return;
    }

    for (const tarea of tareas) {
        const li = document.createElement("li");
        li.textContent = `${tarea.titulo} (${tarea.prioridad})`;
        li.classList.add("tarea");
        if (tarea.estado === "completada") {
            li.classList.add("hecha");
        }

        lista.append(li);
    }
}

renderTareas(); 

const tareas = [ {titulo: "Comprar Cafe"} ];
const lista = document.querySelector("#lista-tareas");
const boton = document.querySelector("#crear");

function render() {
    lista.innerHTML = "";
    for (const t of tareas) {
        const li = document.createElement("li");
        li.textContent = t.titulo;
        lista.append(li);
    }

    boton.addEventListener("click", () => {
        tareas.push({ titulo: "Nueva tarea" });
        render();
    });
}

render();  

const tareas = [
    {titulo: "Comprar cafe"},
    {titulo: "Leer"}
];

const lista = document.querySelector("#lista-tarea");
function render() {
    lista.innerHTML = "";
    for (const t of tareas) {
        const li = document.createElement("li");
        li.textContent = t.titulo + " ";
        const b = document.createElement("button");
        b.textContent = "borrar";
        b.classList.add("borrar");
        li.append(b);
        lista.append(li);
    }
}

lista.addEventListener("click", (e) => {
    if (e.target.classList.contains("borrar")) {
        e.target.closest("li").remove();
    }
});

render();  

const tareas = [];
const lista = document.querySelector("#lista-tareas");
const form = document.querySelector("#form-tarea");
const campo = document.querySelector("#titulo");
const aviso = document.querySelector("#aviso");
function render() {
  lista.innerHTML = "";
  for (const t of tareas) {
    const li = document.createElement("li");
    li.textContent = t.titulo;
    lista.append(li);
  }
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = campo.value.trim();
  if (titulo.length < 3 || titulo.length > 80) {
    aviso.textContent = "Entre 3 y 80 caracteres.";
    return;
  }
  aviso.textContent = "";
  tareas.push({ titulo, estado: "pendiente" });
  render();
  campo.value = "";
}); 

original

const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  aviso.textContent = "";

  const titulo = campoTitulo.value.trim();
  if (!esTituloValido(titulo)) {
    aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
    return;
  }

  tareas.push({ titulo: titulo, prioridad: campoPrioridad.value, estado: "pendiente" });
  renderTareas();
  campoTitulo.value = "";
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
    completar.textContent = "Completar";
    completar.classList.add("completar");

    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");

    li.append(completar, borrar);
    lista.append(li);
  }
}

const lista = document.querySelector("#lista-tareas");

lista.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const indice = Number(li.dataset.indice);

  if (e.target.classList.contains("completar")) {
    tareas[indice].estado = "completada";
    renderTareas();
  }

  if (e.target.classList.contains("borrar")) {
    tareas.splice(indice, 1);   // quita una tarea del arreglo
    renderTareas();
  }
});

*/

const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");
const lista = document.querySelector("#lista-tareas");

let tareas = [];

function esTituloValido(titulo) {
  return titulo.length >= 3 && titulo.length <= 80;
}

async function cargarTareas() {
  try {
    const respuesta = await fetch("datos/actividades.json");
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar");
    }
    tareas = await respuesta.json();
    renderTareas();
  } catch (error) {
    aviso.textContent = "No se pudieron cargar las tareas. Intenta recargar.";
  }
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
    prioridad: campoPrioridad.value,
    estado: "pendiente"
  });

  renderTareas();
  campoTitulo.value = "";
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

cargarTareas();