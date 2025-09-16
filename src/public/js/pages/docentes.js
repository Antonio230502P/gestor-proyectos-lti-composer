(() => {
  const btnMostrarContrasenia = document.querySelectorAll(
    "[data-mostrarClave]"
  );
  const formularioProfesores = document.querySelector("[data-formulario]");
  const selectGrado = document.querySelector("select");
  const errores = document.querySelectorAll(".formulario-datos__mensaje-error");
  const inputs = document.querySelectorAll(
    "input[type='text'], input[type='email'], input[type='password']"
  );
  const btnAgregarProfesor = document.querySelector("[data-agregarProfesor]");
  const etiquetaContrasenia = document.querySelector(
    "[data-etiquetaContrasenia]"
  );
  const etiquetaConfirmarContrasenia = document.querySelector(
    "[data-etiquetaConfirmar]"
  );

  let botonesCancelar = document.querySelectorAll("[data-boton-cancelar]");

  botonesCancelar.forEach((boton) => {
    boton.onclick = () => {
      cancelarform();
    };
  });

  let operacion = "";

  const regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]*$/;
  const regexSoloNumeros = /^\d*$/;

  btnAgregarProfesor.onclick = () => {
    operacion = "agregar";
    mostrarform(true);
  };

  const validarContraseniaVacia = () => {
    if (
      formularioProfesores.contrasenia.validity.valueMissing ||
      formularioProfesores.contrasenia.value.trim() == ""
    ) {
      errores[10].innerText = "Por favor, escriba su contraseña";
      formularioProfesores.contrasenia.focus();
      return true;
    }
    return false;
  };

  const validarContraseniaSinConfirmar = () => {
    if (formularioProfesores.confirmar_contrasenia.value.trim() == "") {
      errores[11].innerText = "Por favor, confirme su contraseña";
      formularioProfesores.confirmar_contrasenia.focus();
      return true;
    }
    return false;
  };

  const validarConstraseniasSinCoincidir = () => {
    if (
      formularioProfesores.confirmar_contrasenia.value.trim() !=
      formularioProfesores.contrasenia.value.trim()
    ) {
      errores[10].innerText = "Las contraseñas no coinciden";
      formularioProfesores.contrasenia.focus();
      return true;
    }
    return false;
  };

  const validarUsuario = () => {
    if (
      formularioProfesores.usuario.validity.valueMissing ||
      formularioProfesores.usuario.value.trim() == ""
    ) {
      errores[9].innerText = "Por favor, escriba su usuario";
      formularioProfesores.usuario.focus();
      return true;
    }
    return false;
  };

  const validarEmail = () => {
    if (formularioProfesores.email.validity.patternMismatch) {
      errores[8].innerText =
        "Por favor, escriba su correo institucional. Ejemplo: usuario@uaeh.edu.mx";
      formularioProfesores.email.focus();
      return true;
    }
    return false;
  };

  const validarTelefono = () => {
    if (formularioProfesores.telefono.validity.tooShort) {
      errores[7].innerText = "El número de teléfono debe de tener 10 digitos";
      formularioProfesores.telefono.focus();
      return true;
    } else if (!regexSoloNumeros.test(formularioProfesores.telefono.value)) {
      errores[7].innerText =
        "El número de teléfono no puede contener letras ni símbolos";
      formularioProfesores.telefono.focus();
      return true;
    }
    return false;
  };

  const validarGrado = () => {
    if (formularioProfesores.grado.value == "") {
      errores[5].innerText = "Por favor, seleccione su grado académico";
      formularioProfesores.grado.focus();
      return true;
    }
    return false;
  };

  const validarSexo = () => {
    if (formularioProfesores.sexo.value == "") {
      errores[4].innerText = "Por favor, seleccione su sexo";
      document.querySelector("#hombre").focus();
      return true;
    }
    return false;
  };

  const validarNombre = () => {
    if (
      formularioProfesores.nombre.validity.valueMissing ||
      formularioProfesores.nombre.value.trim() == ""
    ) {
      errores[3].innerText = "Por favor, escriba su nombre";
      formularioProfesores.nombre.focus();
      return true;
    } else if (!regexSoloLetras.test(formularioProfesores.nombre.value)) {
      errores[3].innerText =
        "El nombre no puede contener números, símbolos o signos.";
      formularioProfesores.nombre.focus();
      return true;
    }
    return false;
  };

  const validarApellidoMaterno = () => {
    if (
      formularioProfesores.apellido_materno.validity.valueMissing ||
      formularioProfesores.apellido_materno.value.trim() == ""
    ) {
      errores[2].innerText = "Por favor, escriba su apellido materno";
      formularioProfesores.apellido_materno.focus();
      return true;
    } else if (
      !regexSoloLetras.test(formularioProfesores.apellido_materno.value)
    ) {
      errores[2].innerText =
        "El apellido materno no puede contener números, símbolos o signos.";
      formularioProfesores.apellido_materno.focus();
      return true;
    }
    return false;
  };

  const validarApellidoPaterno = () => {
    if (
      formularioProfesores.apellido_paterno.validity.valueMissing ||
      formularioProfesores.apellido_paterno.value.trim() == ""
    ) {
      errores[1].innerText = "Por favor, escriba su apellido paterno";
      formularioProfesores.apellido_paterno.focus();
      return true;
    } else if (
      !regexSoloLetras.test(formularioProfesores.apellido_paterno.value)
    ) {
      errores[1].innerText =
        "El apellido paterno no puede contener números, símbolos o signos.";
      formularioProfesores.apellido_paterno.focus();
      return true;
    }
    return false;
  };

  const validarNumeroEmpleado = () => {
    if (
      formularioProfesores.numero_empleado.validity.valueMissing ||
      formularioProfesores.numero_empleado.value.trim() == ""
    ) {
      errores[0].innerText = "Por favor, escriba su número de empleado";
      formularioProfesores.numero_empleado.focus();
      return true;
    } else if (
      !regexSoloNumeros.test(formularioProfesores.numero_empleado.value)
    ) {
      errores[0].innerText =
        "El número de empleado no puede contener letras ni símbolos";
      formularioProfesores.numero_empleado.focus();
      return true;
    } else if (
      formularioProfesores.numero_empleado.validity.tooShort ||
      formularioProfesores.numero_empleado.validity.tooLong
    ) {
      errores[0].innerText =
        "El número de empleado debe contener entre 4-5 digitos";
      formularioProfesores.numero_empleado.focus();
      return true;
    }
  };

  const validarCampos = () => {
    let hayErrores = false;

    //Validar la contraseña únicamente si se va a hacer una inserción, en las actualizaciones se omite
    switch (operacion) {
      case "agregar":
        hayErrores =
          validarContraseniaVacia() ||
          validarContraseniaSinConfirmar() ||
          validarConstraseniasSinCoincidir();
        break;
      case "editar":
        //Solo se van a aplicar las validaciones en caso de que se detecte algun valor en el campo de contraseña
        if (formularioProfesores.contrasenia.value.trim() != "") {
          hayErrores =
            validarContraseniaSinConfirmar() ||
            validarConstraseniasSinCoincidir();
        }
        break;
    }

    //Validaciones para el campo de usuario
    hayErrores = validarUsuario() || hayErrores;
    hayErrores = validarEmail() || hayErrores;
    hayErrores = validarTelefono() || hayErrores;
    hayErrores = validarGrado() || hayErrores;
    hayErrores = validarSexo() || hayErrores;
    hayErrores = validarNombre() || hayErrores;
    hayErrores = validarApellidoMaterno() || hayErrores;
    hayErrores = validarApellidoPaterno() || hayErrores;
    hayErrores = validarNumeroEmpleado() || hayErrores;

    return hayErrores;
  };

  btnMostrarContrasenia.forEach(
    (boton) =>
      (boton.onclick = () =>
        alternarVisibilidadContrasenia(
          btnMostrarContrasenia,
          formularioProfesores
        ))
  );

  formularioProfesores.onchange = (e) => {
    const { name, value } = e.target;

    if (name === "sexo") {
      errores[4].innerHTML = "";
      selectGrado.removeAttribute("disabled");
      selectGrado.innerHTML = generarOpcionesGrado(value, selectGrado.value);
    } else if (name === "grado") {
      errores[5].innerHTML = "";
    }
  };

  const generarOpcionesGrado = (genero, valorActual) => {
    const opcionesBase = [
      { valor: "Lic.", texto: { H: "Licenciado", M: "Licenciada" } },
      { valor: "Ing.", texto: { H: "Ingeniero", M: "Ingeniera" } },
      {
        valor: "Mtro.",
        texto: { H: "Maestro", M: "Maestra" },
        femenino: "Mtra.",
      },
      { valor: "Dr.", texto: { H: "Doctor", M: "Doctora" }, femenino: "Dra." },
    ];

    let html =
      '<option value="" hidden disabled selected>Seleccione su grado académico</option>';

    opcionesBase.forEach((opcion) => {
      const valorFemenino = opcion.femenino || opcion.valor;
      const valorComparar =
        genero === "M" && opcion.femenino ? valorFemenino : opcion.valor;
      const seleccionado = valorActual === valorComparar ? "selected" : "";

      html += `<option value="${
        genero === "M" && opcion.femenino ? valorFemenino : opcion.valor
      }" ${seleccionado}>
              ${opcion.texto[genero]}
            </option>`;
    });

    return html;
  };

  const tablaDocentes = new DataTable(
    "[data-tablaDocentes]",
    configurarDataTable(
      "docentes",
      {
        paginacion: true,
        ordenamiento: true,
      },
      {
        funcionMostrar: mostrar,
        funcionActivarDesactivarUsuario: activarDesactivarDocente,
      }
    )
  );

  //Funcion que se ejecuta al inicio
  function init() {
    for (let i = 0; i < inputs.length; i++) {
      inputs[i].oninput = () => {
        if (i <= 3) errores[i].innerText = "";
        else errores[i + 2].innerText = "";
      };
    }

    formularioProfesores.contrasenia.oninput = () => {
      errores[10].innerText = "";
      errores[11].innerText = "";
    };

    formularioProfesores.confirmar_contrasenia.oninput = () => {
      errores[10].innerText = "";
      errores[11].innerText = "";
    };

    mostrarform(false);
    formularioProfesores.apellido_paterno.onkeypress = restringirSoloLetras;
    formularioProfesores.apellido_materno.onkeypress = restringirSoloLetras;
    formularioProfesores.nombre.onkeypress = restringirSoloLetras;
    formularioProfesores.telefono.onkeypress = restringirSoloNumeros;
    formularioProfesores.numero_empleado.onkeypress = restringirSoloNumeros;

    $("#formulario").on("submit", function (e) {
      e.preventDefault();
      if (!validarCampos()) {
        agregarEditarDocente(e, operacion);
      }
    });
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
    selectGrado.setAttribute("disabled", true);
    selectGrado.innerHTML = `<option value="" hidden disabled selected>Primero seleccione su sexo</option>`;
    $("#usuario").val("");
    $("#contrasenia").val("");
    $("#confirmar_contrasenia").val("");
    $("#sexo").val("");
    document.querySelector("#hombre").checked = false;
    document.querySelector("#mujer").checked = false;

    document.querySelector("#profesor").checked = true;
    document.querySelector("#administrador").checked = false;

    $("#numero_empleado").val("");

    errores.forEach((error) => (error.innerText = ""));
  }

  //funcion mostrar formulario
  function mostrarform(flag) {
    if (flag) {
      limpiar();
      $("#listadoregistros").hide();
      $("#formularioregistros").show();
      $("#btnGuardar").prop("disabled", false);
      $("#btnagregar").hide();

      switch (operacion) {
        case "agregar":
          formularioProfesores.numero_empleado.readOnly = false;
          formularioProfesores.numero_empleado.classList.remove(
            "formulario-datos__control_readonly"
          );
          formularioProfesores.numero_empleado.focus();
          etiquetaContrasenia.innerHTML = "Contraseña (*):";
          etiquetaConfirmarContrasenia.innerHTML = "Confirmar contraseña (*):";
          break;
        case "editar":
          formularioProfesores.numero_empleado.readOnly = true;
          formularioProfesores.numero_empleado.classList.add(
            "formulario-datos__control_readonly"
          );
          formularioProfesores.apellido_paterno.focus();
          etiquetaContrasenia.innerHTML = "Contraseña:";
          etiquetaConfirmarContrasenia.innerHTML = "Confirmar contraseña:";
          break;
      }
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

  const agregarEditarDocente = async (e, operacion) => {
    e.preventDefault();
    $("#btnGuardar").prop("disabled", true);
    const formData = new FormData(formularioProfesores);

    const peticion = await fetch(`docentes/${operacion}Docente`, {
      method: "POST",
      body: formData,
    });

    const operacionExitosa = await peticion.json();

    if (operacionExitosa) {
      swal({
        title: "Éxito",
        text:
          operacion === "agregar"
            ? "Profesor registrado correctamente"
            : "Datos del docente actualizados correctamente",
        icon: "success",
      }).then(() => {
        mostrarform(false);
        refrescarTabla();
        limpiar();
      });
    } else if (!operacionExitosa) {
      swal({
        title: "Error",
        text: `Ocurrió un error inesperado al tratar de ${
          operacion === "agregar"
            ? "registrar al docente"
            : "modificar los datos del docente"
        }. Intentelo de nuevo más tarde.\nError: ${respuesta}`,
        icon: "error",
      });
    } else if (respuesta.includes("Duplicate entry")) {
      let variableDuplicada = obtenerVariableDuplicada(respuesta);

      swal({
        title: "Error",
        text: `Ya existe un docente con ese ${variableDuplicada}. Por favor modifiqué sus datos e intentelo nuevamente`,
        icon: "error",
      }).then(() => {
        switch (variableDuplicada) {
          case "número de empleado":
            formularioProfesores.numero_empleado.focus();
            errores[0].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`;
            break;
          case "número de teléfono":
            formularioProfesores.telefono.focus();
            errores[7].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`;
            break;
          case "correo electrónico":
            formularioProfesores.email.focus();
            errores[8].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`;
            break;
          case "nombre de usuario":
            formularioProfesores.usuario.focus();
            errores[9].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`;
            break;
        }
      });
    }
  };

  const refrescarTabla = async () => {
    let peticion = await fetch("docentes/obtenerDocentes", {
      method: "POST",
    });

    const docentes = await peticion.json();

    tablaDocentes.clear();

    // Añade las nuevas validaciones al DataTable
    docentes.forEach((docente) => {
      tablaDocentes.row
        .add([
          `
            <div class="tabla__contenedor-botones">
                <button class="btn btn-warning"
                    data-boton-editar-docente="${docente.id}">
                    <li class="fa fa-pencil"></li>
                </button>
                ${
                  docente.nivel_acceso == "0"
                    ? `<button class="btn btn-primary" data-boton-activar-docente="${docente.id}">
                    <li class="fa fa-check"></li>
                </button>`
                    : `<button class="btn btn-danger" data-boton-desactivar-docente="${docente.id}">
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
          docente.direccion === null || docente.direccion == ""
            ? "Sin dirección"
            : docente.direccion,
          docente.telefono === null || docente.telefono == ""
            ? "Sin teléfono"
            : docente.telefono,
          docente.email === null || docente.email == ""
            ? "Sin email"
            : docente.email,
          docente.nivel_acceso == "0"
            ? `<span class="label bg-red">Desactivado</span>`
            : `<span class="label bg-green">Activado</span>`,
        ])
        .draw(false); // Usa draw(false) para que no se recalcule la paginación cada vez que se añade una fila
    });
  };

  const generarOpcionesGrado2 = (genero, valorActual) => {
    const opciones = {
      H: [
        { value: "Lic.", text: "Licenciado" },
        { value: "Ing.", text: "Ingeniero" },
        { value: "Mtro.", text: "Maestro", equivalente: "Mtra." },
        { value: "Dr.", text: "Doctor", equivalente: "Dra." },
      ],
      M: [
        { value: "Lic.", text: "Licenciada" },
        { value: "Ing.", text: "Ingeniera" },
        { value: "Mtra.", text: "Maestra", equivalente: "Mtro." },
        { value: "Dra.", text: "Doctora", equivalente: "Dr." },
      ],
    };

    return opciones[genero]
      .map((opcion) => {
        const seleccionado =
          valorActual === opcion.value ||
          (opcion.equivalente && valorActual === opcion.equivalente);
        return `<option value="${opcion.value}" ${
          seleccionado ? "selected" : ""
        }>${opcion.text}</option>`;
      })
      .join("");
  };

  // Función principal refactorizada
  const mostrar = async (idusuario) => {
    operacion = "editar";

    try {
      // Obtener datos del docente
      const formData = new FormData();
      formData.append("id", idusuario);

      const response = await fetch("docentes/obtenerDatosDocente", {
        method: "POST",
        body: formData,
      });
      const datosDocente = await response.json();

      // Mostrar formulario y llenar campos básicos
      mostrarform(true);
      $("#numero_empleado").val(datosDocente.numero_empleado);
      $("#apellido_paterno").val(datosDocente.apellido_paterno);
      $("#apellido_materno").val(datosDocente.apellido_materno);
      $("#nombre").val(datosDocente.nombre);

      // Manejar campo de sexo y grado académico
      formularioProfesores.sexo.value = datosDocente.sexo;
      selectGrado.removeAttribute("disabled");
      selectGrado.innerHTML = generarOpcionesGrado2(
        datosDocente.sexo,
        selectGrado.value
      );
    } catch (error) {
      console.error("Error al obtener datos del docente:", error);
    }
  };

  const activarDesactivarDocente = async (idProfesor, operacion) => {
    let respuestaConfirmacion = await swal({
      title: "Confirmación",
      text: `¿Desea dar de ${
        operacion === "activar" ? "alta" : "baja"
      } en el sistema a este alumno?`,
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
      let datos = new FormData();
      datos.append("id_profesor", idProfesor);
      datos.append("nivel_acceso", operacion === "activar" ? "P" : "I");
      let peticion = await fetch("alumnos/activarDesactivarDocente", {
        method: "POST",
        body: datos,
      });
      let operacionExitosa = await peticion.json();

      if (operacionExitosa) {
        swal({
          title: "Éxito",
          text: `Ha dado de ${
            operacion === "activar" ? "alta" : "baja"
          } al docente correctamente`,
          icon: "success",
        });
        refrescarTabla();
      } else {
        swal({
          title: "Error",
          text: `Ocurrió un error al tratar de dar de ${
            operacion === "activar" ? "alta" : "baja"
          } al docente.\nError: ${e}`,
          icon: "error",
        });
      }
    }
  };

  asignarFuncionalidadBotones("docentes", mostrar, activarDesactivarDocente);

  init();
})();
