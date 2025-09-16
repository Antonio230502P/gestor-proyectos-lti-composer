(() => {
    document.addEventListener("DOMContentLoaded", () => {
        const btnRegresar = document.querySelector("[data-btnRegresar]")
        const enlaceRedireccionamiento = document.querySelector("[data-redireccionamiento]").value

        btnRegresar.onclick = () => window.location.href = enlaceRedireccionamiento
    })
}) ()
