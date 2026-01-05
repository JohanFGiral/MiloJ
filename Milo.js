const concierto = new Date("2026-04-19T20:30:00-05:00");

function actualizarContador() {
    const ahora = new Date();
    let diferencia = Math.floor((concierto - ahora) / 1000);

    if (diferencia <= 0) {
        document.getElementById("temp").textContent = "¡Ya empezó!";
        return;
    }

    const dias = Math.floor(diferencia / 86400);
    diferencia %= 86400;
    const horas = Math.floor(diferencia / 3600);
    diferencia %= 3600;
    const minutos = Math.floor(diferencia / 60);
    const segundos = diferencia % 60;

    document.getElementById("temp").textContent =
        `${dias} d ${horas} h ${minutos} m ${segundos} s`;
}

setInterval(actualizarContador, 1000);
actualizarContador();