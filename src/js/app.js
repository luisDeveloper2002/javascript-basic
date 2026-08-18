const inputTarea = document.getElementById('input-tarea');
const btnAgregar = document.getElementById('btn-agregar');
const mensajeError = document.getElementById('mensajeError');
const listaTareasEl = document.getElementById('lista-tareas');
const totalTareasEl = document.getElementById('total-tareas');

let tareas = [];
let contadorId = 0;

const validarTarea = (texto) => {
  if (texto === null || texto.trim().length === 0) {
    return false;
  }
  return true;
};

const crearTarea = (descripcion) => {
  contadorId += 1;

  const nuevaTarea = {
    id: contadorId,
    descripcion: descripcion.trim(),
    completada: false
  };

  tareas.push(nuevaTarea);
};

const renderizarTareas = () => {
  listaTareasEl.innerHTML = '';

  tareas.forEach((tarea) => {
    const li = document.createElement('li');

    li.innerHTML = `
      <span class="${tarea.completada ? 'tarea-completada' : ''}">
        ${tarea.descripcion}
      </span>
      <button class="btn-eliminar" data-id="${tarea.id}">Eliminar</button>
    `;

    listaTareasEl.appendChild(li);
  });

  const botonesEliminar = document.querySelectorAll('.btn-eliminar');
  botonesEliminar.forEach((boton) => {
    boton.addEventListener('click', (evento) => {
      const idTarea = Number(evento.target.dataset.id);
      eliminarTarea(idTarea);
    });
  });
};

const actualizarTotal = () => {
  totalTareasEl.textContent = `Total de tareas: ${tareas.length}`;
};

const eliminarTarea = (id) => {
  tareas = tareas.filter((tarea) => tarea.id !== id);
  renderizarTareas();
  actualizarTotal();
};

const mostrarError = (texto) => {
  mensajeError.textContent = texto;
};

const agregarTarea = () => {
  const valorInput = inputTarea.value;

  if (!validarTarea(valorInput)) {
    mostrarError('La tarea no puede estar vacía. Escribe una descripción.');
    return;
  }

  mostrarError('');

  crearTarea(valorInput);
  renderizarTareas();
  actualizarTotal();

  inputTarea.value = '';
  inputTarea.focus();
};

btnAgregar.addEventListener('click', agregarTarea);

inputTarea.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter') {
    agregarTarea();
  }
});

const main = () => {
  renderizarTareas();
  actualizarTotal();
};

main();
