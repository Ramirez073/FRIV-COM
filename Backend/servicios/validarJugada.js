
const damasMotor = require("../motores/damasMotor");
// const memoriaMotor = require("../motores/memoriaMotor"); 
const motores = {
  damas: damasMotor,
  // memoria: memoriaMotor,
};
//Recibre tipoJuego=String, tableroActual=matriz,jugada= objeto con coordenas origen y destino ,turno= entero ya sea 1 o 2,que representa jugador 1 o 2
function validarYEjecutarJugada(tipoJuego, tableroActual, jugada, turno) {
  // Buscamos al especialista de ese juego en nuestro diccionario
  const motor = motores[tipoJuego];

  // Si pidieron un juego que no existe en nuestro diccionario, avisamos del error
  if (!motor) {
    return {
      valida: false,
      mensaje: `El juego '${tipoJuego}' no está disponible en el salón.`,
    };
  }
  // Le pasamos el tablero actual, el movimiento y el turno al motor correspondiente.
  // El motor revisará las reglas y nos devolverá { valida, nuevoTablero, nuevoTurno, ganador, mensaje }
  const resultado = motor.procesarJugada(tableroActual, jugada, turno);
  return resultado;
}

// 4. Exportamos la función para que server.js pueda usarla
module.exports = { validarYEjecutarJugada };
