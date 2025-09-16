const alternarVisibilidadContrasenia = (
  botonesMostrarContrasenia,
  formulario
) => {
  if (formulario.contrasenia.type === "password") {
    formulario.contrasenia.type = "text";
    formulario.confirmar_contrasenia.type = "text";
    botonesMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye-slash"></i>';
    botonesMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye-slash"></i>';
  } else {
    formulario.contrasenia.type = "password";
    formulario.confirmar_contrasenia.type = "password";
    botonesMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye"></i>';
    botonesMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye"></i>';
  }
};

const restringirSoloLetras = (e) => {
  let key = window.Event ? e.which : e.keyCode;
  let char = String.fromCharCode(key);
  let regex =
    /^[a-zA-Z\u00E1\u00E9\u00ED\u00F3\u00FA\u00C1\u00C9\u00CD\u00D3\u00DA\u00F1\u00D1\s-]*$/;
  if (!regex.test(char)) {
    e.preventDefault();
    return false;
  }
};

const restringirSoloNumeros = (e) => {
  let key = window.Event ? e.which : e.keyCode;
  let char = String.fromCharCode(key);
  let regex = /^\d*$/;

  // Detectar si la tecla presionada es Enter (código 13)
  if (key === 13) return true;

  if (!regex.test(char)) {
    e.preventDefault();
    return false;
  }
};

const configurarDataTable = (
  datosAlmacena,
  opcionesTabla,
  funcionesUsuario
) => {
  const { paginacion, ordenamiento } = opcionesTabla;
  const { funcionMostrar, funcionActivarDesactivarUsuario } = funcionesUsuario;

  return {
    responsive: true,
    rowCallback: (row, data, index) => {
      // Aquí puedes aplicar clases o estilos personalizados a las filas
      $(row).addClass("tabla__fila-contenido");
      $(row).find("td").addClass("tabla__celda");
    },
    orderCellsTop: true,
    order: [], //Evitar el ordenamiento inicial de los datos
    language: {
      lengthMenu: `Mostrar _MENU_ ${datosAlmacena} por página`,
      info: paginacion
        ? `Mostrando _START_ a _END_ de _TOTAL_ ${datosAlmacena}`
        : "",
      infoEmpty: `Mostrando 0 a 0 de 0 ${datosAlmacena}`,
      infoFiltered: `(filtrado de _MAX_ ${datosAlmacena} totales)`,
      paginate: {
        first: `Primera`,
        last: `Última`,
        next: `Siguiente`,
        previous: `Anterior`,
      },
      zeroRecords: `No se encontraron ${datosAlmacena}`,
      emptyTable: `No hay datos disponibles en la tabla`,
      loadingRecords: `Cargando...`,
      processing: `Procesando...`,
      search: `Buscar:`,
    },
    searching: true, // Desactiva la barra de búsqueda
    lengthMenu: [5, 10, 15, 20], //Cantidades de registros que se mostraran
    autoWidth: false, // Asegura que DataTables no ajuste automáticamente el ancho
    fixedColumns: true, // Asegura que las columnas se mantengan fijas si es necesario,
    ordering: ordenamiento, // Desactiva el ordenamiento por columnas
    paging: paginacion, // Desactiva la paginación
    columnDefs: [
      {
        targets: 1, // Columna de semestre
        type: "string", // Evita el tipo numérico
      },
    ],
    drawCallback: () => {
      asignarFuncionalidadBotones(
        datosAlmacena,
        funcionMostrar,
        funcionActivarDesactivarUsuario
      );
    },
  };
};

const asignarFuncionalidadBotones = (
  datosAlmacena,
  funcionMostrar,
  funcionActivarDesactivarUsuario
) => {
  let botonesEditarUsuario = document.querySelectorAll(
    `[data-boton-editar-${datosAlmacena === "alumnos" ? "alumno" : "docente"}]`
  );
  let botonesActivarUsuario = document.querySelectorAll(
    `[data-boton-activar-${datosAlmacena === "alumnos" ? "alumno" : "docente"}]`
  );
  let botonesDesactivarUsuario = document.querySelectorAll(
    `[data-boton-desactivar-${
      datosAlmacena === "alumnos" ? "alumno" : "docente"
    }]`
  );

  botonesEditarUsuario.forEach(
    (btnEditarUsuario) =>
      (btnEditarUsuario.onclick = () =>
        funcionMostrar(
          btnEditarUsuario.dataset[
            `botonEditar${datosAlmacena === "alumnos" ? "Alumno" : "Docente"}`
          ]
        ))
  );

  botonesDesactivarUsuario.forEach((btnDesactivarUsuario) => {
    btnDesactivarUsuario.onclick = () => {
      funcionActivarDesactivarUsuario(
        btnDesactivarUsuario.dataset[
          `botonDesactivar${datosAlmacena === "alumnos" ? "Alumno" : "Docente"}`
        ],
        "desactivar"
      );
    };
  });

  botonesActivarUsuario.forEach((btnActivarUsuario) => {
    btnActivarUsuario.onclick = () => {
      funcionActivarDesactivarUsuario(
        btnActivarUsuario.dataset[
          `botonActivar${datosAlmacena === "alumnos" ? "Alumno" : "Docente"}`
        ],
        "activar"
      );
    };
  });
};

const obtenerVariableDuplicada = (respuesta) => {
  if (respuesta.includes("usuario_UNIQUE")) return "nombre de usuario";
  if (respuesta.includes("email_UNIQUE")) return "correo electrónico";
  if (respuesta.includes("telefono_UNIQUE")) return "número de teléfono";
  if (respuesta.includes("alumnos.PRIMARY")) return "número de cuenta";
  if (respuesta.includes("profesores.PRIMARY")) return "número de empleado";
};
