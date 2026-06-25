import axios from "axios";

function buscarUsuario(){
    axios.get("https://jsonplaceholder.typicode.com/users")
    .then(response => {

        const usuario = response.data.find(u3 => u3.id === 3);

        const { name, email , id } = usuario;

        return axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${id}`)
    .then(resPosts => {
        return {
            nombre: name,
            email: email,
            posts: resPosts.data
        };
    });

    })
    .then(datosFinales => {
        console.log(`El usuario ${datosFinales.nombre}, Email: ${datosFinales.email} ha realizado ${datosFinales.posts.length} publicaciones.`)
    })
    .catch(error => {
        console.error("Error en el proceso:", error.message);
    })
}

buscarUsuario();


async function obtenerUsuario() {
    try {
        
        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );

        const usuario = response.data.find(u => u.id === 3);

        const { name, email, id } = usuario;

        const resPosts = await axios.get(
            `https://jsonplaceholder.typicode.com/posts?userId=${id}`
        );

        const datosFinales = {
            nombre: name,
            email: email,
            posts: resPosts.data
        };

        console.log(
            `El usuario ${datosFinales.nombre}, Email: ${datosFinales.email} ha realizado ${datosFinales.posts.length} publicaciones.`
        );

    } catch (error) {
        console.error("Error al obtener el usuario:", error.message);
    }
}

obtenerUsuario();