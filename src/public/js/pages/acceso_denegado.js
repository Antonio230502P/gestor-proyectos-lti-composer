(() => {
    document.addEventListener("DOMContentLoaded", () => {
        const btnRegresar = document.querySelector("[data-btnRegresar]")
        const enlaceRedireccionamiento = document.querySelector("[data-redireccionamiento]").value
        // console.log(enlaceRedireccionamiento)

        btnRegresar.onclick = () => window.location.href = enlaceRedireccionamiento
    })
}) ()