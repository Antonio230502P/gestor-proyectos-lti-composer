var tabla;
const btnMostrarContrasenia = document.querySelectorAll("[data-mostrarClave]")
const formularioAlumnos = document.querySelector("[data-formulario]")
const selectGeneracion = document.querySelector("select")
const errores = document.querySelectorAll(".formulario-datos__mensaje-error")
const inputs = document.querySelectorAll("input[type='text'], input[type='email'], input[type='password']")
const btnAgregarAlumno = document.querySelector("[data-agregarAlumno]")
const etiquetaContrasenia = document.querySelector("[data-etiquetaContrasenia]")
const etiquetaConfirmarContrasenia = document.querySelector("[data-etiquetaConfirmar]")
let operacion = ""
let idAlumno

btnAgregarAlumno.onclick = () => {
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
            if (formularioAlumnos.contrasenia.validity.valueMissing || formularioAlumnos.contrasenia.value.trim() == "") {
                hayErrores = true;
                errores[10].innerText = "Por favor, escriba su contraseña"
                formularioAlumnos.contrasenia.focus()
            }
            //Si no se ha confirmado la contraseña
            else if (formularioAlumnos.confirmar_contrasenia.value.trim() == "") {
                hayErrores = true;
                errores[11].innerText = "Por favor, confirme su contraseña"
                formularioAlumnos.confirmar_contrasenia.focus()
            }
            //Si las contraseñas no coinciden
            else if (formularioAlumnos.confirmar_contrasenia.value.trim() != formularioAlumnos.contrasenia.value.trim()) {
                hayErrores = true;
                errores[10].innerText = "Las contraseñas no coinciden"
                formularioAlumnos.contrasenia.focus()
            }
            break;
        case "editar":
            //Solo se van a aplicar las validaciones en caso de que se detecte algun valor en el campo de contraseña
            if (formularioAlumnos.contrasenia.value.trim() != "") {
                //Si no se ha confirmado la contraseña
                if (formularioAlumnos.confirmar_contrasenia.value.trim() == "") {
                    hayErrores = true;
                    errores[11].innerText = "Por favor, confirme su contraseña"
                    formularioAlumnos.confirmar_contrasenia.focus()
                }
                //Si las contraseñas no coinciden
                else if (formularioAlumnos.confirmar_contrasenia.value.trim() != formularioAlumnos.contrasenia.value.trim()) {
                    hayErrores = true;
                    errores[10].innerText = "Las contraseñas no coinciden"
                    formularioAlumnos.contrasenia.focus()
                }
            }
            break;
    }
    if (formularioAlumnos.usuario.validity.valueMissing || formularioAlumnos.usuario.value.trim() == "") {
        hayErrores = true;
        errores[9].innerText = "Por favor, escriba su usuario"
        formularioAlumnos.usuario.focus()
    }
    if (formularioAlumnos.email.validity.patternMismatch) {
        hayErrores = true;
        errores[8].innerText = "Por favor, escriba su correo institucional. Ejemplo: usuario@uaeh.edu.mx"
        formularioAlumnos.email.focus()
    }
    if (formularioAlumnos.telefono.validity.tooShort) {
        hayErrores = true;
        errores[7].innerText = "El número de teléfono debe de tener 10 digitos"
        formularioAlumnos.telefono.focus()
    }
    else if (!regexSoloNumeros.test(formularioAlumnos.telefono.value)) {
        hayErrores = true;
        errores[7].innerText = "El número de teléfono no puede contener letras ni símbolos"
        formularioAlumnos.telefono.focus()
    }

    // Validaciones para la generacion
    if (formularioAlumnos.generacion.value == "") {
        hayErrores = true;
        errores[5].innerText = "Por favor, seleccione su generacion"
        document.querySelector("#generacion").focus()
    }

    //Validaciones para el sexo
    if (formularioAlumnos.sexo.value == "") {
        hayErrores = true;
        errores[4].innerText = "Por favor, seleccione su sexo"
        document.querySelector("#hombre").focus()
    }
    //Validaciones para el nombre
    if (formularioAlumnos.nombre.validity.valueMissing || formularioAlumnos.nombre.value.trim() == "") {
        hayErrores = true;
        errores[3].innerText = "Por favor, escriba su nombre"
        formularioAlumnos.nombre.focus()
    }
    else if (!regexSoloLetras.test(formularioAlumnos.nombre.value)) {
        hayErrores = true;
        errores[3].innerText = "El nombre no puede contener números, símbolos o signos."
        formularioAlumnos.nombre.focus()
    }
    //Validaciones para el apellido materno
    if (formularioAlumnos.apellido_materno.validity.valueMissing || formularioAlumnos.apellido_materno.value.trim() == "") {
        hayErrores = true;
        errores[2].innerText = "Por favor, escriba su apellido materno"
        formularioAlumnos.apellido_materno.focus()
    }
    else if (!regexSoloLetras.test(formularioAlumnos.apellido_materno.value)) {
        hayErrores = true;
        errores[2].innerText = "El apellido materno no puede contener números, símbolos o signos."
        formularioAlumnos.apellido_materno.focus()
    }
    //Validaciones para el apellido paterno
    if (formularioAlumnos.apellido_paterno.validity.valueMissing || formularioAlumnos.apellido_paterno.value.trim() == "") {
        hayErrores = true;
        errores[1].innerText = "Por favor, escriba su apellido paterno"
        formularioAlumnos.apellido_paterno.focus()
    } else if (!regexSoloLetras.test(formularioAlumnos.apellido_paterno.value)) {
        hayErrores = true;
        errores[1].innerText = "El apellido paterno no puede contener números, símbolos o signos."
        formularioAlumnos.apellido_paterno.focus()
    }
    //Validaciones para el número de empleado
    if (formularioAlumnos.numero_cuenta.validity.valueMissing || formularioAlumnos.numero_cuenta.value.trim() == "") {
        hayErrores = true;
        errores[0].innerText = "Por favor, escriba su número de cuenta"
        formularioAlumnos.numero_cuenta.focus()
    } else if (!regexSoloNumeros.test(formularioAlumnos.numero_cuenta.value)) {
        hayErrores = true;
        errores[0].innerText = "El número de cuenta no puede contener letras ni símbolos"
        formularioAlumnos.numero_cuenta.focus()
    } else if (formularioAlumnos.numero_cuenta.validity.tooShort || formularioAlumnos.numero_cuenta.validity.tooLong) {
        hayErrores = true;
        errores[0].innerText = "El número de cuenta debe contener 6 digitos"
        formularioAlumnos.numero_cuenta.focus()
    }

    return hayErrores
}

btnMostrarContrasenia.forEach(boton => {
    boton.onclick = () => {
        if (formularioAlumnos.contrasenia.type === 'password') {
            formularioAlumnos.contrasenia.type = 'text'
            formularioAlumnos.confirmar_contrasenia.type = 'text'
            btnMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye-slash"></i>'
            btnMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye-slash"></i>'
        } else {
            formularioAlumnos.contrasenia.type = 'password'
            formularioAlumnos.confirmar_contrasenia.type = 'password'
            btnMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye"></i>'
            btnMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye"></i>'
        }
    }
})

formularioAlumnos.onchange = e => {
    switch (e.target.name) {
        case "generacion":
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

const tablaAlumnos = new DataTable("[data-tablaAlumnos]", configurarDataTable("alumnos", true, true))

//Funcion que se ejecuta al inicio
function init() {
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].oninput = () => {
            if (i <= 3)
                errores[i].innerText = ""
            else
                errores[i + 3].innerText = ""

            if (i == 0 || i == 1)
                inputs[5].value = ((inputs[1].value.at(0) !== undefined ? inputs[1].value.at(0) : "") + (inputs[1].value.at(1) !== undefined ? inputs[1].value.at(1) : "") + inputs[0].value + "@uaeh.edu.mx").toLowerCase()
        }
    }

    formularioAlumnos.contrasenia.oninput = () => {
        errores[10].innerText = ""
        errores[11].innerText = ""
    }

    formularioAlumnos.confirmar_contrasenia.oninput = () => {
        errores[10].innerText = ""
        errores[11].innerText = ""
    }

    mostrarform(false);
    formularioAlumnos.apellido_paterno.onkeypress = restringirSoloLetras
    formularioAlumnos.apellido_materno.onkeypress = restringirSoloLetras
    formularioAlumnos.nombre.onkeypress = restringirSoloLetras
    formularioAlumnos.telefono.onkeypress = restringirSoloNumeros
    formularioAlumnos.numero_cuenta.onkeypress = restringirSoloNumeros

    $("#formulario").on("submit", e => {
        e.preventDefault()
        if (!validarCampos()){
            if(operacion === "agregar"){
                agregarAlumno(e)
            } else if (operacion === "editar"){
                editarAlumno(e)
            }
        }
    })
}

//funcion limpiar
const limpiar = () => {
    $("#nombre").val("");
    $("#apellido_paterno").val("");
    $("#apellido_materno").val("");
    $("#direccion").val("");
    $("#telefono").val("");
    $("#email").val("@uaeh.edu.mx");
    $("#grado").val("");
    $("#usuario").val("");
    $("#contrasenia").val("");
    $("#confirmar_contrasenia").val("");
    $("#sexo").val("");
    document.querySelector("#hombre").checked = false
    document.querySelector("#mujer").checked = false

    document.querySelector("#alumno").checked = true
    document.querySelector("#administrador").checked = false

    $("#numero_cuenta").val("");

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
                formularioAlumnos.numero_cuenta.readOnly = false
                formularioAlumnos.numero_cuenta.classList.remove("formulario-datos__control_readonly")
                formularioAlumnos.numero_cuenta.focus()
                etiquetaContrasenia.innerHTML = "Contraseña (*):"
                etiquetaConfirmarContrasenia.innerHTML = "Confirmar contraseña (*):"
                break;
            case "editar":
                formularioAlumnos.numero_cuenta.readOnly = true
                formularioAlumnos.numero_cuenta.classList.add("formulario-datos__control_readonly")
                formularioAlumnos.apellido_paterno.focus()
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

const agregarAlumno = async e => {
    e.preventDefault()
    $("#btnGuardar").prop("disabled", true);
    let formData = new FormData(formularioAlumnos);

    let peticion = await fetch("alumnos/agregarAlumno", {
        "method": "POST",
        "body": formData
    })

    let alumnoAgregado = await peticion.json()

    if(alumnoAgregado){
        swal({
            "title": "Éxito",
            "text": "Alumno registrado correctamente",
            "icon": "success"
        }).then(() => {
            mostrarform(false);
            refrescarTabla()
            limpiar();
        })
    } else if(!alumnoAgregado){
        swal({
            "title": "Error",
            "text": `Ocurrió un error al tratar de registrar al alumno.\nError: ${respuesta}`,
            "icon": "error"
        })
    } else if (respuesta.includes("Duplicate entry")) {
        let variableDuplicada = ""

        if (respuesta.includes("alumnos.usuario_UNIQUE"))
            variableDuplicada = "nombre de usuario" //9
        if (respuesta.includes("alumnos.email_UNIQUE"))
            variableDuplicada = "correo electrónico" // 8
        if (respuesta.includes("alumnos.telefono_UNIQUE"))
            variableDuplicada = "número de teléfono" // 7
        if (respuesta.includes("alumnos.PRIMARY"))
            variableDuplicada = "número de cuenta" //0

        swal({
            "title": "Error",
            "text": `Ya existe un alumno con ese ${variableDuplicada}. Por favor modifiqué sus datos e intentelo nuevamente`,
            "icon": "error"
        }).then(() => {
            switch (variableDuplicada) {
                case "número de empleado":
                    formularioAlumnos.numero_cuenta.focus()
                    errores[0].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`
                    break
                case "número de teléfono":
                    formularioAlumnos.telefono.focus()
                    errores[7].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`
                    break
                case "correo electrónico":
                    formularioAlumnos.email.focus()
                    errores[8].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`
                    break
                case "nombre de usuario":
                    formularioAlumnos.usuario.focus()
                    errores[9].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`
                    break
            }
        })
    } else {
        swal({
            "title": "Error",
            "text": `Ocurrió un error al tratar de actualizar los datos.\nError: ${respuesta}`,
            "icon": "error"
        })
    }
}

const editarAlumno = async e => {
    e.preventDefault()
    $("#btnGuardar").prop("disabled", true);
    let formData = new FormData(formularioAlumnos);

    let peticion = await fetch("alumnos/editarAlumno", {
        "method": "POST",
        "body": formData
    })

    let alumnoAgregado = await peticion.json()

    if(alumnoAgregado){
        swal({
            "title": "Éxito",
            "text": "Datos del alumno actualizados correctamente",
            "icon": "success"
        }).then(() => {
            mostrarform(false);
            refrescarTabla()
            limpiar();
        })
    } else if(!alumnoAgregado){
        swal({
            "title": "Error",
            "text": `Ocurrió un error al tratar de actualizar los datos del alumno.\nError: ${respuesta}`,
            "icon": "error"
        })
    } else if (respuesta.includes("Duplicate entry")) {
        let variableDuplicada = ""

        if (respuesta.includes("alumnos.usuario_UNIQUE"))
            variableDuplicada = "nombre de usuario" //9
        if (respuesta.includes("alumnos.email_UNIQUE"))
            variableDuplicada = "correo electrónico" // 8
        if (respuesta.includes("alumnos.telefono_UNIQUE"))
            variableDuplicada = "número de teléfono" // 7
        if (respuesta.includes("alumnos.PRIMARY"))
            variableDuplicada = "número de cuenta" //0

        swal({
            "title": "Error",
            "text": `Ya existe un alumno con ese ${variableDuplicada}. Por favor modifiqué sus datos e intentelo nuevamente`,
            "icon": "error"
        }).then(() => {
            switch (variableDuplicada) {
                case "número de empleado":
                    formularioAlumnos.numero_cuenta.focus()
                    errores[0].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`
                    break
                case "número de teléfono":
                    formularioAlumnos.telefono.focus()
                    errores[7].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`
                    break
                case "correo electrónico":
                    formularioAlumnos.email.focus()
                    errores[8].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`
                    break
                case "nombre de usuario":
                    formularioAlumnos.usuario.focus()
                    errores[9].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`
                    break
            }
        })
    } else {
        swal({
            "title": "Error",
            "text": `Ocurrió un error al tratar de actualizar los datos.\nError: ${respuesta}`,
            "icon": "error"
        })
    }
}

const refrescarTabla = async () => {
    let peticion = await fetch("alumnos/obtenerAlumnos")

    alumnos = await peticion.json()

    tablaAlumnos.clear()

    // Añade las nuevas validaciones al DataTable
    alumnos.forEach(alumno => {
        tablaAlumnos.row.add([
            `
            <div class="tabla__contenedor-botones">
                <button class="btn btn-warning"
                    onclick="mostrar('${alumno.id}')">
                    <li class="fa fa-pencil"></li>
                </button>
                ${alumno.nivel_acceso == "0" ?
                `<button class="btn btn-primary" onclick="activar('${alumno.id}')">
                    <li class="fa fa-check"></li>
                </button>` :
                `<button class="btn btn-danger" onclick="desactivar('${alumno.id}')">
                    <li class="fa fa-close"></li>
                </button>`
            }
            </div>
            `,
            alumno.apellido_paterno,
            alumno.apellido_materno,
            alumno.nombre,
            `
            <div class="" style="text-align:center;">
                ${alumno.numero_cuenta}
            </div>
            `,
            alumno.sexo == "H" ? "Hombre" : "Mujer",
            alumno.generacion,
            alumno.telefono === null || alumno.telefono == ""? "Sin teléfono" : alumno.telefono,
            alumno.email === null || alumno.email == "" ? "Sin email" : alumno.email,
            alumno.nivel_acceso == "0" ? `<span class="label bg-red">Desactivado</span>` : `<span class="label bg-green">Activado</span>`

        ]).draw(false)  // Usa draw(false) para que no se recalcule la paginación cada vez que se añade una fila
    })
}

const mostrar = async idusuario => {
    idAlumno = idusuario
    operacion = "editar"

    let parametros = new FormData()
    parametros.append("id_alumno", idusuario)

    let peticion = await fetch("alumnos/obtenerDatosAlumno", {
        "method": "POST",
        "body": parametros
    })
    let datosAlumno = await peticion.json()

    mostrarform(true);

    $("#numero_cuenta").val(datosAlumno.numero_cuenta);
    $("#apellido_paterno").val(datosAlumno.apellido_paterno);
    $("#apellido_materno").val(datosAlumno.apellido_materno);
    $("#nombre").val(datosAlumno.nombre);

    formularioAlumnos.sexo.value = datosAlumno.sexo
    formularioAlumnos.estatus_academico.value = datosAlumno.regular

    $("#grado").val(datosAlumno.grado);
    $("#direccion").val(datosAlumno.direccion);
    $("#telefono").val(datosAlumno.telefono);
    $("#email").val(datosAlumno.email);
    $("#usuario").val(datosAlumno.usuario);
    $("#generacion").val(datosAlumno.generacion);
    $("#semestre").val(datosAlumno.semestre);

    switch (datosAlumno.nivel_acceso) {
        case "2":
            document.querySelector("#alumno").checked = true
            document.querySelector("#administrador").checked = false
            break
        case "4":
            document.querySelector("#alumno").checked = false
            document.querySelector("#administrador").checked = true
            break
    }
}

//funcion para descativar categorias
const desactivar = async idAlumno => {
    let respuestaConfirmacion = await swal({
        "title": "Confirmación",
        "text": "¿Desea dar de baja en el sistema a este alumno?",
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
        datos.append("id_alumno", idAlumno)
        datos.append("nivel_acceso", '0')
        let peticion = await fetch("alumnos/activarDesactivarAlumno", {
            "method": "POST",
            "body": datos
        })
        let alumnoDesactivado = peticion.json()

        if (alumnoDesactivado) {
            swal({
                "title": "Éxito",
                "text": "Ha dado de baja al alumno correctamente",
                "icon": "success"
            })
            refrescarTabla()
        }
        else {
            swal({
                "title": "Error",
                "text": `Ocurrió un error al tratar de dar de baja al alumno.\nError: ${e}`,
                "icon": "error"
            })
        }
    }
}

const activar = async idAlumno => {
    let respuestaConfirmacion = await swal({
        "title": "Confirmación",
        "text": "¿Desea dar de alta en el sistema a este alumno?",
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
        datos.append("id_alumno", idAlumno)
        datos.append("nivel_acceso", '2')
        let peticion = await fetch("alumnos/activarDesactivarAlumno", {
            "method": "POST",
            "body": datos
        })
        let alumnoActivado = peticion.json()

        if (alumnoActivado) {
            swal({
                "title": "Éxito",
                "text": "Ha dado de alta al alumno correctamente",
                "icon": "success"
            })

            refrescarTabla()
        }
        else {
            swal({
                "title": "Error",
                "text": `Ocurrió un error al tratar de dar de alta al alumno.\nError: ${e}`,
                "icon": "error"
            })
        }
    }
}

formularioAlumnos.onchange = e => {
    switch (e.target.name) {
        case "sexo":
            errores[4].innerHTML = ""
            break;
        case "generacion":
            errores[5].innerHTML = ""
            break;
    }
}

init();
