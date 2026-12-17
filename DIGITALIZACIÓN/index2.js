let archivo= require("./bicicleta.json");
let estacion = archivo.estacion;
// Enunciados básicos
//     Muestra el identificador de la estación.
console.log(estacion.Identificador);
//     Muestra el nombre completo de la estación.
console.log(estacion.Nombre);
//     Muestra el estado actual de la estación.
console.log(estacion.Estado);
//     Indica si la estación permite reserva previa.
console.log(estacion.Reserva_previa);
//     Muestra la fecha de la última actualización.
console.log(estacion.Ultima_actualizacion);
//     Muestra la dirección donde está ubicada.
console.log(estacion.Ubicacion);
//     Muestra la ciudad de la estación.
console.log(estacion.Ubicacion.Ciudad)
//     Muestra la zona en la que se encuentra.
console.log(estacion.Ubicacion.Zona);
//     Muestra la moneda utilizada en las tarifas.
console.log(estacion.Tarifas.Moneda);
//     Muestra el precio de desbloqueo.
console.log(estacion.Tarifas.Precio_desbloqueo);
//Enunciados intermedios
//     ¿Cuántas bicicletas hay registradas en la estación?
console.log(estacion.Bicicletas);
//     Muestra el código de la primera bicicleta.
console.log(estacion.Bicicletas[0].Bicicleta.Codigo);
//     Muestra el modelo de la segunda bicicleta.
console.log(estacion.Bicicletas[1].Bicicleta.Modelo);
//     Muestra el tipo de la tercera bicicleta.
console.log(estacion.Bicicletas[2].Bicicleta.Tipo);
//     Muestra el porcentaje de batería de la primera bicicleta.
console.log(estacion.Bicicletas[0].Bateria_pct);
//     Muestra el precio por minuto de la segunda bicicleta.
console.log(estacion.Bicicletas[1].precio_minuto);
//     Muestra el código y el modelo de la última bicicleta, cada uno en un console.log diferente.
console.log(estacion.Bicicletas[2].Bicicleta.Codigo);
console.log(estacion.Bicicletas[2].Bicicleta.Modelo);
//     Muestra la batería de la bicicleta que está en mantenimiento.
console.log(estacion.Bicicletas[2].Bateria_pct);
//     Muestra el precio por minuto de la bicicleta de tipo "cargo".
console.log(estacion.Bicicletas[1].precio_minuto);
//Retos
//     Muestra por consola un array con todos los códigos de las bicicletas.

//     Muestra por consola un array solo con las bicicletas cuyo estado sea "disponible".

//     Muestra el código de la bicicleta que tiene mayor batería.

//     Indica si existe alguna bicicleta con batería inferior a 20%.

//     Calcula el precio medio por minuto de las cuatro bicicletas.
