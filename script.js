// Escucha el evento "submit" del formulario con id "formReserva"
document.getElementById("formReserva").addEventListener("submit", function (e) {
  e.preventDefault(); // Evita que el formulario recargue la página (comportamiento por defecto)

  // ====== 1) Captura de valores desde el DOM ======
  const nombre = document.getElementById("nombre").value.trim(); // Toma el nombre y quita espacios extra
  const cantidad = parseInt(document.getElementById("cantidad").value, 10); // Convierte la cantidad a entero base 10
  const tipoEntrada = document.getElementById("tipo").value; // Obtiene el value del option seleccionado (precio como string)
  const codigo = document.getElementById("codigo").value.trim(); // Código de descuento sin espacios

  // Referencias a los contenedores donde vamos a escribir mensajes
  const alertDiv = document.getElementById("alert"); // Div para alertas de error/éxito
  const resultadoDiv = document.getElementById("resultado"); // Div para el total a pagar

  // ====== 2) Limpieza de mensajes previos ======
  alertDiv.innerHTML = "";    // Borra cualquier alerta mostrada anteriormente
  resultadoDiv.innerHTML = ""; // Borra el resultado anterior, si lo hubiera

  // ====== 3) Validaciones requeridas ======
  // Regla: nombre no puede estar vacío
  if (nombre === "") { // Comprueba que el string no esté vacío
    alertDiv.innerHTML = `<div class="alert-error">⚠️ El nombre no puede estar vacío.</div>`; // Muestra error legible
    return; // Detiene la ejecución para que el usuario corrija
  }

  // Regla: cantidad debe ser un número válido y mayor a 1 (es decir, 2 o más)
  if (isNaN(cantidad) || cantidad <= 1) { // Valida que sea número y que cumpla la regla (> 1)
    alertDiv.innerHTML = `<div class="alert-error">⚠️ La cantidad debe ser un número válido y mayor a 1.</div>`; // Muestra error
    return; // Detiene la ejecución
  }

  // Regla: debe seleccionarse un tipo de entrada
  if (tipoEntrada === "") { // Si no eligió ninguna opción
    alertDiv.innerHTML = `<div class="alert-error">⚠️ Debes seleccionar un tipo de entrada.</div>`; // Muestra error
    return; // Detiene la ejecución
  }

  // ====== 4) Cálculo del total ======
  // Convertimos el value del select (string) a número para poder multiplicar
  let precioUnitario = parseFloat(tipoEntrada); // Precio por entrada según opción elegida
  let total = precioUnitario * cantidad; // Total antes de descuento (precio x cantidad)

  // ====== 5) Aplicación de descuento opcional ======
  // Si el usuario ingresó "FILM10" (insensible a mayúsculas/minúsculas), aplica 10%
  if (codigo.toUpperCase() === "FILM10") { // Normaliza a mayúsculas y compara
    total = total * 0.9; // Aplica 10% de descuento multiplicando por 0.9
  }

  // ====== 6) Impresión de resultados en la UI ======
  alertDiv.innerHTML = `<div class="alert-success">✅ Reserva exitosa</div>`; // Mensaje de confirmación
  // Muestra el total con dos decimales y detalla cantidad y nombre
  resultadoDiv.innerHTML = `Hola <strong>${nombre}</strong>, tu total a pagar es <strong>$${total.toFixed(2)}</strong> por ${cantidad} entradas.`; // Resultado final
}); // Fin del listener del submit
