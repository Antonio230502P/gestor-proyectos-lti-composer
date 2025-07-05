(() => {
    document.addEventListener("DOMContentLoaded", () => {
        let botonesEliminarOpcion = document.querySelectorAll("[data-btnEliminarOpcion]")
        let botonesAgregarOpcion = document.querySelectorAll("[data-btnAgregarOpcion]")
        let botonesEliminarCriterio = document.querySelectorAll("[data-btnEliminarCriterio]")
        let botonesEditarCriterio = document.querySelectorAll("[data-btnEditarCriterio]")
        let botonesEditarApartado = document.querySelectorAll("[data-btnEditarApartado]")
        let botonesEliminarApartado = document.querySelectorAll("[data-btnEliminarApartado]")
        let botonesAgregarCriterio = document.querySelectorAll("[data-btnAgregarCriterio]")
        let btnAgregarApartado = document.querySelector("[data-btnAgregarApartado]")
        let btnGuardarCambios = document.querySelector("[data-btnGuardarCambios]")
        let apartados = document.querySelectorAll("[data-contenedorApartado]")
        const url = new URL(window.location)
        const semestre = url.searchParams.get("semestre")

        const agregarCriterio = e => {
            const criterio = document.createElement("div")
            criterio.classList.add("criterio")

            criterio.innerHTML = `
                <div class="criterio__nombre-botones">
                    <h4 class="criterio__nombre-criterio">Nombre del criterio</h4>
                    <div class="criterio__contenedor-botones">
                        <button class="btn btn-danger" data-btnEliminarCriterio><i
                                class="fa-regular fa-trash-can fa-lg"></i></button>
                        <button class="btn btn-warning" data-btnEditarCriterio><i
                                class="fa-solid fa-pencil"></i></button>
                    </div>
                </div>
                <div class="criterio__ponderacion">
                    <div class="form-group">
                        <input type="text" class="form-control" id="inputPonderacion"
                            aria-describedby="ponderacionHelp" placeholder="Ponderación"
                            value="">
                        <small id="ponderacionHelp" class="form-text text-muted">Si todas las preguntas tienen
                            el
                            mismo peso,
                            coloque como ponderación un 1.</small>
                    </div>
                </div>
                <div class="table-responsive">
                    <table class="rubrica-editable">
                        <thead>
                            <tr>
                                <th class="rubrica-editable__celda rubrica-editable__encabezado-opciones">
                                    Opciones
                                </th>
                                <th class="rubrica-editable__celda rubrica-editable__encabezado-puntaje">Puntaje
                                </th>
                                <th class="rubrica-editable__celda rubrica-editable__encabezado-eliminar">
                                    Eliminar
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="rubrica-editable__celda"><textarea cols="50" rows="4"
                                        class="form-control rubrica-editable__textarea"></textarea>
                                </td>
                                <td class="rubrica-editable__celda">
                                    <textarea rows="4"
                                        class="form-control rubrica-editable__textarea"></textarea>
                                </td>
                                <td class="rubrica-editable__celda"><button class="btn btn-danger"
                                        data-btnEliminarOpcion><i class="fa-regular fa-trash-can fa-lg"></i></button>
                                </td>
                            </tr>
                            <tr>
                                <td colspan="3" class="rubrica-editable__celda rubrica-editable__celda_sin-borde"><button
                                        class="btn btn-success btnAgregarOpcion" data-btnAgregarOpcion>Agregar
                                        opción</button></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <hr class="criterio__separador">
            `
            e.target.parentElement.parentElement.children[e.target.parentElement.parentElement.children.length - 1].remove() // Eliminar el separador de apartado
            e.target.parentElement.parentElement.appendChild(criterio) // Colocar el criterio
            const numeroApartado = e.target.parentElement.parentElement.dataset.contenedorapartado
            e.target.parentElement.remove()
            const apartado = document.querySelector(`[data-contenedorapartado="${numeroApartado}"]`)
            // Agregar el botón para agregar otro criterío y volver a colocar el separador borrado previamente

            const contenedorBoton = document.createElement("div")
            contenedorBoton.classList.add("contenedor-boton")
            contenedorBoton.classList.add("contenedor-boton_centrado")

            const btnAgregarCriterio = document.createElement("button")
            btnAgregarCriterio.classList.add("btn", "btn-success")
            btnAgregarCriterio.setAttribute("data-btnAgregarCriterio", "")
            btnAgregarCriterio.innerText = "Agregar criterio"

            contenedorBoton.appendChild(btnAgregarCriterio)

            const separadorApartado = document.createElement("hr")
            separadorApartado.classList.add("apartado__separador")

            apartado.appendChild(contenedorBoton)
            apartado.appendChild(separadorApartado)

            botonesAgregarOpcion = document.querySelectorAll("[data-btnAgregarOpcion]")
            botonesAgregarOpcion.forEach(btnAgregarOpcion => btnAgregarOpcion.onclick = e => agregarOpcion(e))

            botonesEliminarOpcion = document.querySelectorAll("[data-btnEliminarOpcion]")
            botonesEliminarOpcion.forEach(botonEliminar => botonEliminar.onclick = e => eliminarOpcion(e))

            botonesEditarCriterio = document.querySelectorAll("[data-btnEditarCriterio]")
            botonesEditarCriterio.forEach(btnEditarCriterio => btnEditarCriterio.onclick = e => editarCriterio(e))

            botonesEliminarCriterio = document.querySelectorAll("[data-btnEliminarCriterio]")
            botonesEliminarCriterio.forEach(btnEliminarCriterio => btnEliminarCriterio.onclick = e => eliminarCriterio(e))

            botonesAgregarCriterio = document.querySelectorAll("[data-btnAgregarCriterio]")
            botonesAgregarCriterio.forEach(btnAgregarCriterio => btnAgregarCriterio.onclick = e => agregarCriterio(e))
        }

        const agregarApartado = e => {
            const apartados = document.querySelectorAll("[data-contenedorapartado]")
            const ultimoNumeroApartado = apartados.length > 0 ? apartados[apartados.length - 1].dataset.contenedorapartado : 0

            //Borrar el botón Guardar cambios
            e.target.parentElement.nextElementSibling.nextElementSibling.remove()
            //Borrar el salto de línea
            e.target.parentElement.nextElementSibling.remove()
            //Borrar el botón para agregar apartado
            e.target.parentElement.remove()

            const apartado = document.createElement("div")
            apartado.classList.add("apartado")
            apartado.setAttribute("data-contenedorApartado", parseInt(ultimoNumeroApartado) + 1)

            apartado.innerHTML = `
                <div class="contenedor-apartado">
                    <h3 data-apartado class="contenedor-apartado__apartado">Nombre del apartado</h3>
                    <div class="contenedor-apartado__contenedor-botones">
                        <button class="btn btn-danger" data-btnEliminarApartado><i
                                class="fa-regular fa-trash-can fa-lg"></i></button>
                        <button class="btn btn-warning" data-btnEditarApartado><i
                                class="fa-solid fa-pencil"></i></button>
                    </div>
                    <div class="criterio__ponderacion">
                        <div class="form-group">
                            <input type="text" class="form-control" id="inputPonderacion"
                                aria-describedby="ponderacionHelp" placeholder="Ponderación apartado"
                                value="">
                            <small id="ponderacionHelp" class="form-text text-muted">Si todos los apartados tienen el mismo peso, coloque como ponderación un 1.</small>
                        </div>
                    </div>
                    <p style="margin: 0;">¿En qué tipo de proyecto se visualizará este apartado?</p>
                    <div class="contenedor-radiobuttons">
                        <div>
                            <input type="radio" name="tipoProyecto${parseInt(ultimoNumeroApartado) + 1}" value="1">
                            <p class="contenedor-radiobuttons__etiqueta-radiobutton">Software</p>
                        </div>
                        <div>
                            <input type="radio" name="tipoProyecto${parseInt(ultimoNumeroApartado) + 1}" value="2">
                            <p class="contenedor-radiobuttons__etiqueta-radiobutton">Hardware</p>
                        </div>
                        <div>
                            <input type="radio" name="tipoProyecto${parseInt(ultimoNumeroApartado) + 1}" value="3">
                            <p class="contenedor-radiobuttons__etiqueta-radiobutton">Ambos</p>
                        </div>
                    </div>
                </div>
                <div class="criterio">
                    <div class="criterio__nombre-botones">
                        <h4 class="criterio__nombre-criterio">Nombre del criterio</h4>
                        <div class="criterio__contenedor-botones">
                            <button class="btn btn-danger" data-btnEliminarCriterio><i
                                    class="fa-regular fa-trash-can fa-lg"></i></button>
                            <button class="btn btn-warning" data-btnEditarCriterio><i
                                    class="fa-solid fa-pencil"></i></button>
                        </div>
                    </div>
                    <div class="criterio__ponderacion">
                        <div class="form-group">
                            <input type="text" class="form-control" id="inputPonderacion"
                                aria-describedby="ponderacionHelp" placeholder="Ponderación"
                                value="">
                            <small id="ponderacionHelp" class="form-text text-muted">Si todas las preguntas tienen
                                el
                                mismo peso,
                                coloque como ponderación un 1.</small>
                        </div>
                    </div>
                    <div class="table-responsive">
                        <table class="rubrica-editable">
                            <thead>
                                <tr>
                                    <th class="rubrica-editable__celda rubrica-editable__encabezado-opciones">
                                        Opciones
                                    </th>
                                    <th class="rubrica-editable__celda rubrica-editable__encabezado-puntaje">Puntaje
                                    </th>
                                    <th class="rubrica-editable__celda rubrica-editable__encabezado-eliminar">
                                        Eliminar
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="rubrica-editable__celda"><textarea cols="50" rows="4"
                                            class="form-control rubrica-editable__textarea"></textarea>
                                    </td>
                                    <td class="rubrica-editable__celda">
                                        <textarea rows="4"
                                            class="form-control rubrica-editable__textarea"></textarea>
                                    </td>
                                    <td class="rubrica-editable__celda"><button class="btn btn-danger"
                                            data-btnEliminarOpcion><i class="fa-regular fa-trash-can fa-lg"></i></button>
                                    </td>
                                </tr>
                                <tr>
                                    <td colspan="3" class="rubrica-editable__celda rubrica-editable__celda_sin-borde"><button
                                            class="btn btn-success btnAgregarOpcion" data-btnAgregarOpcion>Agregar
                                            opción</button></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <hr class="criterio__separador">
                </div>
                <div class="contenedor-boton contenedor-boton_centrado">
                    <button class="btn btn-success" data-btnAgregarCriterio>Agregar criterío</button>
                </div>
                <hr class="apartado__separador">
            `

            const seccionApartados = document.querySelector(`[data-seccion="apartados"]`)
            seccionApartados.appendChild(apartado)

            const contenedorBotonAgregarApartado = document.createElement("div")
            contenedorBotonAgregarApartado.classList.add("contenedor-boton")
            contenedorBotonAgregarApartado.classList.add("contenedor-boton_centrado")
            btnAgregarApartado = document.createElement("button")
            btnAgregarApartado.classList.add("btn", "btn-success")
            btnAgregarApartado.setAttribute("data-btnAgregarApartado", "")
            btnAgregarApartado.innerText = "Agregar apartado"
            contenedorBotonAgregarApartado.appendChild(btnAgregarApartado)

            seccionApartados.appendChild(contenedorBotonAgregarApartado)

            const saltoLinea = document.createElement("br")
            seccionApartados.appendChild(saltoLinea)

            const contenedorBotonGuardarCambios = document.createElement("div")
            contenedorBotonGuardarCambios.classList.add("contenedor-boton")
            contenedorBotonGuardarCambios.classList.add("contenedor-boton_centrado")
            btnGuardarCambios = document.createElement("button")
            btnGuardarCambios.classList.add("btn", "btn-success")
            btnGuardarCambios.setAttribute("data-btnGuardarCambios", "")
            btnGuardarCambios.innerHTML = `<i class="fa-solid fa-floppy-disk fa-lg"></i> Guardar cambios`
            contenedorBotonGuardarCambios.appendChild(btnGuardarCambios)
            seccionApartados.appendChild(contenedorBotonGuardarCambios)

            botonesEliminarOpcion = document.querySelectorAll("[data-btnEliminarOpcion]")
            botonesAgregarOpcion = document.querySelectorAll("[data-btnAgregarOpcion]")
            botonesEliminarCriterio = document.querySelectorAll("[data-btnEliminarCriterio]")
            botonesEditarCriterio = document.querySelectorAll("[data-btnEditarCriterio]")
            botonesEditarApartado = document.querySelectorAll("[data-btnEditarApartado]")
            botonesEliminarApartado = document.querySelectorAll("[data-btnEliminarApartado]")
            botonesAgregarCriterio = document.querySelectorAll("[data-btnAgregarCriterio]")
            btnAgregarApartado = document.querySelector("[data-btnAgregarApartado]")
            btnGuardarCambios = document.querySelector("[data-btnGuardarCambios]")

            botonesEliminarOpcion.forEach(botonEliminar => botonEliminar.onclick = e => eliminarOpcion(e))
            botonesAgregarOpcion.forEach(btnAgregarOpcion => btnAgregarOpcion.onclick = e => agregarOpcion(e))
            botonesEliminarCriterio.forEach(btnEliminarCriterio => btnEliminarCriterio.onclick = e => eliminarCriterio(e))
            botonesEditarCriterio.forEach(btnEditarCriterio => btnEditarCriterio.onclick = e => editarCriterio(e))
            botonesEditarApartado.forEach(btnEditarApartado => btnEditarApartado.onclick = e => editarApartado(e))
            botonesEliminarApartado.forEach(btnEliminarApartado => btnEliminarApartado.onclick = e => eliminarApartado(e))
            botonesAgregarCriterio.forEach(btnAgregarCriterio => btnAgregarCriterio.onclick = e => agregarCriterio(e))
            btnAgregarApartado.onclick = e => agregarApartado(e)
            btnGuardarCambios.onclick = guardarCambios
        }

        const capitalizeFirstLetter = text => text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()

        const editarCriterio = async e => {
            let criterio

            switch (e.target.tagName) {
                case "BUTTON":
                    criterio = e.target.parentElement.previousElementSibling
                    break
                case "svg":
                    criterio = e.target.parentElement.parentElement.previousElementSibling
                    break
                case "path":
                    criterio = e.target.parentElement.parentElement.parentElement.previousElementSibling
                    break
            }

            const continuarEdicion = await swal({
                title: "Editar criterio",
                text: "Ingrese el nuevo nombre del criterio:",
                content: {
                    element: "input",
                    attributes: {
                        value: capitalizeFirstLetter(criterio.innerText)
                    }
                },
                buttons: {
                    cancel: {
                        text: "Cancelar",
                        value: null,
                        visible: true,
                        className: "btn btn-danger",
                        closeModal: true,
                    },
                    confirm: {
                        text: "Renombrar apartado",
                        value: true,
                        visible: true,
                        className: "btn btn-success",
                        closeModal: true
                    }
                }
            })

            if (continuarEdicion) {
                const inputNuevoNombre = document.querySelector(".swal-content__input")
                let nuevoNombre = await inputNuevoNombre.value.trim()

                if (nuevoNombre.trim() != "" && nuevoNombre != null)
                    criterio.innerText = nuevoNombre
                else {
                    swal({
                        "title": "Error",
                        "text": "No se puede registrar un criterío en blanco",
                        "icon": "error"
                    })
                }
            }
        }

        const editarApartado = async e => {
            let apartado

            switch (e.target.tagName) {
                case "BUTTON":
                    apartado = e.target.parentElement.previousElementSibling
                    break
                case "svg":
                    apartado = e.target.parentElement.parentElement.previousElementSibling
                    break
                case "path":
                    apartado = e.target.parentElement.parentElement.parentElement.previousElementSibling
                    break
            }

            const continuarEdicion = await swal({
                title: "Editar apartado",
                text: "Ingrese el nuevo nombre del apartado:",
                content: {
                    element: "input",
                    attributes: {
                        value: capitalizeFirstLetter(apartado.innerText)
                    }
                },
                buttons: {
                    cancel: {
                        text: "Cancelar",
                        value: null,
                        visible: true,
                        className: "btn btn-danger",
                        closeModal: true,
                    },
                    confirm: {
                        text: "Renombrar apartado",
                        value: true,
                        visible: true,
                        className: "btn btn-success",
                        closeModal: true
                    }
                }
            })

            if (continuarEdicion) {
                const inputNuevoNombre = await document.querySelector(".swal-content__input")
                let nuevoNombre = await inputNuevoNombre.value.trim()

                if (nuevoNombre.trim() != "" && nuevoNombre != null)
                    apartado.innerText = nuevoNombre
                else {
                    swal({
                        "title": "Error",
                        "text": "No se puede registrar un apartado en blanco",
                        "icon": "error"
                    })
                }
            }
        }

        const eliminarCriterio = e => {
            switch (e.target.tagName) {
                case "BUTTON":
                    e.target.parentElement.parentElement.parentElement.remove()
                    break
                case "svg":
                    e.target.parentElement.parentElement.parentElement.parentElement.remove()
                    break
                case "path":
                    e.target.parentElement.parentElement.parentElement.parentElement.parentElement.remove()
                    break
            }
        }

        const eliminarOpcion = e => {
            let tablaOpciones
            switch (e.target.tagName) {
                case "BUTTON":
                    tablaOpciones = e.target.parentElement.parentElement.parentElement
                    e.target.parentElement.parentElement.remove()
                    break
                case "svg":
                    tablaOpciones = e.target.parentElement.parentElement.parentElement.parentElement
                    e.target.parentElement.parentElement.parentElement.remove()
                    break
                case "path":
                    tablaOpciones = e.target.parentElement.parentElement.parentElement.parentElement.parentElement
                    e.target.parentElement.parentElement.parentElement.parentElement.remove()
                    break
            }
            if (tablaOpciones.children[tablaOpciones.children.length - 1].children[0].children[0].innerText != "Agregar opción")
                crearBotonAgregarOpcion(tablaOpciones)
        }

        const agregarOpcion = e => {
            const tablaOpciones = e.target.parentElement.parentElement.parentElement
            //Celda para escribir la opción del criterio
            const celdaOpcion = document.createElement("td")
            celdaOpcion.classList.add("rubrica-editable__celda")

            const textAreaOpcion = document.createElement("textarea")
            textAreaOpcion.setAttribute("cols", "50")
            textAreaOpcion.setAttribute("rows", "4")
            textAreaOpcion.classList.add("form-control", "rubrica-editable__textarea")
            celdaOpcion.appendChild(textAreaOpcion)

            //Celda para escribir los puntos de la opción
            const celdaPuntos = document.createElement("td")
            celdaPuntos.classList.add("rubrica-editable__celda")
            const textareaPuntos = document.createElement("textarea")
            textareaPuntos.setAttribute("rows", "4")
            textareaPuntos.classList.add("form-control", "rubrica-editable__textarea")
            celdaPuntos.appendChild(textareaPuntos)

            //Celda con el boton para eliminar la opcion
            const celdaBotonEliminar = document.createElement("td")
            celdaBotonEliminar.classList.add("rubrica-editable__celda")
            const btnEliminar = document.createElement("button")
            btnEliminar.classList.add("btn", "btn-danger")
            btnEliminar.onclick = e => eliminarOpcion(e)
            const iconoEliminar = document.createElement("i")
            iconoEliminar.classList.add("fa-regular", "fa-trash-can")
            btnEliminar.appendChild(iconoEliminar)
            celdaBotonEliminar.appendChild(btnEliminar)

            //Fila con todas las celdas
            const filaNuevaOpcion = document.createElement("tr")
            filaNuevaOpcion.appendChild(celdaOpcion)
            filaNuevaOpcion.appendChild(celdaPuntos)
            filaNuevaOpcion.appendChild(celdaBotonEliminar)

            //Eliminar la fila actual con el boton de agregar opcion
            e.target.parentElement.parentElement.remove()

            //Agregar la nueva opción a la tabla 
            tablaOpciones.appendChild(filaNuevaOpcion)

            if (tablaOpciones.children.length < 5)
                crearBotonAgregarOpcion(tablaOpciones)
        }

        const crearBotonAgregarOpcion = tablaOpciones => {
            const celdaBotonAgregar = document.createElement("td")
            celdaBotonAgregar.setAttribute("colspan", "3")
            celdaBotonAgregar.classList.add("rubrica-editable__celda", "rubrica-editable__celda_sin-borde")
            const btnAgregar = document.createElement("button")
            btnAgregar.classList.add("btn", "btn-success")
            btnAgregar.innerText = "Agregar opción"
            btnAgregar.onclick = e => agregarOpcion(e)
            celdaBotonAgregar.appendChild(btnAgregar)

            const filaAgregarOpcion = document.createElement("tr")
            filaAgregarOpcion.appendChild(celdaBotonAgregar)
            tablaOpciones.appendChild(filaAgregarOpcion)
        }

        const eliminarApartado = async e => {
            switch (e.target.tagName) {
                case "BUTTON":
                    e.target.parentElement.parentElement.parentElement.remove()
                    break
                case "svg":
                    e.target.parentElement.parentElement.parentElement.parentElement.remove()
                    break
                case "path":
                    e.target.parentElement.parentElement.parentElement.parentElement.parentElement.remove()
                    break
            }
        }

        const guardarCambios = async () => {
            apartados = document.querySelectorAll("[data-contenedorApartado]")
            const criteriosBaseDatos = []
            let contadorApartados = 1
            apartados.forEach(apartado => {
                const nombreApartado = capitalizeFirstLetter(apartado.children[0].children[0].innerText)
                const tipoProyecto = document.querySelector(`input[name="tipoProyecto${contadorApartados++}"]:checked`).value
                const criteriosApartado = apartado.querySelectorAll(".criterio")
                const ponderacionApartado = apartado.children[0].children[2].children[0].children[0].value

                criteriosApartado.forEach(criterio => {
                    const criterioBaseDatos = {
                        criterio: criterio.children[0].children[0].innerText,
                        apartado: nombreApartado == "Sin apartado" ? null : nombreApartado,
                        ponderacion: criterio.children[1].children[0].children[0].value,
                        opcion1: null,
                        puntosopcion1: null,
                        opcion2: null,
                        puntosopcion2: null,
                        opcion3: null,
                        puntosopcion3: null,
                        opcion4: null,
                        puntosopcion4: null,
                        opcion5: null,
                        puntosopcion5: null,
                        tipoproyecto: tipoProyecto,
                        ponderacionapartado: ponderacionApartado
                    }

                    const opcionesCriterio = criterio.children[2].children[0].children[1].children

                    for (let i = 0; i < opcionesCriterio.length; i++) {
                        if (opcionesCriterio[i].children.length != 1) {
                            criterioBaseDatos[`opcion${i + 1}`] = opcionesCriterio[i].children[0].children[0].value
                            criterioBaseDatos[`puntosopcion${i + 1}`] = opcionesCriterio[i].children[1].children[0].value
                        }
                    }

                    criteriosBaseDatos.push(criterioBaseDatos)
                })
            })

            const datos = new FormData()
            datos.append("criterios", JSON.stringify(criteriosBaseDatos))
            datos.append("semestre", semestre)

            let peticion = await fetch("rubrica/actualizarRubrica", {
                method: "POST",
                body: datos
            })

            let respuesta = await peticion.json()

            if (respuesta) {
                swal({
                    "title": "Éxito",
                    "text": "Rúbrica actualizada correctamente",
                    "icon": "success"
                })
            }
            else {
                swal({
                    "title": "Error",
                    "text": "Ocurrió un error al actualizar la rúbrica. Intentelo de nuevo más tarde",
                    "icon": "error"
                })
            }
        }

        btnGuardarCambios.onclick = guardarCambios

        botonesEliminarOpcion.forEach(botonEliminar => botonEliminar.onclick = e => eliminarOpcion(e))
        botonesAgregarOpcion.forEach(btnAgregarOpcion => btnAgregarOpcion.onclick = e => agregarOpcion(e))
        botonesEliminarCriterio.forEach(btnEliminarCriterio => btnEliminarCriterio.onclick = e => eliminarCriterio(e))
        botonesEditarCriterio.forEach(btnEditarCriterio => btnEditarCriterio.onclick = e => editarCriterio(e))
        botonesEditarApartado.forEach(btnEditarApartado => btnEditarApartado.onclick = e => editarApartado(e))
        botonesEliminarApartado.forEach(btnEliminarApartado => btnEliminarApartado.onclick = e => eliminarApartado(e))
        botonesAgregarCriterio.forEach(btnAgregarCriterio => btnAgregarCriterio.onclick = e => agregarCriterio(e))
        btnAgregarApartado.onclick = e => agregarApartado(e)
    })
})()
