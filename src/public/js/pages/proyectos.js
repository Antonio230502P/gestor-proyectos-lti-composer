var tabla;
const inputNombreProyecto = document.querySelector("#Nombre")
const erroresValidaciones = document.querySelectorAll(".formulario-datos__mensaje-error")
const selectsFormulario = document.querySelectorAll("[data-selectFormulario]")
const formulario = document.querySelector("[data-formulario]")
const filtroProyecto = document.querySelector("[data-filtroProyecto]")
let proyectos
let opciones

$("[data-selectFormulario='1']").select2({ width: "100%" })
$("[data-selectFormulario='2']").select2({ width: "100%" })
$("[data-selectFormulario='3']").select2({ width: "100%" })
$("[data-selectFormulario='4']").select2({ width: "100%" })
$("[data-selectFormulario='5']").select2({ width: "100%" })
$("[data-selectFormulario='6']").select2({ width: "100%" })
$("[data-selectFormulario='7']").select2({ width: "100%" })

const ordenarProyectosAlfabeticamente = () => {
    opciones = Array.from(filtroProyecto.options);
    opciones.sort((a, b) => a.text.localeCompare(b.text));
    filtroProyecto.innerHTML = `<option value="">Todos</option>`;
    opciones.forEach(opcion => filtroProyecto.add(opcion));
    filtroProyecto.value = ""
}

ordenarProyectosAlfabeticamente()

const filtros = [
    $("[data-filtro='proyecto']"),
    $("[data-filtro='alumno']"),
    $("[data-filtro='semestre']"),
    $("[data-filtro='condicion']"),
    $("[data-filtro='profesor']")
]

const normalizarTexto = texto => {
    return texto
        .normalize("NFD") // Normaliza el texto a su forma de descomposición (NFD: Normalization Form Canonical Decomposition)
        .replace(/[\u0300-\u036f]/g, "") // Elimina los acentos
        .toLowerCase() // Convierte todo a minúsculas
        .trim(); // Elimina espacios al principio y al final
}

// Asumiendo que tienes una tabla DataTable inicializada llamada tablaProyectos
$.fn.dataTable.ext.search.push(
    function (settings, data, dataIndex) {
        // Tomar los valores de los filtros
        let valorFiltroProfesor = filtros[4].val(); // Valor del filtro seleccionado
        let valorFiltroCondicion = filtros[3].val(); // Filtro para la columna de condición (Regular/Irregular)

        // Normalizar el valor del filtro (convertir a minúsculas y eliminar espacios)
        let valorFiltroProfesorNormalizado = normalizarTexto(valorFiltroProfesor)
        let valorFiltroCondicionNormalizado = normalizarTexto(valorFiltroCondicion);

        // Filtrar columnas específicas (4, 5 y 6 en este caso)
        if (valorFiltroProfesorNormalizado) {
            let columna5 = (data[5] || '').trim().toLowerCase(); // Normalizar columna 4
            let columna6 = (data[6] || '').trim().toLowerCase(); // Normalizar columna 5
            let columna7 = (data[7] || '').trim().toLowerCase(); // Normalizar columna 6

            // Buscar el valor en las tres columnas y regresar true si al menos una coincide
            if (columna5.includes(valorFiltroProfesorNormalizado) || columna6.includes(valorFiltroProfesorNormalizado) || columna7.includes(valorFiltroProfesorNormalizado)) {
                return true;
            }
            return false; // Si no coincide, excluir la fila
        }

        // Filtrar por condición exacta (Regular o Irregular) en la columna 3
        if (valorFiltroCondicionNormalizado) {
            let columnaCondicion = normalizarTexto(data[4] || ''); // Normalizar columna de condición

            // Coincidencia exacta para "Regular" o "Irregular"
            if (columnaCondicion !== valorFiltroCondicionNormalizado) {
                return false; // Excluir si no coincide exactamente
            }
        }

        return true; // Si no hay filtro, no excluir ninguna fila
    }
);

// Luego puedes agregar los listeners de tus filtros
filtros.forEach((filtro, posicion) => {
    filtro.select2({
        width: '100%'
    });
    filtro.on('select2:select', () => {
        if (posicion <= 3) {
            // Filtro individual por columna
            tablaProyectos.column(posicion + 1).search(filtro.val(), false).draw();
        } else if (posicion == 4) {
            // Redibujar la tabla cuando cambies el filtro en las columnas 4, 5, 6
            tablaProyectos.draw();
        }
    });
});

//Limpieza de errores
inputNombreProyecto.oninput = () => erroresValidaciones[0].innerHTML = ""
selectsFormulario[4].onchange = () => erroresValidaciones[2].innerHTML = ""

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
            processing: `Procesando...`
        },
        searching: true, // Desactiva la barra de búsqueda
        lengthMenu: [5, 10, 15, 20], //Cantidades de registros que se mostraran
        autoWidth: false, // Asegura que DataTables no ajuste automáticamente el ancho
        fixedColumns: true, // Asegura que las columnas se mantengan fijas si es necesario,
        ordering: ordenamiento, // Desactiva el ordenamiento por columnas
        paging: paginacion // Desactiva la paginación
    }
}

const tablaProyectos = new DataTable("[data-tablaProyectos]", configurarDataTable("proyectos", true, true))

//Funcion que se ejecuta al inicio
function init() {
    mostrarform(false);
    // listar();

    $("#formulario").on("submit", e => {
        guardaryeditar(e);
    })

    $("#qrmuestra").hide();

}

//funcion limpiar
function limpiar() {
    $("#Nombre").val("").trigger('change');
    $("#Director").val("").trigger('change');
    $("#Codirector").val("").trigger('change');
    $("#Sinodal1").val("").trigger('change');
    $("#Sinodal2").val("").trigger('change');
    $("#alumno1").val("").trigger('change');
    $("#alumno2").val("").trigger('change');
    $("#semestre").val("5").trigger('change');
    $("#regular").val("1").trigger('change');

    // $("#qrmuestra").attr("src", "");
    // $("#qractual").val("");

    $("#idproyecto").val("");

    erroresValidaciones.forEach(errorValidacion => errorValidacion.innerHTML = "")

}

//funcion mostrar formulario
function mostrarform(flag) {
    limpiar();

    if (flag) {
        $("#listadoregistros").hide();
        $("#formularioregistros").show();
        $("#btnGuardar").prop("disabled", false);
        $("#btnagregar").hide();
        $("[data-btnHabilitar]").hide();
        $("[data-btnDeshabilitar]").hide();
        inputNombreProyecto.focus()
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

const validaciones = () => {
    let hayErrores = false
    //Validación del alummo
    if (selectsFormulario[5].value == "") {
        erroresValidaciones[3].innerHTML = "Por favor, seleccione el alumno del proyecto"
        selectsFormulario[5].focus()
        hayErrores = true
    }

    //Validación del nombre del proyecto
    if (inputNombreProyecto.value == null || inputNombreProyecto.value.trim() == "") {
        erroresValidaciones[0].innerHTML = "Por favor, ingrese el nombre del proyecto"
        inputNombreProyecto.focus()
        hayErrores = true
    }

    return hayErrores
}

//funcion para guardar o editar
const guardaryeditar = async e => {
    e.preventDefault(); //No se activará la acción predeterminada del evento

    //Si no hay errores
    if (!validaciones()) {
        // $("#btnGuardar").prop("disabled", true);
        var formData = new FormData(formulario);

        let peticion = await fetch("proyectos/guardarYEditar", {
            "method": "POST",
            "body": formData
        });

        let respuesta = await peticion.json()

        switch (respuesta) {
            case "Proyecto registrado":
                await swal({
                    "title": "Éxito",
                    "text": "Proyecto registrado correctamente",
                    "icon": "success"
                })
                refrescarTabla()
                mostrarform(false);
                limpiar();
                peticion = await fetch("proyectos/obtenerProyectos", {
                    "method": "POST"
                })

                proyectos = await peticion.json()

                filtroProyecto.innerHTML = ""
                proyectos.forEach(proyecto => {
                    filtroProyecto.innerHTML += `
                        <option value="${proyecto.nombre_proyecto}">
                            ${proyecto.nombre_proyecto}
                        </option>
                    `
                })
                ordenarProyectosAlfabeticamente()
                break;
            case "Proyecto actualizado":
                swal({
                    "title": "Éxito",
                    "text": "Proyecto actualizado correctamente",
                    "icon": "success"
                })
                refrescarTabla()
                mostrarform(false);
                limpiar();
                peticion = await fetch("proyectos/obtenerProyectos", {
                    "method": "POST"
                })

                proyectos = await peticion.json()

                filtroProyecto.innerHTML = ""
                proyectos.forEach(proyecto => {
                    filtroProyecto.innerHTML += `
                        <option value="${proyecto.nombre_proyecto}">
                            ${proyecto.nombre_proyecto}
                        </option>
                    `
                })
                ordenarProyectosAlfabeticamente()
                break;
            default:
                swal({
                    "title": "Error",
                    "text": `Ha ocurrido un error:\n${respuesta}`,
                    "icon": "error"
                })
                // $("#btnGuardar").prop("disabled", false);
                break;
        }
    }
    let peticion = await fetch("proyectos/obtenerProyectos", {
        "method": "POST"
    })
}

const refrescarTabla = async () => {
    let peticion = await fetch("proyectos/obtenerProyectos", {
        "method": "POST"
    })

    proyectos = await peticion.json()

    tablaProyectos.clear()

    // Añade las nuevas validaciones al DataTable
    proyectos.forEach(proyecto => {
        tablaProyectos.row.add([
            `
                <div class="tabla__contenedor-botones">
                    <button class="btn btn-warning"
                        onclick="mostrar('${proyecto.id_proyecto}')">
                        <li class="fa fa-pencil"></li>
                    </button>
                    ${proyecto.estado == "1" ?
                `<button class="btn btn-danger" onclick="desactivar('${proyecto.id_proyecto}')">
                        <li class="fa fa-close"></li>
                    </button>` :
                `<button class="btn btn-primary" onclick="activar('${proyecto.id_proyecto}')">
                        <li class="fa fa-check"></li>
                    </button>`}
                </div>
            `,
            proyecto.nombre_proyecto,
            proyecto.alumno2 === null ? proyecto.alumno1 : `${proyecto.alumno1}, ${proyecto.alumno2}`,
            `<div style="text-align: center;">${proyecto.semestre}</div>`,
            proyecto.regular == "1" ? "Regular" : "Irregular",
            proyecto.director === null ? "Sin asignar" : proyecto.director,
            proyecto.codirector === null ? "Sin asignar" : proyecto.codirector,
            proyecto.sinodal1 === null ? "Sin asignar" : proyecto.sinodal1,
            proyecto.sinodal2 === null ? "Sin asignar" : proyecto.sinodal2,
            `<img data-qr="${proyecto.id_proyecto}" alt="QR Code">`,
            proyecto.estado == "1" ? `<span class="label bg-green">Activado</span>` : `<span class="label bg-red">Desactivado</span>`
        ]).draw(false)  // Usa draw(false) para que no se recalcule la paginación cada vez que se añade una fila
    })
}

const mostrar = async idproyecto => {
    let id = new FormData()
    id.append("id_proyecto", idproyecto)

    let peticion = await fetch("proyectos/obtenerInformacionProyecto", {
        "method": "POST",
        "body": id
    })

    let datosProyecto = await peticion.json()

    console.log(datosProyecto)

    mostrarform(true)

    $("#Nombre").val(datosProyecto.nombre_proyecto).trigger('change')
    $("#Director").val(datosProyecto.id_director).trigger('change')
    $("#Codirector").val(datosProyecto.id_codirector).trigger('change')
    $("#Sinodal1").val(datosProyecto.id_sinodal_1).trigger('change')
    $("#semestre").val(datosProyecto.semestre == "" ? "5" : datosProyecto.semestre).trigger('change')
    $("#regular").val(datosProyecto.regular).trigger('change')

    $("#Sinodal2").val(datosProyecto.id_sinodal_2).trigger('change')
    $("#alumno1").val(datosProyecto.id_alumno_1).trigger('change')
    $("#alumno2").val(datosProyecto.id_alumno_2).trigger('change')
    $("#idproyecto").val(idproyecto).trigger('change')

}

//funcion para descativar categorias
const desactivar = async idproyecto => {
    let respuestaConfirmacion = await swal({
        "title": "Confirmación",
        "text": "¿Está seguro de desactivar este proyecto?",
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
        let id_proyecto = new FormData()
        id_proyecto.append("id_proyecto", idproyecto)

        let peticion = await fetch("proyectos/desactivarProyecto", {
            "method": "POST",
            "body": id_proyecto
        })

        let proyectoDesactivado = await peticion.json()

        if (proyectoDesactivado) {
            swal({
                "title": "Éxito",
                "text": "Proyecto desactivado correctamente",
                "icon": "success"
            })
            refrescarTabla()
        }
        else {
            swal({
                "title": "Error",
                "text": `Ocurrió un error al tratar de desactivar el proyecto.\nError: ${e}`,
                "icon": "error"
            })
        }
    }
}

const activar = async idproyecto => {
    let respuestaConfirmacion = await swal({
        "title": "Confirmación",
        "text": "¿Está seguro de activar este proyecto?",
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
        let id_proyecto = new FormData()
        id_proyecto.append("id_proyecto", idproyecto)

        let peticion = await fetch("proyectos/activarProyecto", {
            "method": "POST",
            "body": id_proyecto
        })

        let proyectoActivado = await peticion.json()

        if (proyectoActivado) {
            swal({
                "title": "Éxito",
                "text": "Proyecto activado correctamente",
                "icon": "success"
            })
            refrescarTabla()
        }
        else {
            swal({
                "title": "Error",
                "text": `Ocurrió un error al tratar de activar el proyecto.\nError: ${e}`,
                "icon": "error"
            })
        }
    }
}

const generarCodigosQR = () => {
    const codigosQR = document.querySelectorAll("[data-qr]")
    const host = "https://coordinacionlti.serv00.net/"

    codigosQR.forEach(codigoQR => {
        new QRious({
            element: codigoQR,
            value: `${host}?id=${codigoQR.dataset.qr}`, // La URL o el texto
            size: 100,
            backgroundAlpha: 1, // 0 para fondo transparente
            foreground: "black", // Color del QR
            level: "H", // Puede ser L,M,Q y H (L es el de menor nivel, H el mayor)
        });
    })
}

init();

// Selecciona el tbody que quieres observar
const tbody = document.querySelector('tbody')

// Crea una instancia de MutationObserver
const observer = new MutationObserver((mutationsList, observer) => generarCodigosQR())

// Configura el observer para observar cambios en los hijos del tbody
observer.observe(tbody, { childList: true, subtree: true })
