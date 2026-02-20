(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const btnAgregar = document.querySelector("[data-btn-agregar]");
    const btnCancelar = document.querySelector("[data-btn-cancelar]");
    const botonesMostrar = document.querySelectorAll("[data-btn-mostrar]");
    const botonesActivar = document.querySelectorAll("[data-btn-activar]");
    const botonesDesactivar = document.querySelectorAll("[data-btn-desactivar]");
    const btnLimpiarFiltros = document.querySelector("[data-btnLimpiarFiltros]")
    const botonesLimpiarFiltrosIndividuales = document.querySelectorAll("[data-btnLimpiarFiltro]")

    window.mostrar = (id) => mostrar(id);
    window.desactivar = (id) => desactivar(id);
    window.activar = (id) => activar(id);

    const inputNombreProyecto = document.querySelector("#Nombre");
    const erroresValidaciones = document.querySelectorAll(
      ".formulario-datos__mensaje-error"
    );
    const selectsFormulario = document.querySelectorAll(
      "[data-selectFormulario]"
    );
    const formulario = document.querySelector("[data-formulario]");
    const filtroProyecto = document.querySelector("[data-filtroProyecto]");
    let proyectos;
    let opciones;

    $("[data-selectFormulario='1']").select2({ width: "100%" });
    $("[data-selectFormulario='2']").select2({ width: "100%" });
    $("[data-selectFormulario='3']").select2({ width: "100%" });
    $("[data-selectFormulario='4']").select2({ width: "100%" });
    $("[data-selectFormulario='5']").select2({ width: "100%" });
    $("[data-selectFormulario='6']").select2({ width: "100%" });
    $("[data-selectFormulario='7']").select2({ width: "100%" });
    $("[data-selectFormulario='7']").select2({ width: "100%" });

    btnAgregar.onclick = () => mostrarform(true);

    btnCancelar.onclick = () => cancelarform();

    botonesMostrar.forEach((boton) => {
      boton.onclick = () => mostrar(boton.dataset.btnMostrar);
    });

    botonesDesactivar.forEach((boton) => {
      boton.onclick = () => activarDesactivarProyectos(boton.dataset.btnDesactivar, "desactivar");
    });

    botonesActivar.forEach((boton) => {
      boton.onclick = () => activarDesactivarProyectos(boton.dataset.btnActivar, "activar");
    });

    const ordenarProyectosAlfabeticamente = () => {
      opciones = Array.from(filtroProyecto.options);
      opciones.sort((a, b) => a.text.localeCompare(b.text));
      filtroProyecto.innerHTML = `<option value="">Todos</option>`;
      opciones.forEach((opcion) => filtroProyecto.add(opcion));
      filtroProyecto.value = "";
    };

    ordenarProyectosAlfabeticamente();

    const filtros = [
      $("[data-filtro='proyecto']"),
      $("[data-filtro='alumno']"),
      $("[data-filtro='generacion']"),
      $("[data-filtro='semestre']"),
      $("[data-filtro='condicion']"),
      $("[data-filtro='profesor']"),
    ];

    const normalizarTexto = (texto) => {
      return texto
        .normalize("NFD") // Normaliza el texto a su forma de descomposición (NFD: Normalization Form Canonical Decomposition)
        .replace(/[\u0300-\u036f]/g, "") // Elimina los acentos
        .toLowerCase() // Convierte el texto a minúsculas
        .trim(); // Elimina espacios al principio y al final
    };

    // Asumiendo que tienes una tabla DataTable inicializada llamada tablaProyectos
    $.fn.dataTable.ext.search.push(function (settings, data, dataIndex) {
      // Tomar los valores de los filtros
      let valorFiltroProfesor = filtros[4].val(); // Valor del filtro seleccionado
      let valorFiltroCondicion = filtros[3].val(); // Filtro para la columna de condición (Regular/Irregular)

      // Normalizar el valor del filtro (convertir a minúsculas y eliminar espacios)
      let valorFiltroProfesorNormalizado = normalizarTexto(valorFiltroProfesor);
      let valorFiltroCondicionNormalizado =
        normalizarTexto(valorFiltroCondicion);

      // Filtrar columnas específicas (4, 5 y 6 en este caso)
      if (valorFiltroProfesorNormalizado) {
        let columna5 = (data[5] || "").trim().toLowerCase(); // Normalizar columna 4
        let columna6 = (data[6] || "").trim().toLowerCase(); // Normalizar columna 5
        let columna7 = (data[7] || "").trim().toLowerCase(); // Normalizar columna 6

        return (
          columna5.includes(valorFiltroProfesorNormalizado) ||
          columna6.includes(valorFiltroProfesorNormalizado) ||
          columna7.includes(valorFiltroProfesorNormalizado)
        );
      }

      // Filtrar por condición exacta (Regular o Irregular) en la columna 3
      if (valorFiltroCondicionNormalizado) {
        let columnaCondicion = normalizarTexto(data[4] || ""); // Normalizar columna de condición

        // Coincidencia exacta para "Regular" o "Irregular"
        if (columnaCondicion !== valorFiltroCondicionNormalizado) {
          return false; // Excluir si no coincide exactamente
        }
      }

      return true; // Si no hay filtro, no excluir ninguna fila
    });

    // Luego puedes agregar los listeners de tus filtros
    filtros.forEach((filtro, posicion) => {
      filtro.select2({
        width: "100%",
      });
      filtro.on("select2:select", () => {
        if (posicion <= 3) {
          // Filtro individual por columna
          tablaProyectos
            .column(posicion + 1)
            .search(filtro.val(), false)
            .draw();
        } else if (posicion == 4) {
          // Redibujar la tabla cuando cambies el filtro en las columnas 4, 5, 6
          tablaProyectos.draw();
        }
      });
    });

    //Limpieza de errores
    inputNombreProyecto.oninput = () => (erroresValidaciones[0].innerHTML = "");
    selectsFormulario[4].onchange = () =>
      (erroresValidaciones[2].innerHTML = "");

    const tablaProyectos = new DataTable(
      "[data-tablaProyectos]",
      configurarDataTable("proyectos", true, true)
    );

    //Funcion que se ejecuta al inicio
    function init() {
      mostrarform(false);

      $("#formulario").on("submit", (e) => {
        guardaryeditar(e);
      });

      $("#qrmuestra").hide();
    }

    //funcion limpiar
    function limpiar() {
      $("#Nombre").val("").trigger("change");
      $("#Director").val("").trigger("change");
      $("#Codirector").val("").trigger("change");
      $("#Sinodal1").val("").trigger("change");
      $("#Sinodal2").val("").trigger("change");
      $("#alumno1").val("").trigger("change");
      $("#alumno2").val("").trigger("change");
      $("#semestre").val("5").trigger("change");
      $("#regular").val("1").trigger("change");

      $("#idproyecto").val("");

      erroresValidaciones.forEach(
        (errorValidacion) => (errorValidacion.innerHTML = "")
      );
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
        inputNombreProyecto.focus();
      } else {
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
      let hayErrores = false;
      //Validación del alummo
      if (selectsFormulario[5].value == "") {
        erroresValidaciones[3].innerHTML =
          "Por favor, seleccione el alumno del proyecto";
        selectsFormulario[5].focus();
        hayErrores = true;
      }

      //Validación del nombre del proyecto
      if (
        inputNombreProyecto.value == null ||
        inputNombreProyecto.value.trim() == ""
      ) {
        erroresValidaciones[0].innerHTML =
          "Por favor, ingrese el nombre del proyecto";
        inputNombreProyecto.focus();
        hayErrores = true;
      }

      return hayErrores;
    };

    //funcion para guardar o editar
    const guardaryeditar = async (e) => {
      e.preventDefault(); //No se activará la acción predeterminada del evento

      //Si no hay errores
      if (!validaciones()) {
        const formData = new FormData(formulario);

        let peticion = await fetch("proyectos/guardarYEditar", {
          method: "POST",
          body: formData,
        });

        let respuesta = await peticion.json();

        switch (respuesta) {
          case "Proyecto registrado":
            await swal({
              title: "Éxito",
              text: "Proyecto registrado correctamente",
              icon: "success",
            });
            refrescarTabla();
            mostrarform(false);
            limpiar();
            peticion = await fetch("proyectos/obtenerProyectos", {
              method: "POST",
            });

            proyectos = await peticion.json();

            filtroProyecto.innerHTML = "";
            proyectos.forEach((proyecto) => {
              filtroProyecto.innerHTML += `
                        <option value="${proyecto.nombre_proyecto}">
                            ${proyecto.nombre_proyecto}
                        </option>
                    `;
            });
            ordenarProyectosAlfabeticamente();
            break;
          case "Proyecto actualizado":
            swal({
              title: "Éxito",
              text: "Proyecto actualizado correctamente",
              icon: "success",
            });
            refrescarTabla();
            mostrarform(false);
            limpiar();
            peticion = await fetch("proyectos/obtenerProyectos", {
              method: "POST",
            });

            proyectos = await peticion.json();

            filtroProyecto.innerHTML = "";
            proyectos.forEach((proyecto) => {
              filtroProyecto.innerHTML += `
                        <option value="${proyecto.nombre_proyecto}">
                            ${proyecto.nombre_proyecto}
                        </option>
                    `;
            });
            ordenarProyectosAlfabeticamente();
            break;
          default:
            swal({
              title: "Error",
              text: `Ha ocurrido un error:\n${respuesta}`,
              icon: "error",
            });
            break;
        }
      }
    };

    const refrescarTabla = async () => {
      let peticion = await fetch("proyectos/obtenerProyectos", {
        method: "POST",
      });

      proyectos = await peticion.json();

      tablaProyectos.clear();

      // Añade las nuevas validaciones al DataTable
      proyectos.forEach((proyecto) => {
        const contenedorBotones = document.createElement("div");
        contenedorBotones.classList.add("tabla__contenedor-botones");

        const botonEditar = document.createElement("button");
        botonEditar.classList.add("btn", "btn-warning");
        botonEditar.innerHTML = `<li class="fa fa-pencil"></li>`;
        botonEditar.onclick = () => mostrar(proyecto.id_proyecto);
        contenedorBotones.appendChild(botonEditar);
        
        if(proyecto.nivel_acceso == "A"){
          const botonDesactivar = document.createElement("button");
          botonDesactivar.classList.add("btn", "btn-danger");
          botonDesactivar.innerHTML = `<li class="fa fa-close"></li>`;
          botonDesactivar.onclick = () => activarDesactivarProyectos(proyecto.id_proyecto, 'desactivar');
          contenedorBotones.appendChild(botonDesactivar);
        }
        else{
          const botonActivar = document.createElement("button");
          botonActivar.classList.add("btn", "btn-primary");
          botonActivar.innerHTML = `<li class="fa fa-check"></li>`;
          botonActivar.onclick = () => activarDesactivarProyectos(proyecto.id_proyecto, 'activar');
          contenedorBotones.appendChild(botonActivar);
        }

        tablaProyectos.row
          .add([
            contenedorBotones,
            proyecto.nombre_proyecto,
            proyecto.alumno_2 === null
              ? proyecto.alumno_1
              : `${proyecto.alumno_1}, ${proyecto.alumno_2}`,
            `<div style="text-align: center;">${proyecto.semestre}</div>`,
            proyecto.estatus_academico == "R" ? "Regular" : "Irregular",
            proyecto.director === null ? "Sin asignar" : proyecto.director,
            proyecto.codirector === null ? "Sin asignar" : proyecto.codirector,
            proyecto.sinodal_1 === null ? "Sin asignar" : proyecto.sinodal_1,
            proyecto.sinodal_2 === null ? "Sin asignar" : proyecto.sinodal_2,
            `<img data-qr="${proyecto.id_proyecto}" alt="QR Code">`,
            proyecto.nivel_acceso == "1"
              ? `<span class="label bg-green">Activado</span>`
              : `<span class="label bg-red">Desactivado</span>`,
          ])
          .draw(false); // Usa draw(false) para que no se recalcule la paginación cada vez que se añade una fila
      });
    };

    const mostrar = async (idproyecto) => {
      let id = new FormData();
      id.append("id_proyecto", idproyecto);

      let peticion = await fetch("proyectos/obtenerInformacionProyecto", {
        method: "POST",
        body: id,
      });

      let datosProyecto = await peticion.json();

      console.log(datosProyecto);

      mostrarform(true);

      $("#Nombre").val(datosProyecto.nombre_proyecto).trigger("change");
      $("#Director").val(datosProyecto.id_director).trigger("change");
      $("#Codirector").val(datosProyecto.id_codirector).trigger("change");
      $("#Sinodal1").val(datosProyecto.id_sinodal_1).trigger("change");
      $("#semestre")
        .val(datosProyecto.semestre == "" ? "5" : datosProyecto.semestre)
        .trigger("change");
      $("#regular").val(datosProyecto.regular).trigger("change");

      $("#Sinodal2").val(datosProyecto.id_sinodal_2).trigger("change");
      $("#alumno1").val(datosProyecto.id_alumno_1).trigger("change");
      $("#alumno2").val(datosProyecto.id_alumno_2).trigger("change");
      $("#idproyecto").val(idproyecto).trigger("change");
    };

    const activarDesactivarProyectos = async (idproyecto, accion) => {
      let respuestaConfirmacion = await swal({
        title: "Confirmación",
        text: `¿Está seguro de ${accion} este proyecto?`,
        icon: "warning",
        buttons: {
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
            closeModal: true,
          },
        },
      });

      if (respuestaConfirmacion) {
        let proyectoAccion = new FormData();
        proyectoAccion.append("id_proyecto", idproyecto);
        proyectoAccion.append("proyecto_activo", accion === "activar" ? 1 : 0);


        let peticion = await fetch(`proyectos/activarDesactivarProyecto`, {
          method: "POST",
          body: proyectoAccion,
        });

        let accionCompletada = await peticion.json();

        if (accionCompletada) {
          swal({
            title: "Éxito",
            text: `Proyecto ${accion === "activar" ? "activado" : "desactivado"} correctamente`,
            icon: "success",
          });
          refrescarTabla();
        } else {
          swal({
            title: "Error",
            text: `Ocurrió un error al tratar de ${accion} el proyecto.\nError: ${e}`,
            icon: "error",
          });
        }
      }
    };

    const generarCodigosQR = () => {
      const codigosQR = document.querySelectorAll("[data-qr]");
      const host = "https://coordinacionlti.serv00.net/";

      codigosQR.forEach((codigoQR) => {
        const imagenQR = new QRious({
          element: codigoQR,
          value: `${host}?id=${codigoQR.dataset.qr}`, // La URL o el texto
          size: 100,
          foreground: "black", // Color del QR
          level: "H", // Puede ser L,M,Q y H (L es el de menor nivel, H el mayor)
        });

        imagenQR.set({
          backgroundAlpha: 1, // 0 para fondo transparente
        });
      });
    };

    init();

    // Selecciona el tbody que quieres observar
    const tbody = document.querySelector("tbody");

    // Crea una instancia de MutationObserver
    const observer = new MutationObserver((mutationsList, observer) =>
      generarCodigosQR()
    );

    // 4. ACTUALIZACIÓN EN btnLimpiarFiltros
        btnLimpiarFiltros.onclick = () => {
            // Recorre los 6 filtros
            filtrosTabla1.forEach((filtro, posicion) => {
                filtro.val("").trigger("change")
                
                // Solo limpia el filtro por columna si es uno de ellos (posicion 0 a 3)
                // Los filtros de busqueda personalizada (4 y 5) se limpian con .val("").trigger("change") y el draw general
                if (posicion <= 3) {
                     tablaProyectos1.column(posicion).search("").draw()
                }
            });
            
            // Si el filtro de 'profesor1' (posicion 5) usa la búsqueda personalizada, necesitas un draw final.
            tablaProyectos1.draw()
        }

    // Configura el observer para observar cambios en los hijos del tbody
    observer.observe(tbody, { childList: true, subtree: true });
  });
})();
