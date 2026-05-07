// Array para guardar todos los contactos en la memoria
let contactos = [];

// Escuchar el clic en el botón de agregar
document.getElementById("btn-agregar").addEventListener("click", function() {
    // 1. Obtener los valores de las cajas de texto
    let nombre = document.getElementById("nombre").value;
    let telefono = document.getElementById("telefono").value;
    let correo = document.getElementById("correo").value;
    let mensaje = document.getElementById("mensaje");

    // 2. Validar que no haya campos vacíos
    if (nombre === "" || telefono === "" || correo === "") {
        mensaje.innerText = "Error: Todos los campos son obligatorios.";
        mensaje.style.color = "red";
        return; // Detiene la función si hay error
    }

    // 3. Crear el objeto contacto
    let nuevoContacto = {
        nombre: nombre,
        telefono: telefono,
        correo: correo
    };

    // 4. Agregar a nuestra lista (array)
    contactos.push(nuevoContacto);

    // 5. Mostrar éxito y limpiar las cajas
    mensaje.innerText = "¡Contacto guardado con éxito!";
    mensaje.style.color = "green";
    
    document.getElementById("nombre").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("correo").value = "";
    // NUEVA LÍNEA: Llamamos a la función para que actualice la vista
    actualizarLista();
});
// Función para dibujar la lista en la pantalla
function actualizarLista() {
    let divLista = document.getElementById("lista-contactos");
    divLista.innerHTML = ""; // Limpiamos la lista antes de volver a dibujarla

    // Recorremos nuestra memoria (el array)
    for (let i = 0; i < contactos.length; i++) {
        let contacto = contactos[i];
        
        // Creamos la "tarjetita" para cada contacto
        divLista.innerHTML += `
            <div class="contacto-item">
                <strong>${contacto.nombre}</strong><br>
                📞 ${contacto.telefono} <br>
                ✉️ ${contacto.correo}
            </div>
        `;
    }
}