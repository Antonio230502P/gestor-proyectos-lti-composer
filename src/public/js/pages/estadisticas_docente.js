(() => {
    document.addEventListener("DOMContentLoaded", async () => {
        const graficas = document.querySelectorAll("[data-grafica]")
        const btnsTipoGrafica = document.querySelectorAll("[data-radioButton]")
        const selectProyectosAlumnos = $("#selectAlumnos")
        selectProyectosAlumnos.select2()
        let primeraGraficaProyectos = true
        let primeraGraficaValidaciones = true
        let semestres = new Array()
        let cantidadProyectos = new Array()
        let graficaProyectosBarras
        let graficaProyectosPastel
        let graficaValidacionesFecha
        let graficaValidacionesDocentes

        let peticion = await fetch("estadisticas-docente/obtenerProyectosSemestre")
        let proyectosProfesor = await peticion.json()

        proyectosProfesor.forEach(proyecto => {
            semestres = [...semestres, proyecto.semestre]
            cantidadProyectos = [...cantidadProyectos, parseInt(proyecto.cantidad)]
        })

        const graficarValidacionesPorFecha = (fechas, cantidadValidaciones) => {
            if (!primeraGraficaValidaciones)
                graficaValidacionesFecha.destroy()
            let config = {
                type: 'bar',
                data: {
                    labels: fechas,
                    datasets: [{
                        label: 'Cantidad de Revisiones',
                        data: cantidadValidaciones,
                        borderColor: 'rgba(75, 192, 192, 1)',
                        backgroundColor: 'rgba(75, 192, 192, 0.2)',
                        borderWidth: 1,
                        fill: false
                    }]
                },
                options: {
                    scales: {
                        x: {
                            type: 'category',
                            ticks: {
                                maxRotation: 90,
                                minRotation: 45,
                                autoSkip: true,
                                maxTicksLimit: 10
                            }
                        },
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            }
            graficaValidacionesFecha = new Chart(graficas[1], config);
        }

        const graficarValidacionesPorDocente = (docentes, cantidadValidaciones) => {
            if (!primeraGraficaValidaciones)
                graficaValidacionesDocentes.destroy()
            primeraGraficaValidaciones = false
            let config = {
                type: 'bar',
                data: {
                    labels: docentes,
                    datasets: [{
                        label: 'Cantidad de Revisiones',
                        data: cantidadValidaciones,
                        borderColor: [
                            'rgba(194, 34, 194, 1)', //Color para el director
                            'rgba(0, 47, 255, 1)', //Color para el sinodal 1
                            'rgba(34, 194, 56, 1)'  //Color para el sinodal 2
                        ],
                        backgroundColor: [
                            'rgba(194, 34, 194, 0.2)', //Color para el director
                            'rgba(0, 47, 255, 0.2)', //Color para el sinodal 1
                            'rgba(34, 194, 56, 0.2)'  //Color para el sinodal 2
                        ],
                        borderWidth: 1,
                        fill: false
                    }]
                },
                options: {
                    plugins: {
                        legend: {
                            display: true,
                            labels: {
                                generateLabels: function (chart) {
                                    const dataset = chart.data.datasets[0];
                                    const labels = ['Director', 'Sinodal 1', 'Sinodal 2'];
                                    return labels.map((label, index) => ({
                                        text: label,
                                        fillStyle: dataset.backgroundColor[index],
                                        strokeStyle: dataset.borderColor[index],
                                        lineWidth: dataset.borderWidth,
                                        hidden: false,
                                        index: index
                                    }));
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            type: 'category',
                            ticks: {
                                maxRotation: 90,
                                minRotation: 45,
                                autoSkip: true,
                                maxTicksLimit: 10
                            }
                        },
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            }
            graficaValidacionesDocentes = new Chart(graficas[2], config);
        }

        const graficarProyectosPastel = () => {
            graficaProyectosBarras.destroy()
            let config = {
                type: 'pie',
                data: {
                    labels: semestres,
                    datasets: [{
                        label: 'Proyectos por semestre',
                        data: cantidadProyectos,
                        hoverOffset: 4
                    }]
                }
            }
            graficaProyectosPastel = new Chart(graficas[0], config);
        }

        const graficarProyectosBarras = () => {
            if (!primeraGraficaProyectos)
                graficaProyectosPastel.destroy()
            primeraGraficaProyectos = false
            let config = {
                type: 'bar',
                data: {
                    labels: semestres,
                    datasets: [{
                        label: 'Proyectos por semestre',
                        data: cantidadProyectos,
                        borderWidth: 1
                    }]
                },
                options: {
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            }
            graficaProyectosBarras = new Chart(graficas[0], config);
        }

        //Si se selecciona el gráfico de barras
        btnsTipoGrafica[0].onchange = graficarProyectosBarras

        //Si se selecciona el gráfico de pastel
        btnsTipoGrafica[1].onchange = graficarProyectosPastel

        //Si se selecciona un valor en el input de alumnos de los proyectos
        selectProyectosAlumnos.on('select2:select', async () => {
            //Obtener la cantidad de validaciones por fecha
            const idProyecto = new FormData()
            idProyecto.append("id_proyecto", selectProyectosAlumnos.val())
            let peticion = await fetch("estadisticas-docente/obtenerRevisionesPorFecha", {
                "method": "POST",
                "body": idProyecto
            })
            let validaciones = await peticion.json()

            let fechas = new Array()
            let cantidadValidaciones = new Array()

            validaciones.forEach(validacion => {
                let fecha

                switch (validacion.mes) {
                    case 1:
                        fecha = "Enero "
                        break
                    case 2:
                        fecha = "Febrero "
                        break
                    case 3:
                        fecha = "Marzo "
                        break
                    case 4:
                        fecha = "Abril "
                        break
                    case 5:
                        fecha = "Mayo "
                        break
                    case 6:
                        fecha = "Junio "
                        break
                    case 7:
                        fecha = "Julio "
                        break
                    case 8:
                        fecha = "Agosto "
                        break
                    case 9:
                        fecha = "Septiembre "
                        break
                    case 10:
                        fecha = "Octubre "
                        break
                    case 11:
                        fecha = "Noviembre "
                        break
                    case 12:
                        fecha = "Diciembre "
                        break
                }

                fecha += validacion.anio

                fechas = [...fechas, fecha]
                cantidadValidaciones = [...cantidadValidaciones, validacion.cantidad_validaciones]
            })

            graficarValidacionesPorFecha(fechas, cantidadValidaciones)

            //Proceso de graficodo de validaciones agrupadas por docente
            peticion = await fetch("estadisticas-docente/obtenerRevisionesPorCargo", {
                "method": "POST",
                "body": idProyecto
            })
            validaciones = await peticion.json()

            let docentes = new Array()
            cantidadValidaciones = new Array()

            validaciones.forEach(validacion => {
                docentes = [...docentes, validacion.nombre_profesor]
                cantidadValidaciones = [...cantidadValidaciones, validacion.cantidad_validaciones]
            })

            document.querySelector("[data-titulo]").removeAttribute("hidden")
            graficarValidacionesPorDocente(docentes, cantidadValidaciones)

        })

        // selectProyectosAlumnos.onchange = async () => {
        //     Obtener la cantidad de validaciones por fecha
        //     const idProyecto = new FormData()
        //     idProyecto.append("id_proyecto", selectProyectosAlumnos.value)
        //     let peticion = await fetch("estadisticas-docente/obtenerRevisionesPorFecha", {
        //         "method": "POST",
        //         "body": idProyecto
        //     })
        //     let validaciones = await peticion.json()

        //     let fechas = new Array()
        //     let cantidadValidaciones = new Array()

        //     validaciones.forEach(validacion => {
        //         let fecha

        //         switch (validacion.mes) {
        //             case 1:
        //                 fecha = "Enero "
        //                 break
        //             case 2:
        //                 fecha = "Febrero "
        //                 break
        //             case 3:
        //                 fecha = "Marzo "
        //                 break
        //             case 4:
        //                 fecha = "Abril "
        //                 break
        //             case 5:
        //                 fecha = "Mayo "
        //                 break
        //             case 6:
        //                 fecha = "Junio "
        //                 break
        //             case 7:
        //                 fecha = "Julio "
        //                 break
        //             case 8:
        //                 fecha = "Agosto "
        //                 break
        //             case 9:
        //                 fecha = "Septiembre "
        //                 break
        //             case 10:
        //                 fecha = "Octubre "
        //                 break
        //             case 11:
        //                 fecha = "Noviembre "
        //                 break
        //             case 12:
        //                 fecha = "Diciembre "
        //                 break
        //         }

        //         fecha += validacion.anio

        //         fechas = [...fechas, fecha]
        //         cantidadValidaciones = [...cantidadValidaciones, validacion.cantidad_validaciones]
        //     })

        //     graficarValidacionesPorFecha(fechas, cantidadValidaciones)

        //     Proceso de graficodo de validaciones agrupadas por docente
        //     peticion = await fetch("estadisticas-docente/obtenerRevisionesPorCargo", {
        //         "method": "POST",
        //         "body": JSON.stringify({
        //             "proyecto": selectProyectosAlumnos.value
        //         })
        //     })
        //     validaciones = await peticion.json()

        //     let docentes = new Array()
        //     cantidadValidaciones = new Array()

        //     validaciones.forEach(validacion => {
        //         docentes = [...docentes, validacion.nombre_profesor]
        //         cantidadValidaciones = [...cantidadValidaciones, validacion.cantidad_validaciones]
        //     })

        //     document.querySelector("[data-titulo]").removeAttribute("hidden")
        //     graficarValidacionesPorDocente(docentes, cantidadValidaciones)

        // }

        graficarProyectosBarras()
    })
})()