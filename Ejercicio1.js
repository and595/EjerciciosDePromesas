import axios from "axios";

function obtenerUsuarios() {
    axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            response.data.forEach(usuario => {
                console.log(usuario.name);
            });
        })
        .catch(error => {
            console.error("Error al obtener usuarios:", error.message);
        });
}
obtenerUsuarios();



async function obtenerUsuarios() {
    try {
        const response = await axios.get(
            "https://jsonplaceholder.typicode.com/users"
        );

        response.data.forEach(usuario => {
            console.log(usuario.name);
        });

    } catch (error) {
        console.error("Error al obtener usuarios:", error.message);
    }
}

obtenerUsuarios();