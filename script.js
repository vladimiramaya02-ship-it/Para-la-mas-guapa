const sobre = document.getElementById("sobre");
const boton = document.getElementById("abrir");

const inicio = document.getElementById("inicio");
const carta = document.getElementById("carta");

const contenedorPetalos =
    document.getElementById("petalos");


let cartaAbierta = false;


/* 🌹 CREAR PÉTALO */

function crearPetalo() {

    const petalo =
        document.createElement("div");

    petalo.classList.add("petalo");


    // Posición horizontal

    petalo.style.left =
        Math.random() * 100 + "vw";


    // Tamaño aleatorio

    const tamaño =
        Math.random() * 10 + 10;

    petalo.style.width =
        tamaño + "px";

    petalo.style.height =
        tamaño * 1.4 + "px";


    // Velocidad aleatoria

    petalo.style.animationDuration =
        (Math.random() * 4 + 5) + "s";


    contenedorPetalos.appendChild(petalo);


    // Eliminar cuando termina

    setTimeout(() => {

        petalo.remove();

    }, 9000);
}


/* 🌹 LLUVIA DE PÉTALOS */

function lluviaDePetalos() {

    // Primera ráfaga

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            crearPetalo();

        }, i * 100);

    }


    // Continuar cayendo

    setInterval(() => {

        crearPetalo();

    }, 350);
}


/* ❤️ ABRIR CARTA */

function abrirCarta() {

    if (cartaAbierta) {
        return;
    }

    cartaAbierta = true;


    // Abrir sobre

    sobre.classList.add("abierto");


    setTimeout(() => {

        // Ocultar inicio

        inicio.style.display = "none";


        // Mostrar carta

        carta.classList.add("mostrar");


        // 🌹 Activar pétalos

        lluviaDePetalos();


        // ⏳ Iniciar contador

        actualizarContador();

        setInterval(
            actualizarContador,
            1000
        );


    }, 900);
}


/* ⏳ CONTADOR DESDE EL 15 DE AGOSTO DE 2025 */

function actualizarContador() {

    const inicioFecha =
        new Date(
            "2025-08-15T00:00:00"
        );


    const ahora =
        new Date();


    let diferencia =
        ahora - inicioFecha;


    if (diferencia < 0) {

        diferencia = 0;

    }


    const segundo =
        1000;

    const minuto =
        segundo * 60;

    const hora =
        minuto * 60;

    const dia =
        hora * 24;


    const dias =
        Math.floor(
            diferencia / dia
        );


    const horas =
        Math.floor(
            (diferencia % dia) / hora
        );


    const minutos =
        Math.floor(
            (diferencia % hora) / minuto
        );


    const segundos =
        Math.floor(
            (diferencia % minuto) / segundo
        );


    document.getElementById("dias")
        .textContent = dias;


    document.getElementById("horas")
        .textContent = horas;


    document.getElementById("minutos")
        .textContent = minutos;


    document.getElementById("segundos")
        .textContent = segundos;

}


/* BOTÓN */

boton.addEventListener(
    "click",
    abrirCarta
);


/* TAMBIÉN SE PUEDE TOCAR EL SOBRE */

sobre.addEventListener(
    "click",
    abrirCarta
);