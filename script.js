import usuarios from "./usuarios.js";

const VERDE = "\x1b[32m";
const RESET = "\x1b[0m";
const AMARILLO = "\x1b[33m";
const AZUL = "\x1b[34m";
const ROJO = "\x1b[31m";

//Obtener los usuarios activos

const usuariosActivos = (usuarios) => {
    return usuarios
        .filter(usuario => usuario.activo) // Primero filtramos los activos
        .map(({ domicilio,activo, ...usuario }) => ({ 

            //mediante replace, reemplazamos el true del activo, por check
            activo: activo.toString().replace("true", "✓"),
            ...usuario, 
            // "Aplanamos" el objeto domicilio para que se vea en la tabla
            ciudad: domicilio.ciudad,
            calle: domicilio.calle,
            descripcion: domicilio.descripcion
        }));
}




console.log(`${AMARILLO}********Ejercicio 1: Usuarios activos********${RESET}`);
console.table(usuariosActivos(usuarios));
//Listar nombres y ciudades

const nombresYciudades = (usuarios) => {
    console.log(`${VERDE}********Ejercicio 2: Nombres y ciudades********${RESET}`);
    console.log(usuarios.map(usuario => `${usuario.nombre} - ${usuario.domicilio.ciudad}`));
}

nombresYciudades(usuarios);

//Agrupar usuarios por ciudad

const usuariosPorCiudad = (usuarios) => {
    console.log(`${ROJO}********Ejercicio 3: Usuarios por ciudad********${RESET}`);
    return(usuarios.reduce((acc, usuario) => {
        const ciudad = usuario.domicilio.ciudad;
        if (!acc[ciudad]) {
            acc[ciudad] = [];
        }
        acc[ciudad].push(usuario.nombre);
        return acc;
    }, {}));
}


console.log(JSON.stringify(usuariosPorCiudad(usuarios), null, 2));

// Calcular el promedio de edad de los usuarios activos

const promedioEdadActivos = (usuarios) => {
    console.log(`${ROJO}********Ejercicio 4: Promedio de edad de los usuarios activos********${RESET}`);
    console.log(`El promedio de edad de los usuarios activos es: 
        ${VERDE}${usuariosActivos(usuarios).reduce((acc, usuario) => acc + usuario.edad, 0) 
            / usuariosActivos(usuarios).length}${RESET}`);
}

promedioEdadActivos(usuarios);