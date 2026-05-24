 let hora = new Date().getHours();
let mensaje = "";

if (hora < 12) {
    mensaje = "Buenos días, bienvenido al Día de los Muertos";
} else if (hora < 18) {
    mensaje = "Buenas tardes, disfruta la tradición";
} else {
    mensaje = "Buenas noches, conoce esta celebración mexicana";
}

document.getElementById("mensaje").innerText = mensaje;

let imagenes = [

   "images/historia/altar.jpg",
   "images/ofrendas/velas.jpg"

];

let i = 0;

function cambiarImagen() {

    i++;

    if (i >= imagenes.length) {
        i = 0;
    }

    document.getElementById("slider").src = imagenes[i];
}

setInterval(cambiarImagen, 3000);
function mostrarMenu() {

    document.getElementById("submenu").style.display = "block";

}

function ocultarMenu() {

    document.getElementById("submenu").style.display = "none";

}
function cuentaRegresiva(){

    let hoy = new Date();

    let evento = new Date("November 2, 2026");

    let diferencia = evento - hoy;

    let dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    document.getElementById("contador").innerText =
    "Faltan " + dias + " días para el Día de los Muertos";
}

cuentaRegresiva();
