(() => {
    const btnTema = document.getElementById("btn-modo-oscuro");
    const navbar = document.querySelector("nav.navbar");

    if (btnTema) {
        btnTema.addEventListener("click", () => {
            const html = document.documentElement;
            const esOscuro = html.getAttribute("data-bs-theme") === "dark";

            if (esOscuro) {
                html.removeAttribute("data-bs-theme");
                navbar?.classList.remove("navbar-dark", "bg-dark");
                navbar?.classList.add("navbar-light", "bg-light");
                btnTema.textContent = "Modo oscuro";
            } else {
                html.setAttribute("data-bs-theme", "dark");
                navbar?.classList.remove("navbar-light", "bg-light");
                navbar?.classList.add("navbar-dark", "bg-dark");
                btnTema.textContent = "Modo claro";
            }
        });
    }
})();

(() => {
let cantidadAcumulada = 0;
let totalAcumulado = 0;

const botones = document.querySelectorAll(".btn-inscribirse");
const resumen = document.getElementById("resumen-inscripcion");

botones.forEach((boton) => {
    boton.addEventListener("click", () => {
    const curso = boton.dataset.curso;
    const precio = Number(boton.dataset.precio) || 0;

    cantidadAcumulada += 1;
    totalAcumulado += precio;

    if (resumen) {
        resumen.textContent = `Inscritos: ${cantidadAcumulada} | Total: Bs. ${totalAcumulado}`;
    }

    alert(
        `Inscripción registrada\n` +
        `Curso: ${curso}\n` +
        `Precio: Bs. ${precio}\n` +
        `Cantidad acumulada: ${cantidadAcumulada}\n` +
        `Total acumulado: Bs. ${totalAcumulado}`
    );

    const textoOriginal = boton.textContent;
    boton.textContent = "Inscrito";
    boton.classList.remove("btn-primary");
    boton.classList.add("btn-success");
    boton.disabled = true;

    setTimeout(() => {
        boton.textContent = textoOriginal;
        boton.classList.remove("btn-success");
        boton.classList.add("btn-primary");
        boton.disabled = false;
    }, 2500);
    });
});
})();
