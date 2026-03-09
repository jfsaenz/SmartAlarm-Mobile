$(document).ready(function () {
  loadScreen("bienvenida");
});

/* Bienvenida */
$(document).on("click", "#btn-revisar-alarmas", function () {
  loadScreen("lista");
});

$(document).on("click", "#btn-revisar-dia", function () {
  loadScreen("historial");
});

$(document).on("click", "#btn-configuraciones", function () {
  loadScreen("configuraciones");
});

/* Lista */
$(document).on("click", "#btn-fab-crear", function () {
  loadScreen("tipo");
});

$(document).on("click", "#btn-volver-bienvenida", function () {
  loadScreen("bienvenida");
});

/* Tipo */
$(document).on("click", "#btn-tipo-despertar", function () {
  loadScreen("despertar");
});

$(document).on("click", "#btn-tipo-medicamentos", function () {
  loadScreen("medicamentos");
});

$(document).on("click", "#btn-tipo-reuniones", function () {
  loadScreen("reuniones");
});

$(document).on("click", "#btn-volver-lista", function () {
  loadScreen("lista");
});

/* Forms */
$(document).on("click", "#btn-guardar-despertar", function () {
  loadScreen("lista");
});

$(document).on("click", "#btn-guardar-medicamentos", function () {
  loadScreen("lista");
});

$(document).on("click", "#btn-guardar-reuniones", function () {
  loadScreen("lista");
});

$(document).on("click", "#btn-simular-alarma", function () {
  loadScreen("alarma");
});

/* Alarma sonando */
$(document).on("click", "#btn-confirmar-accion", function () {
  loadScreen("confirmacion");
});

$(document).on("click", "#btn-posponer", function () {
  loadScreen("historial");
});

/* Confirmación */
$(document).on("click", "#btn-volver-historial", function () {
  loadScreen("historial");
});

/* Historial */
$(document).on("click", "#btn-volver-home", function () {
  loadScreen("bienvenida");
});

$(document).on("click", "#btn-sigue-asi", function () {
  loadScreen("bienvenida");
});

/* Configuraciones placeholder */
$(document).on("click", "#btn-volver-config", function () {
  loadScreen("bienvenida");
});