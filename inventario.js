/**
 * 1. CREAR MATRICES - INVENTARIO INICIAL
 */
// a. i. Matriz 'juegosDisponibles' con 5 títulos (Strings).
const juegosDisponibles = [
    "The Legend of Zelda",
    "Super Mario",
    "Elden Ring",
    "Hollow Knight",
    "God of War"
];

// a. ii. Matriz 'precios'.
const precios = [35, 150, 200, 400, 60];

// a. iii. Matriz 'mezcla' con tipos de datos variados.
const mezcla = ["Oferta Especial", 50, true, null];

// a. iv. Matriz creada con el constructor 'new Array()'.
// 'new Array(3)' crea un array con una longitud de 3, pero con espacios vacíos (empty slots).
const juegosNuevos = new Array(3);

// Asignación manual de elementos, pero con la posicion 2 vacia
juegosNuevos[0] = "GTA";
juegosNuevos[1] = "WoW";

// b. i. Imprimir la cantidad total de videojuegos, con el .length para que nos de el total unicamente
console.log("Cantidad total de juegos disponibles:", juegosDisponibles.length);

// b. ii. Imprimir el tercer videojuego.
console.log("El tercer videojuego es:", juegosDisponibles[2]); //selecciono la posicion 2 para que imprima el tercero

// 2. modifcacion elemento cmbiar el segundo juego y el ultimo precio

juegosDisponibles[1] = "Super Mario Wonder";
precios[4] = "40";
console.log("\n--- EJERCICIO 2: MODIFICACION ---");
console.log("Lista de juegos actualizada:", juegosDisponibles);
console.log("Lista de precios actualizada:", precios);

//3. METODOS DE AGREGACION: 
juegosDisponibles.push("Pokemon"); //agregar juego al final con push
juegosDisponibles.unshift("world of warcraft"); // agregar un nuevo juego al inicio con unshift
juegosDisponibles.pop();// se elimina pokemon, con pop elimina siempre el ultimo valor
juegosDisponibles.shift();//se elimina world of warcraft con shift siempre se va el indice 0 de la matriz
console.log("\n--- EJERCICIO 3: METODOS DE AGREGACION ---");
console.log("Catálogo actualizado:", juegosDisponibles);

//4. slice() y splice() - Operaciones de mantenimiento 
const primerosTres = juegosDisponibles.slice(0, 3);//slice mostrando, recordando algo importante .slice no es muestra el FIN, entonces yo pensaba que tenia
//que ser 0,2 pero hice prueba y cuando imprimio no me mostraba 3
//console.log("Subcatálogo (primeros 3):", primerosTres);
juegosDisponibles.splice(2, 1, "Final Fantasy 3", "Cyberpunk");//aqui le digo a splice que inicie borrando en posicion 2, y solo elimine 1 luego que agregue
//console.log("Inventario tras el splice:", juegosDisponibles);

//5 Recorrido de arrays - Reportes 
console.log("\n--- EJERCICIO 5: Recorridos ---");
console.log("\n--- for---")
for (let i = 0; i < precios.length; i++) {
    console.log(`Precio: ${precios[i]}`);
}//recorriendo precios con un FOR(i++ le dice a la matriz que le vaya agregando 1)
console.log("\n--- for of---")
for (let precio of precios) {
    console.log(`Precio: ${precio}`);
}//for of, sencilla basicamente le decimos que deje que precio sea precios, y que lo imprima.
console.log("\n--- forEach---")
precios.forEach((precio, indice) => {
    console.log(`Indice ${indice}: ${precio}`);
});//aqui con un forEach recorremos precios, le pedimos el indice y el precio de cada posicion en base al indice.


//6 Búsqueda y filtrado - Gestión de disponibilidad 
const juegos = [
    { nombre: "Zelda", precio: 60, genero: "Aventura", stock: 10 },
    { nombre: "Mario Kart", precio: 50, genero: "Carreras", stock: 3 },
    { nombre: "Dark Souls", precio: 40, genero: "RPG", stock: 0 },
    { nombre: "Fifa", precio: 70, genero: "Deportes", stock: 12 },
    { nombre: "Halo", precio: 55, genero: "Shooter", stock: 5 }
];

const Lista = juegos.map(juego => juego.nombre); // sacamos los nombres de sus cajas con un map para que si los podamos encontrar

const indiceZelda = Lista.indexOf("Zelda");
console.log(`El juego Zelda está en el índice: ${indiceZelda}`);//buscamos a Zelda en su posicion

const existeMario = Lista.includes("Mario Kart");
console.log(`¿Existe Mario Kart?: ${existeMario}`);//buscamos a Mario Kart pero con su nombre tiene que ser exacto

const juegoAgotado = juegos.find(juego => juego.stock === 0); // no uso .map,porque solo quiero encontar uno que sea 0 en stock (osea no hay disponible)
console.log("Primer juego agotado:", juegoAgotado);//aqui imprimo lo que me da juegoAgotado que es todos los que tienen 0 en stock, pero me dice que juego su precio y genero tambien.

const indiceJuegoCaro = juegos.findIndex(juego => juego.precio > 60);//con un findindex que me saca de la caja a los precios mayores a 60 (el primero)
console.log(`El primer juego caro (Fifa) está en el indice: ${indiceJuegoCaro}`);//me imprime indiceJuegoCaro

const juegosConStock = juegos.filter(juego => juego.stock > 5);//con un metodo filter que solo me saque a los que tengan mas de 5 en stock
console.log("Juegos con buen stock:", juegosConStock);//solo imrprime juegosConStock

//7 Transformación — Map, Reduce, FlatMapTransformación
console.log("\n--- EJERCICIO 7 ---");

const tasa = 0.13;
const preciosEnDolares = precios.map(precio => {
    return (precio * tasa).toFixed(2); 
});//vamos a buscar a la table precios y mapeamos todos sus precios dentro entonces le decimos que multiplique cada  valor por tasa
console.log("Precios en Dolares:", preciosEnDolares);//solo lo imprime

const nombresMayusculas = juegosDisponibles.map(juego => juego.toUpperCase());//hacemos un map de juegosDisponibles, lugo le decimos que toUpperCase
console.log("Nombres en Mayúsculas:", nombresMayusculas);//solo imprimimos nombresMayusculas

const totalInventario = preciosEnDolares.reduce((acumulador, valorActual) => {
    return acumulador + Number(valorActual);
}, 0);
console.log(`Total del inventario en USD: $${totalInventario.toFixed(2)}`);//lo aprendimos el ultimo dia de clases, el accumulator en este caso si lo declaro
// le pongo 0 entonces 0 + valor actual y asi voy saltando para que me de el total en $$


//8 ordenamiento

console.log("\n---EJERCICIO 8---");
//ordenador juegos de a-z con un .sort
juegosDisponibles.sort();
console.log("Juegos ordenados (A-Z):", juegosDisponibles);

//la matriz precios la ordenamos de menor a mayor, utilice un .sort, esto tambien lo vimos en la ultima clase, lo unico que entender es si quiero de 
//mayor a menor deberia de ser b-a
precios.sort((a, b) => a - b);
console.log("Precios ordenados (Menor a Mayor):", precios);

// 3. Ordenar objetos por Precio Ascendente, ingeniero aqui no entendi porque al inicio tenemos 2 matrices pero estan separadas (precios y Juegos disponibles), entonces solo
// ordene en base a la tabla del # 6

const juegosPorPrecio = juegos.sort((a, b) => {
    return a.precio - b.precio;
});
console.log("Ordenado por Precio (Ascendente):", juegosPorPrecio);//de nuevo de menor a mayor pero utilizando unicamente .precio de la matriz

//esta es igual pero con el localeCompare que tambien lo vimos en la ultima clase pero es para resptar acentos y caracteres raros (lo ordenamos en genero)
const juegosPorGenero = juegos.sort((a, b) => {
    return a.genero.localeCompare(b.genero);
});
console.log("Ordenado por Genero (A-Z):", juegosPorGenero);

//ejercicio 9 arrays multidimensionales

const plataformas = [
    ["PC", "Steam", "Epic Games", "Ubisoft"],    // indice 0
    ["Nintendo", "Switch"],                      // indice 1
    ["Xbox", "Series X", "Game Pass"],           // indice 2
    ["Playstation", "PS4", "PS5"]                // indice 3
];

console.log("\n---EJERCICIO 9---");//doble for of
for (let proveedor of plataformas) {
    console.log(`${proveedor[0]}`); //proveedor lo puse como la posicion 0, como su titulo digamos 
    
    for (let elemento of proveedor) {
        console.log(`  - ${elemento}`);//aqui si imprimo los elementos, quiero todo no solo una posocion en especifico
    }
}

//acceder a game pass:

const servicioXbox = plataformas[2][2]; //basicamente la posicion 2 de la matriz, y luego la posicion de esa fila
console.log(`\nAcceso directo a gamepass: ${servicioXbox}`);//solo se imprime

// flat() elimina los corchetes internos y deja todo en una sola lista larga.
const listaPlana = plataformas.flat();
console.log("\nInventario Unificado (.flat):", listaPlana);

//10 Ejercicio final — Análisis completo de ventas 

console.log("\n--- EJERCICIO FINAL: REPORTE DE VENTAS ---");

// Datos iniciales de ventas
const ventas = [
    { titulo: "Zelda", unidades: 120, precio: 60 },
    { titulo: "Mario Kart", unidades: 200, precio: 50 },
    { titulo: "Dark Souls", unidades: 80, precio: 55 },
    { titulo: "FIFA", unidades: 150, precio: 70 }
];

// 1. Total de ingresos por videojuego (unidad * precio)
ventas.forEach(juego => {
    const ingreso = juego.unidades * juego.precio;
    console.log(`${juego.titulo} -> Q${ingreso}`);
});

//top 3 juegos mas vendidos con sort
const top3Juegos = ventas.sort((a, b) => b.unidades - a.unidades).slice(0, 3);//con un sort saco de mayor
//a menor, luego le doy con un slice para que solo me saque las 3 posiciones unicamente de la matriz
console.log("Top 3:", top3Juegos);

// Total global de ingresos usando reduce()
// El acumulador empieza en 0. entonces 0 + (unidad * precio)
const totalGlobal = ventas.reduce((acumulador, juego) => {
    return acumulador + (juego.unidades * juego.precio);
}, 0);

console.log(`Total global: Q${totalGlobal}`);

// ya todo sale impreso tal cual como lo pide en el # 10