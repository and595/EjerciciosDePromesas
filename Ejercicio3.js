/* 
Ejercicio 3: Peticiones en Paralelo (Optimización con Promise.all)
Objetivo: Comprender que no todas las peticiones asíncronas deben ser secuenciales. Si dos peticiones no dependen entre sí, ejecutarlas en paralelo optimiza el tiempo total de respuesta.

Consigna:
Necesitamos obtener de manera simultánea la lista completa de tareas (/todos) y la lista de publicaciones (/posts). Escribe una función llamada obtenerDatosSimultaneos que inicie ambas peticiones al mismo tiempo y espere a que ambas se resuelvan. Al finalizar, imprime en consola la cantidad total de tareas y la cantidad total de publicaciones obtenidas.

Parte A: Utiliza Promise.all() combinado con .then().
Parte B: Utiliza Promise.all() combinado con async / await.
*/

import axios from "axios";

function obtenerDatosSimultaneos() {
  Promise.all([
    axios.get("https://jsonplaceholder.typicode.com/todos"),
    axios.get("https://jsonplaceholder.typicode.com/posts")
  ])
  .then(respuestas => {
    const tareas = respuestas[0].data;
    const publicaciones = respuestas[1].data;

    console.log(`cantidad total de tareas obtenidas: ${tareas.length}`);
    console.log(`cantidad total de publicaciones obtenidas: ${publicaciones.length}`);
  })
  .catch(error => {
    console.error("Error al obtener los datos simultaneos:", error.message);
  });
}

obtenerDatosSimultaneos()



async function obtenerDatosSimultaneosAsync() {
  try {
    const [ resTodos, resPosts ] = await Promise.all([
      axios.get("https://jsonplaceholder.typicode.com/todos"),
      axios.get("https://jsonplaceholder.typicode.com/posts")
    ]);

    const totalTareas = resTodos.data.length;
    const totalPublicaciones = resPosts.data.length;

    console.log(`Cantidad total de tareas obtenidas: ${totalTareas}`);
    console.log(`Cantidad total de publicaciones obtenidas: ${totalPublicaciones}`)
    
  } catch (error) {
    console.error("Error en la peticion:", error.message);
  }
}

obtenerDatosSimultaneosAsync();