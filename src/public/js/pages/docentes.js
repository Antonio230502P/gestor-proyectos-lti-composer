var tabla;

const btnMostrarContrasenia = document.querySelectorAll("[data-mostrarClave]")
const formularioProfesores = document.querySelector("[data-formulario]")
const selectGrado = document.querySelector("select")
let opcionSeleccionada = new Array(selectGrado.children.length)
const errores = document.querySelectorAll(".formulario-datos__mensaje-error")
const inputs = document.querySelectorAll("input[type='text'], input[type='email'], input[type='password']")
const btnAgregarProfesor = document.querySelector("[data-agregarProfesor]")
const etiquetaContrasenia = document.querySelector("[data-etiquetaContrasenia]")
const etiquetaConfirmarContrasenia = document.querySelector("[data-etiquetaConfirmar]")
let operacion = ""

btnAgregarProfesor.onclick = () => {
    operacion = "agregar"
    mostrarform(true)
}

const validarCampos = () => {
    let hayErrores = false
    let regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]*$/;
    let regexSoloNumeros = /^[0-9]*$/;

    //Validar la contraseña únicamente si se va a hacer una inserción, en las actualizaciones se omite
    switch (operacion) {
        case "agregar":
            //Si no se ha ingresado la contraseña
            if (formularioProfesores.contrasenia.validity.valueMissing || formularioProfesores.contrasenia.value.trim() == "") {
                hayErrores = true;
                errores[10].innerText = "Por favor, escriba su contraseña"
                formularioProfesores.contrasenia.focus()
            }
            //Si no se ha confirmado la contraseña
            else if (formularioProfesores.confirmar_contrasenia.value.trim() == "") {
                hayErrores = true;
                errores[11].innerText = "Por favor, confirme su contraseña"
                formularioProfesores.confirmar_contrasenia.focus()
            }
            //Si las contraseñas no coinciden
            else if (formularioProfesores.confirmar_contrasenia.value.trim() != formularioProfesores.contrasenia.value.trim()) {
                hayErrores = true;
                errores[10].innerText = "Las contraseñas no coinciden"
                formularioProfesores.contrasenia.focus()
            }
            break;
        case "editar":
            //Solo se van a aplicar las validaciones en caso de que se detecte algun valor en el campo de contraseña
            if (formularioProfesores.contrasenia.value.trim() != "") {
                //Si no se ha confirmado la contraseña
                if (formularioProfesores.confirmar_contrasenia.value.trim() == "") {
                    hayErrores = true;
                    errores[11].innerText = "Por favor, confirme su contraseña"
                    formularioProfesores.confirmar_contrasenia.focus()
                }
                //Si las contraseñas no coinciden
                else if (formularioProfesores.confirmar_contrasenia.value.trim() != formularioProfesores.contrasenia.value.trim()) {
                    hayErrores = true;
                    errores[10].innerText = "Las contraseñas no coinciden"
                    formularioProfesores.contrasenia.focus()
                }
            }
            break;
    }

    //Validaciones para el campo de usuario
    if (formularioProfesores.usuario.validity.valueMissing || formularioProfesores.usuario.value.trim() == "") {
        hayErrores = true;
        errores[9].innerText = "Por favor, escriba su usuario"
        formularioProfesores.usuario.focus()
    }
    //Validaciones para el correo electrónico
    // if (formularioProfesores.email.validity.valueMissing || formularioProfesores.email.value.trim() == "") {
    //     hayErrores = true;
    //     errores[8].innerText = "Por favor, escriba su correo electrónico"
    //     formularioProfesores.email.focus()
    // }
    if (formularioProfesores.email.validity.patternMismatch) {
        hayErrores = true;
        errores[8].innerText = "Por favor, escriba su correo institucional. Ejemplo: usuario@uaeh.edu.mx"
        formularioProfesores.email.focus()
    }
    //Validaciones para el telefono
    // if (formularioProfesores.telefono.validity.valueMissing || formularioProfesores.telefono.value.trim() == "") {
    //     hayErrores = true;
    //     errores[7].innerText = "Por favor, escriba su teléfono"
    //     formularioProfesores.telefono.focus()
    // }
    if (formularioProfesores.telefono.validity.tooShort) {
        hayErrores = true;
        errores[7].innerText = "El número de teléfono debe de tener 10 digitos"
        formularioProfesores.telefono.focus()
    }
    else if (!regexSoloNumeros.test(formularioProfesores.telefono.value)) {
        hayErrores = true;
        errores[7].innerText = "El número de teléfono no puede contener letras ni símbolos"
        formularioProfesores.telefono.focus()
    }
    //Validaciones para la dirección
    // if (formularioProfesores.direccion.validity.valueMissing || formularioProfesores.direccion.value.trim() == "") {
    //     hayErrores = true;
    //     errores[6].innerText = "Por favor, escriba su direccion"
    //     formularioProfesores.direccion.focus()
    // }
    // //Validaciones para el grado académico
    if (formularioProfesores.grado.value == "") {
        hayErrores = true;
        errores[5].innerText = "Por favor, seleccione su grado académico"
        formularioProfesores.grado.focus()
    }
    //Validaciones para el sexo
    if (formularioProfesores.sexo.value == "") {
        hayErrores = true;
        errores[4].innerText = "Por favor, seleccione su sexo"
        document.querySelector("#hombre").focus()
    }
    //Validaciones para el nombre
    if (formularioProfesores.nombre.validity.valueMissing || formularioProfesores.nombre.value.trim() == "") {
        hayErrores = true;
        errores[3].innerText = "Por favor, escriba su nombre"
        formularioProfesores.nombre.focus()
    }
    else if (!regexSoloLetras.test(formularioProfesores.nombre.value)) {
        hayErrores = true;
        errores[3].innerText = "El nombre no puede contener números, símbolos o signos."
        formularioProfesores.nombre.focus()
    }
    //Validaciones para el apellido materno
    if (formularioProfesores.apellido_materno.validity.valueMissing || formularioProfesores.apellido_materno.value.trim() == "") {
        hayErrores = true;
        errores[2].innerText = "Por favor, escriba su apellido materno"
        formularioProfesores.apellido_materno.focus()
    }
    else if (!regexSoloLetras.test(formularioProfesores.apellido_materno.value)) {
        hayErrores = true;
        errores[2].innerText = "El apellido materno no puede contener números, símbolos o signos."
        formularioProfesores.apellido_materno.focus()
    }
    //Validaciones para el apellido paterno
    if (formularioProfesores.apellido_paterno.validity.valueMissing || formularioProfesores.apellido_paterno.value.trim() == "") {
        hayErrores = true;
        errores[1].innerText = "Por favor, escriba su apellido paterno"
        formularioProfesores.apellido_paterno.focus()
    } else if (!regexSoloLetras.test(formularioProfesores.apellido_paterno.value)) {
        hayErrores = true;
        errores[1].innerText = "El apellido paterno no puede contener números, símbolos o signos."
        formularioProfesores.apellido_paterno.focus()
    }
    //Validaciones para el número de empleado
    if (formularioProfesores.numero_empleado.validity.valueMissing || formularioProfesores.numero_empleado.value.trim() == "") {
        hayErrores = true;
        errores[0].innerText = "Por favor, escriba su número de empleado"
        formularioProfesores.numero_empleado.focus()
    } else if (!regexSoloNumeros.test(formularioProfesores.numero_empleado.value)) {
        hayErrores = true;
        errores[0].innerText = "El número de empleado no puede contener letras ni símbolos"
        formularioProfesores.numero_empleado.focus()
    } else if (formularioProfesores.numero_empleado.validity.tooShort || formularioProfesores.numero_empleado.validity.tooLong) {
        hayErrores = true;
        errores[0].innerText = "El número de empleado debe contener entre 4-5 digitos"
        formularioProfesores.numero_empleado.focus()
    }

    return hayErrores
}

btnMostrarContrasenia.forEach(boton => {
    boton.onclick = () => {
        if (formularioProfesores.contrasenia.type === 'password') {
            formularioProfesores.contrasenia.type = 'text'
            formularioProfesores.confirmar_contrasenia.type = 'text'
            btnMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye-slash"></i>'
            btnMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye-slash"></i>'
        } else {
            formularioProfesores.contrasenia.type = 'password'
            formularioProfesores.confirmar_contrasenia.type = 'password'
            btnMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye"></i>'
            btnMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye"></i>'
        }
    }
})

formularioProfesores.onchange = e => {
    switch (e.target.name) {
        case "sexo":
            errores[4].innerHTML = ""
            switch (e.target.value) {
                case "H":
                    selectGrado.removeAttribute("disabled")
                    selectGrado.innerHTML = `
                            <option value="" hidden disabled selected>Seleccione su grado académico</option>
                            <option value="Lic." ${selectGrado.value == "Lic." ? "selected" : ""}>Licenciado</option>
                            <option value="Ing." ${selectGrado.value == "Ing." ? "selected" : ""}>Ingeniero</option>
                            <option value="Mtro." ${selectGrado.value == "Mtro." || selectGrado.value == "Mtra." ? "selected" : ""}>Maestro</option>
                            <option value="Dr." ${selectGrado.value == "Dr." || selectGrado.value == "Dra." ? "selected" : ""}>Doctor</option>
                        `
                    break;
                case "M":
                    selectGrado.removeAttribute("disabled")
                    selectGrado.innerHTML = `
                            <option value="" hidden disabled selected>Seleccione su grado académico</option>
                            <option value="Lic." ${selectGrado.value == "Lic." ? "selected" : ""}>Licenciada</option>
                            <option value="Ing." ${selectGrado.value == "Ing." ? "selected" : ""}>Ingeniera</option>
                            <option value="Mtra." ${selectGrado.value == "Mtro." || selectGrado.value == "Mtra." ? "selected" : ""}>Maestra</option>
                            <option value="Dra." ${selectGrado.value == "Dr." || selectGrado.value == "Dra." ? "selected" : ""}>Doctora</option>
                        `
                    break;
            }
            break;
        case "grado":
            errores[5].innerHTML = ""
    }
}

const restringirSoloLetras = e => {
    let key = window.Event ? e.which : e.keyCode
    let char = String.fromCharCode(key)
    let regex = /^[a-zA-Z\u00E1\u00E9\u00ED\u00F3\u00FA\u00C1\u00C9\u00CD\u00D3\u00DA\u00F1\u00D1\s-]*$/
    if (!regex.test(char)) {
        e.preventDefault()
        return false
    }
}

const restringirSoloNumeros = e => {
    let key = window.Event ? e.which : e.keyCode
    let char = String.fromCharCode(key)
    let regex = /^[0-9]*$/

    // Detectar si la tecla presionada es Enter (código 13)
    if (key === 13)
        return true

    if (!regex.test(char)) {
        e.preventDefault()
        return false
    }
}

const configurarDataTable = (datosAlmacena, paginacion, ordenamiento) => {
    return {
        responsive: true,
        rowCallback: (row, data, index) => {
            // Aquí puedes aplicar clases o estilos personalizados a las filas
            $(row).addClass('tabla__fila-contenido');
            $(row).find('td').addClass('tabla__celda');
        },
        orderCellsTop: true,
        order: [], //Evitar el ordenamiento inicial de los datos
        language: {
            lengthMenu: `Mostrar _MENU_ ${datosAlmacena} por página`,
            info: `${paginacion ? `Mostrando _START_ a _END_ de _TOTAL_ ${datosAlmacena}` : ""}`,
            infoEmpty: `Mostrando 0 a 0 de 0 ${datosAlmacena}`,
            infoFiltered: `(filtrado de _MAX_ ${datosAlmacena} totales)`,
            paginate: {
                first: `Primera`,
                last: `Última`,
                next: `Siguiente`,
                previous: `Anterior`
            },
            zeroRecords: `No se encontraron ${datosAlmacena}`,
            emptyTable: `No hay datos disponibles en la tabla`,
            loadingRecords: `Cargando...`,
            processing: `Procesando...`,
            search: `Buscar:`
        },
        searching: true, // Desactiva la barra de búsqueda
        lengthMenu: [5, 10, 15, 20], //Cantidades de registros que se mostraran
        autoWidth: false, // Asegura que DataTables no ajuste automáticamente el ancho
        fixedColumns: true, // Asegura que las columnas se mantengan fijas si es necesario,
        ordering: ordenamiento, // Desactiva el ordenamiento por columnas
        paging: paginacion // Desactiva la paginación
    }
}

const tablaDocentes = new DataTable("[data-tablaDocentes]", configurarDataTable("docentes", true, true))

//Funcion que se ejecuta al inicio
function init() {
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].oninput = () => {
            if (i <= 3)
                errores[i].innerText = ""
            else
                errores[i + 2].innerText = ""
        }
    }

    formularioProfesores.contrasenia.oninput = () => {
        errores[10].innerText = ""
        errores[11].innerText = ""
    }

    formularioProfesores.confirmar_contrasenia.oninput = () => {
        errores[10].innerText = ""
        errores[11].innerText = ""
    }

    mostrarform(false);
    formularioProfesores.apellido_paterno.onkeypress = restringirSoloLetras
    formularioProfesores.apellido_materno.onkeypress = restringirSoloLetras
    formularioProfesores.nombre.onkeypress = restringirSoloLetras
    formularioProfesores.telefono.onkeypress = restringirSoloNumeros
    formularioProfesores.numero_empleado.onkeypress = restringirSoloNumeros

    $("#formulario").on("submit", function (e) {
        e.preventDefault()
        if (!validarCampos()){
            if(operacion === "agregar"){
                agregarDocente(e)
            } else if (operacion === "editar"){
                editarDocente(e)
            }
        }
    })
}

//funcion limpiar
function limpiar() {
    $("#nombre").val("");
    $("#apellido_paterno").val("");
    $("#apellido_materno").val("");
    $("#direccion").val("");
    $("#telefono").val("");
    $("#email").val("");
    $("#grado").val("");
    selectGrado.setAttribute("disabled", true)
    selectGrado.innerHTML = `<option value="" hidden disabled selected>Primero seleccione su sexo</option>`
    opcionSeleccionada = [null]
    $("#usuario").val("");
    $("#contrasenia").val("");
    $("#confirmar_contrasenia").val("");
    $("#sexo").val("");
    document.querySelector("#hombre").checked = false
    document.querySelector("#mujer").checked = false

    document.querySelector("#profesor").checked = true
    document.querySelector("#administrador").checked = false

    $("#numero_empleado").val("");

    errores.forEach(error => error.innerText = "")

}

//funcion mostrar formulario
function mostrarform(flag) {
    if (flag) {
        limpiar();
        $("#listadoregistros").hide();
        $("#formularioregistros").show();
        $("#btnGuardar").prop("disabled", false);
        $("#btnagregar").hide()

        switch (operacion) {
            case "agregar":
                formularioProfesores.numero_empleado.readOnly = false
                formularioProfesores.numero_empleado.classList.remove("formulario-datos__control_readonly")
                formularioProfesores.numero_empleado.focus()
                etiquetaContrasenia.innerHTML = "Contraseña (*):"
                etiquetaConfirmarContrasenia.innerHTML = "Confirmar contraseña (*):"
                break;
            case "editar":
                formularioProfesores.numero_empleado.readOnly = true
                formularioProfesores.numero_empleado.classList.add("formulario-datos__control_readonly")
                formularioProfesores.apellido_paterno.focus()
                etiquetaContrasenia.innerHTML = "Contraseña:"
                etiquetaConfirmarContrasenia.innerHTML = "Confirmar contraseña:"
                break;
        }
    }
    else {
        $("#listadoregistros").show();
        $("#formularioregistros").hide();
        $("#btnagregar").show();
    }
}

//Funcion cancelarform
function cancelarform() {
    limpiar();
    mostrarform(false);
}

const agregarDocente = async e => {
    e.preventDefault()
    $("#btnGuardar").prop("disabled", true);
    var formData = new FormData(formularioProfesores);

    let peticion = await fetch("docentes/agregarDocente", {
        "method": "POST",
        "body": formData
    })

    let docenteAgregado = await peticion.json()

    if (docenteAgregado) {
        swal({
            "title": "Éxito",
            "text": "Profesor registrado correctamente",
            "icon": "success"
        }).then(() => {
            mostrarform(false)
            refrescarTabla()
            limpiar()
        })
    } else if (!docenteAgregado) {
        swal({
            "title": "Error",
            "text": `Ocurrió un error inesperado al tratar de registrar al docente. Intentelo de nuevo más tarde.\nError: ${respuesta}`,
            "icon": "error"
        })
    } else if (respuesta.includes("Duplicate entry")) {
        let variableDuplicada = ""

        if (respuesta.includes("profesores.usuario_UNIQUE"))
            variableDuplicada = "nombre de usuario" //9
        if (respuesta.includes("profesores.email_UNIQUE"))
            variableDuplicada = "correo electrónico" // 8
        if (respuesta.includes("profesores.telefono_UNIQUE"))
            variableDuplicada = "número de teléfono" // 7
        if (respuesta.includes("profesores.PRIMARY"))
            variableDuplicada = "número de empleado" //0

        swal({
            "title": "Error",
            "text": `Ya existe un docente con ese ${variableDuplicada}. Por favor modifiqué sus datos e intentelo nuevamente`,
            "icon": "error"
        }).then(() => {
            switch (variableDuplicada) {
                case "número de empleado":
                    formularioProfesores.numero_empleado.focus()
                    errores[0].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                    break
                case "número de teléfono":
                    formularioProfesores.telefono.focus()
                    errores[7].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                    break
                case "correo electrónico":
                    formularioProfesores.email.focus()
                    errores[8].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                    break
                case "nombre de usuario":
                    formularioProfesores.usuario.focus()
                    errores[9].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                    break
            }
        })
    }
}

const editarDocente = async e => {
    e.preventDefault()
    $("#btnGuardar").prop("disabled", true);
    var formData = new FormData(formularioProfesores);

    let peticion = await fetch("docentes/editarDocente", {
        "method": "POST",
        "body": formData
    })

    let docenteModificado = await peticion.json()

    if (docenteModificado) {
        swal({
            "title": "Éxito",
            "text": "Datos del docente actualizados correctamente",
            "icon": "success"
        }).then(() => {
            mostrarform(false)
            refrescarTabla()
            limpiar()
        })
    } else if (!docenteModificado) {
        swal({
            "title": "Error",
            "text": `Ocurrió un error inesperado al tratar de modificar los datos del docente. Intentelo de nuevo más tarde.\nError: ${respuesta}`,
            "icon": "error"
        })
    } else if (respuesta.includes("Duplicate entry")) {
        let variableDuplicada = ""

        if (respuesta.includes("profesores.usuario_UNIQUE"))
            variableDuplicada = "nombre de usuario" //9
        if (respuesta.includes("profesores.email_UNIQUE"))
            variableDuplicada = "correo electrónico" // 8
        if (respuesta.includes("profesores.telefono_UNIQUE"))
            variableDuplicada = "número de teléfono" // 7
        if (respuesta.includes("profesores.PRIMARY"))
            variableDuplicada = "número de empleado" //0

        swal({
            "title": "Error",
            "text": `Ya existe un docente con ese ${variableDuplicada}. Por favor modifiqué sus datos e intentelo nuevamente`,
            "icon": "error"
        }).then(() => {
            switch (variableDuplicada) {
                case "número de empleado":
                    formularioProfesores.numero_empleado.focus()
                    errores[0].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                    break
                case "número de teléfono":
                    formularioProfesores.telefono.focus()
                    errores[7].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                    break
                case "correo electrónico":
                    formularioProfesores.email.focus()
                    errores[8].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                    break
                case "nombre de usuario":
                    formularioProfesores.usuario.focus()
                    errores[9].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`
                    break
            }
        })
    }
}

const refrescarTabla = async () => {
    let peticion = await fetch("docentes/obtenerDocentes", {
        "method": "POST"
    })

    docentes = await peticion.json()

    tablaDocentes.clear()

    // Añade las nuevas validaciones al DataTable
    docentes.forEach(docente => {
        tablaDocentes.row.add([
            `
            <div class="tabla__contenedor-botones">
                <button class="btn btn-warning"
                    onclick="mostrar('${docente.numero_empleado}')">
                    <li class="fa fa-pencil"></li>
                </button>
                ${docente.nivel_acceso == "0" ?
                `<button class="btn btn-primary" onclick="activar('${docente.numero_empleado}')">
                    <li class="fa fa-check"></li>
                </button>` :
                `<button class="btn btn-danger" onclick="desactivar('${docente.numero_empleado}')">
                    <li class="fa fa-close"></li>
                </button>`
            }
            </div>
            `,
            docente.grado,
            docente.apellido_paterno,
            docente.apellido_materno,
            docente.nombre,
            `
            <div class="" style="text-align:center;">
                ${docente.numero_empleado}
            </div>
            `,
            docente.sexo == "H" ? "Hombre" : "Mujer",
            docente.direccion === null || docente.direccion == "" ? "Sin dirección" : docente.direccion,
            docente.telefono === null || docente.telefono == "" ? "Sin teléfono" : docente.telefono,
            docente.email === null || docente.email == "" ? "Sin email" : docente.email,
            docente.nivel_acceso == "0" ? `<span class="label bg-red">Desactivado</span>` : `<span class="label bg-green">Activado</span>`

        ]).draw(false)  // Usa draw(false) para que no se recalcule la paginación cada vez que se añade una fila
    })
}

const mostrar = async idusuario => {
    operacion = "editar"

    let id = new FormData()
    id.append("id", idusuario)

    let peticion = await fetch("docentes/obtenerDatosDocente", {
        "method": "POST",
        "body": id
    })
    let datosDocente = await peticion.json()

    mostrarform(true);

    $("#numero_empleado").val(datosDocente.numero_empleado);
    $("#apellido_paterno").val(datosDocente.apellido_paterno);
    $("#apellido_materno").val(datosDocente.apellido_materno);
    $("#nombre").val(datosDocente.nombre);

    formularioProfesores.sexo.value = datosDocente.sexo

    switch (datosDocente.sexo) {
        case "H":
            selectGrado.removeAttribute("disabled")
            selectGrado.innerHTML = `
                <option value="Lic." ${selectGrado.value == "Lic." ? "selected" : ""}>Licenciado</option>
                <option value="Ing." ${selectGrado.value == "Ing." ? "selected" : ""}>Ingeniero</option>
                <option value="Mtro." ${selectGrado.value == "Mtro." || selectGrado.value == "Mtra." ? "selected" : ""}>Maestro</option>
                <option value="Dr." ${selectGrado.value == "Dr." || selectGrado.value == "Dra." ? "selected" : ""}>Doctor</option>
            `
            break;
        case "M":
            selectGrado.removeAttribute("disabled")
            selectGrado.innerHTML = `
                <option value="Lic." ${selectGrado.value == "Lic." ? "selected" : ""}>Licenciada</option>
                <option value="Ing." ${selectGrado.value == "Ing." ? "selected" : ""}>Ingeniera</option>
                <option value="Mtra." ${selectGrado.value == "Mtro." || selectGrado.value == "Mtra." ? "selected" : ""}>Maestra</option>
                <option value="Dra." ${selectGrado.value == "Dr." || selectGrado.value == "Dra." ? "selected" : ""}>Doctora</option>
            `
            break;
    }

    $("#grado").val(datosDocente.grado);
    $("#direccion").val(datosDocente.direccion);
    $("#telefono").val(datosDocente.telefono);
    $("#email").val(datosDocente.email);
    $("#usuario").val(datosDocente.usuario);

    switch (datosDocente.nivel_acceso) {
        case "1":
            document.querySelector("#profesor").checked = true
            document.querySelector("#administrador").checked = false
            break
        case "3":
            document.querySelector("#profesor").checked = false
            document.querySelector("#administrador").checked = true
            break
    }
}

//funcion para descativar categorias
const desactivar = async numero_empleado => {
    let respuestaConfirmacion = await swal({
        "title": "Confirmación",
        "text": "¿Desea dar de baja en el sistema a este docente?",
        "icon": "warning",
        "buttons": {
            cancel: {
                text: "Cancelar",
                value: null,
                visible: true,
                className: "",
                closeModal: true,
            },
            confirm: {
                text: "Sí",
                value: true,
                visible: true,
                className: "",
                closeModal: true
            }
        }
    })

    if (respuestaConfirmacion) {
        let datos = new FormData()
        datos.append("numero_empleado", numero_empleado)
        datos.append("nivel_acceso", '0')
        let peticion = await fetch("docentes/activarDesactivarDocente", {
            "method": "POST",
            "body": datos
        })
        let docenteDesactivado = peticion.json()

        if (docenteDesactivado) {
            swal({
                "title": "Éxito",
                "text": "Ha dado de baja al docente correctamente",
                "icon": "success"
            })
            refrescarTabla()
        }
        else {
            swal({
                "title": "Error",
                "text": `Ocurrió un error al tratar de dar de baja al docente.\nError: ${e}`,
                "icon": "error"
            })
        }
    }
}

const activar = async numero_empleado => {
    let respuestaConfirmacion = await swal({
        "title": "Confirmación",
        "text": "¿Desea dar de alta en el sistema a este docente?",
        "icon": "warning",
        "buttons": {
            cancel: {
                text: "Cancelar",
                value: null,
                visible: true,
                className: "",
                closeModal: true,
            },
            confirm: {
                text: "Sí",
                value: true,
                visible: true,
                className: "",
                closeModal: true
            }
        }
    })

    if (respuestaConfirmacion) {
        let datos = new FormData()
        datos.append("numero_empleado", numero_empleado)
        datos.append("nivel_acceso", '1')
        let peticion = await fetch("docentes/activarDesactivarDocente", {
            "method": "POST",
            "body": datos
        })
        let docenteActivado = peticion.json()

        if (docenteActivado) {
            swal({
                "title": "Éxito",
                "text": "Ha dado de alta al docente correctamente",
                "icon": "success"
            })

            refrescarTabla()
        }
        else {
            swal({
                "title": "Error",
                "text": `Ocurrió un error al tratar de dar de alta al docente.\nError: ${e}`,
                "icon": "error"
            })
        }
    }
}

init();
