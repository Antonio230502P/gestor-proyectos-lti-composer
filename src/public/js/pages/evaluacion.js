(() => {
    document.addEventListener("DOMContentLoaded", () => {
        const formularioRubrica = document.querySelector("[data-formulario]")
        let sumaMayor = 0
        let sumaObtenida = 0
        let calificacion = 0
        const urlActual = new URL(window.location)
        const idProyecto = urlActual.searchParams.get("id")
        const criterios = document.querySelectorAll("[data-criterio]")
        const radioButtons = document.querySelectorAll("input[type='radio']")
        const inputCalificacion = document.querySelector("[data-inputCalificacion]")
        const semestre = document.querySelector("[data-semestre]").value
        const profesor = document.querySelector("[data-profesor]").value
        const multiplicacionPonderaciones = document.querySelector("[data-multiplicacionPonderaciones]").value

        formularioRubrica.onsubmit = async e => {
            e.preventDefault()
            calificacion = calcularCalificacion()

            let confirmarRegistroCalificacion = await swal({
                "title": "Confirmar",
                "text": `¿Está seguro de subir la calificación de ${calificacion} al proyecto? Una vez confirmada la calificación, ya no habrá futuras modificaciones.`,
                "icon": `warning`
            })

            if (confirmarRegistroCalificacion) {
                const datos = new FormData()
                datos.append("proyecto", idProyecto)
                datos.append("semestre", semestre)
                datos.append("profesor", profesor)
                datos.append("calificacion", calificacion)
                let peticion = await fetch("evaluacion/registrarCalificacion", {
                    method: "POST",
                    body: datos
                })

                let calificacionRegistradaCorrectamente = await peticion.json()
                if (calificacionRegistradaCorrectamente) {
                    await swal({
                        "title": "Éxito",
                        "text": "Calificación registrada correctamente.",
                        "icon": "success"
                    })
                    window.location.href = `proyecto?id=${idProyecto}`
                }
                else {
                    swal({
                        "title": "Error",
                        "text": "Ocurrió un error al tratar de registrar la calificación. Por favor intentelo de nuevo más tarde.",
                        "icon": "error"
                    })
                }
            }
        }

        const calcularCalificacion = () => {
            if (multiplicacionPonderaciones == "1") {
                sumaMayor = 0
                sumaObtenida = 0

                criterios.forEach(criterio => {
                    let mayorPuntajeCriterio = 0
                    const opciones = criterio.querySelectorAll("input[type='radio']")
                    const ponderacion = parseFloat(criterio.querySelector("input[type='hidden']").value)

                    for (let i = 0; i < opciones.length; i++) {
                        if (parseFloat(opciones[i].value) > mayorPuntajeCriterio)
                            mayorPuntajeCriterio = parseFloat(opciones[i].value)
                    }
                    sumaMayor += mayorPuntajeCriterio * ponderacion
                })

                const cantidadCriterios = parseInt(document.querySelector("[data-cantidadCriterios]").value)

                for (let i = 1; i <= cantidadCriterios; i++) {
                    let criterioActualTexto = formularioRubrica[`criterio${i}`].value == "" ? "0" : formularioRubrica[`criterio${i}`].value
                    let ponderacionActualTexto = formularioRubrica[`ponderacion${i}`].value

                    sumaObtenida += parseFloat(criterioActualTexto) * parseFloat(ponderacionActualTexto)
                }

                calificacion = sumaObtenida * 10 / sumaMayor
                calificacion = Math.round((calificacion + Number.EPSILON) * 100) / 100
                inputCalificacion.value = calificacion
            } else {
                calificacion = 0
                const apartados = new Set();
                criterios.forEach(criterio => apartados.add(criterio.dataset.apartado))

                apartados.forEach(apartado => {
                    const criteriosPorApartado = document.querySelectorAll(`[data-apartado="${apartado}"]`)

                    let calificacionApartado = 0

                    sumaMayor = 0
                    sumaObtenida = 0
                    let primerNumeroCriterio = 999
                    let ponderacionApartado

                    criteriosPorApartado.forEach(criterio => {
                        ponderacionApartado = parseFloat(criterio.dataset.ponderacionapartado)
                        let mayorPuntajeCriterio = 0
                        const opciones = criterio.querySelectorAll("input[type='radio']")
                        const ponderacion = parseFloat(criterio.querySelector("input[type='hidden']").value)

                        if(parseInt(criterio.dataset.numerocriterio) < primerNumeroCriterio)
                            primerNumeroCriterio = parseInt(criterio.dataset.numerocriterio)

                        for (let i = 0; i < opciones.length; i++) {
                            if (parseFloat(opciones[i].value) > mayorPuntajeCriterio)
                                mayorPuntajeCriterio = parseFloat(opciones[i].value)
                        }
                        sumaMayor += mayorPuntajeCriterio * ponderacion
                    })

                    const cantidadCriterios = criteriosPorApartado.length

                    let finFor = primerNumeroCriterio + cantidadCriterios

                    for (let i = primerNumeroCriterio; i < finFor; i++) {
                        let criterioActualTexto = formularioRubrica[`criterio${i}`].value == "" ? "0" : formularioRubrica[`criterio${i}`].value
                        let ponderacionActualTexto = formularioRubrica[`ponderacion${i}`].value

                        sumaObtenida += parseFloat(criterioActualTexto) * parseFloat(ponderacionActualTexto)
                    }

                    calificacionApartado = sumaObtenida * 10 / sumaMayor
                    calificacionApartado = Math.round((calificacionApartado + Number.EPSILON) * 100) / 100
                    calificacion += calificacionApartado * ponderacionApartado
                })
            }
            calificacion = Math.round((calificacion + Number.EPSILON) * 100) / 100
            inputCalificacion.value = calificacion
            return calificacion
        }

        radioButtons.forEach(radioButton => radioButton.onchange = calcularCalificacion)
    })
})()