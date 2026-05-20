function guardar() {
    const tareasGuardadas = document.getElementById('agregarTareas').value
    const tareasMarcadas = document.getElementById('marcadorTareas').value
    const opcionTarea = document.getElementById('opciones').value
    const mensajeAlerta = document.getElementById('mensaje')

    if (tareasGuardadas === "" || tareasMarcadas === "" || opcionTarea === "") {
        mensajeAlerta.textContent = 'por favor estos campos son obligatorios'
        return
    }
    mensajeAlerta.textContent = '';
    const DatosUsers = {
        tareasGuardadas: tareasGuardadas,
        tareasMarcadas:tareasMarcadas,
        opcionTarea:opcionTarea
    }

    localStorage.setItem("tarea",JSON.stringify(DatosUsers))
    console.log("¡Datos guardados en localStorage!");
}

