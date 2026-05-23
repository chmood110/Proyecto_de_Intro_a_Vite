import "./style.css";

let numeroSecreto = generarNumero();
let contadorIntentos = 0;

const inputNumero =
  document.getElementById("numero");

const botonAdivinar =
  document.getElementById("adivinar");

const botonReiniciar =
  document.getElementById("reiniciar");

const mensaje =
  document.getElementById("mensaje");

const intentos =
  document.getElementById("intentos");

function generarNumero() {
  return Math.floor(Math.random() * 100) + 1;
}

botonAdivinar.addEventListener("click", () => {

  const numeroJugador =
    parseInt(inputNumero.value);

  if (
    isNaN(numeroJugador) ||
    numeroJugador < 1 ||
    numeroJugador > 100
  ) {

    mensaje.textContent =
      "Ingresa un número válido entre 1 y 100.";

    return;
  }

  contadorIntentos++;

  if (numeroJugador === numeroSecreto) {

    mensaje.textContent =
      "Felicidades, adivinaste el número.";

  } else if (numeroJugador < numeroSecreto) {

    mensaje.textContent =
      "El número secreto es más alto.";

  } else {

    mensaje.textContent =
      "El número secreto es más bajo.";
  }

  intentos.textContent =
    `Intentos realizados: ${contadorIntentos}`;
});

botonReiniciar.addEventListener("click", () => {

  numeroSecreto = generarNumero();

  contadorIntentos = 0;

  inputNumero.value = "";

  mensaje.textContent =
    "Juego reiniciado.";

  intentos.textContent = "";
});