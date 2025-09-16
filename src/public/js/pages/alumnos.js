(() => {
  const btnMostrarContrasenia = document.querySelectorAll(
    "[data-mostrarClave]"
  );
  const formularioAlumnos = document.querySelector("[data-formulario]");
  const errores = document.querySelectorAll(".formulario-datos__mensaje-error");
  const inputs = document.querySelectorAll(
    "input[type='text'], input[type='email'], input[type='password']"
  );
  const btnAgregarAlumno = document.querySelector("[data-agregarAlumno]");
  const etiquetaContrasenia = document.querySelector(
    "[data-etiquetaContrasenia]"
  );
  const etiquetaConfirmarContrasenia = document.querySelector(
    "[data-etiquetaConfirmar]"
  );
  let botonesCancelar = document.querySelectorAll("[data-boton-cancelar]");

  let operacion = "";

  const regexSoloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]*$/;
  const regexSoloNumeros = /^\d*$/;

  btnAgregarAlumno.onclick = () => {
    operacion = "agregar";
    mostrarform(true);
  };

  const verificarContraseniaVacia = () => {
    if (
      formularioAlumnos.contrasenia.validity.valueMissing ||
      formularioAlumnos.contrasenia.value.trim() == ""
    ) {
      errores[10].innerText = "Por favor, escriba su contraseña";
      formularioAlumnos.contrasenia.focus();
      return true;
    }
    return false;
  };

  const verificarContraseniaNoConfirmada = () => {
    if (formularioAlumnos.confirmar_contrasenia.value.trim() == "") {
      errores[11].innerText = "Por favor, confirme su contraseña";
      formularioAlumnos.confirmar_contrasenia.focus();
      return true;
    }
    return false;
  };

  const verificarContraseniasDiferentes = () => {
    if (
      formularioAlumnos.confirmar_contrasenia.value.trim() !=
      formularioAlumnos.contrasenia.value.trim()
    ) {
      errores[10].innerText = "Las contraseñas no coinciden";
      formularioAlumnos.contrasenia.focus();
      return true;
    }
    return false;
  };

  const verificarUsuarioVacio = () => {
    if (
      formularioAlumnos.usuario.validity.valueMissing ||
      formularioAlumnos.usuario.value.trim() == ""
    ) {
      errores[9].innerText = "Por favor, escriba su usuario";
      formularioAlumnos.usuario.focus();
      return true;
    }
    return false;
  };

  const verificarCorreoNoInstitucional = () => {
    if (formularioAlumnos.email.validity.patternMismatch) {
      errores[8].innerText =
        "Por favor, escriba su correo institucional. Ejemplo: usuario@uaeh.edu.mx";
      formularioAlumnos.email.focus();
      return true;
    }
    return false;
  };

  const verificarTelefonoInvalido = () => {
    if (formularioAlumnos.telefono.validity.tooShort) {
      errores[7].innerText = "El número de teléfono debe de tener 10 digitos";
      formularioAlumnos.telefono.focus();
      return true;
    } else if (!regexSoloNumeros.test(formularioAlumnos.telefono.value)) {
      errores[7].innerText =
        "El número de teléfono no puede contener letras ni símbolos";
      formularioAlumnos.telefono.focus();
      return true;
    }
    return false;
  };

  const verificarGeneracionNoIndicada = () => {
    if (formularioAlumnos.generacion.value == "") {
      errores[5].innerText = "Por favor, seleccione su generacion";
      document.querySelector("#generacion").focus();
      return true;
    }
    return false;
  };

  const verificarSexoNoIndicado = () => {
    if (formularioAlumnos.sexo.value == "") {
      errores[4].innerText = "Por favor, seleccione su sexo";
      document.querySelector("#hombre").focus();
      return true;
    }
    return false;
  };

  const verificarNombreInvalido = () => {
    if (
      formularioAlumnos.nombre.validity.valueMissing ||
      formularioAlumnos.nombre.value.trim() == ""
    ) {
      errores[3].innerText = "Por favor, escriba su nombre";
      formularioAlumnos.nombre.focus();
      return true;
    } else if (!regexSoloLetras.test(formularioAlumnos.nombre.value)) {
      errores[3].innerText =
        "El nombre no puede contener números, símbolos o signos.";
      formularioAlumnos.nombre.focus();
      return true;
    }
    return false;
  };

  const verificarApellidoPaternoInvalido = () => {
    if (
      formularioAlumnos.apellido_paterno.validity.valueMissing ||
      formularioAlumnos.apellido_paterno.value.trim() == ""
    ) {
      errores[1].innerText = "Por favor, escriba su apellido paterno";
      formularioAlumnos.apellido_paterno.focus();
      return true;
    } else if (
      !regexSoloLetras.test(formularioAlumnos.apellido_paterno.value)
    ) {
      errores[1].innerText =
        "El apellido paterno no puede contener números, símbolos o signos.";
      formularioAlumnos.apellido_paterno.focus();
      return true;
    }
    return false;
  };

  const verificarApellidoMaternoInvalido = () => {
    if (
      formularioAlumnos.apellido_materno.validity.valueMissing ||
      formularioAlumnos.apellido_materno.value.trim() == ""
    ) {
      errores[2].innerText = "Por favor, escriba su apellido materno";
      formularioAlumnos.apellido_materno.focus();
      return true;
    } else if (
      !regexSoloLetras.test(formularioAlumnos.apellido_materno.value)
    ) {
      errores[2].innerText =
        "El apellido materno no puede contener números, símbolos o signos.";
      formularioAlumnos.apellido_materno.focus();
      return true;
    }
    return false;
  };

  const numeroCuentaInvalido = () => {
    if (
      formularioAlumnos.numero_cuenta.validity.valueMissing ||
      formularioAlumnos.numero_cuenta.value.trim() == ""
    ) {
      errores[0].innerText = "Por favor, escriba su número de cuenta";
      formularioAlumnos.numero_cuenta.focus();
      return true;
    } else if (!regexSoloNumeros.test(formularioAlumnos.numero_cuenta.value)) {
      errores[0].innerText =
        "El número de cuenta no puede contener letras ni símbolos";
      formularioAlumnos.numero_cuenta.focus();
      return true;
    } else if (
      formularioAlumnos.numero_cuenta.validity.tooShort ||
      formularioAlumnos.numero_cuenta.validity.tooLong
    ) {
      errores[0].innerText = "El número de cuenta debe contener 6 digitos";
      formularioAlumnos.numero_cuenta.focus();
      return true;
    }
    return false;
  };

  const validarCampos = () => {
    let hayErrores = false;

    switch (operacion) {
      case "agregar":
        hayErrores = verificarContraseniaVacia();
        hayErrores = verificarContraseniaNoConfirmada() || hayErrores;
        hayErrores = verificarContraseniasDiferentes() || hayErrores;
        break;
      case "editar":
        if (formularioAlumnos.contrasenia.value.trim() != "") {
          hayErrores = verificarContraseniaNoConfirmada();
          hayErrores = verificarContraseniasDiferentes() && hayErrores;
        }
        break;
    }
    hayErrores = verificarUsuarioVacio() && hayErrores;
    hayErrores = verificarCorreoNoInstitucional() && hayErrores;
    hayErrores = verificarTelefonoInvalido() && hayErrores;
    hayErrores = verificarGeneracionNoIndicada() && hayErrores;
    hayErrores = verificarSexoNoIndicado() && hayErrores;
    hayErrores = verificarNombreInvalido() && hayErrores;
    hayErrores = verificarApellidoMaternoInvalido() && hayErrores;
    hayErrores = verificarApellidoPaternoInvalido() && hayErrores;
    hayErrores = numeroCuentaInvalido() && hayErrores;

    return hayErrores;
  };

  btnMostrarContrasenia.forEach((boton) => {
    boton.onclick = () => {
      if (formularioAlumnos.contrasenia.type === "password") {
        formularioAlumnos.contrasenia.type = "text";
        formularioAlumnos.confirmar_contrasenia.type = "text";
        btnMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye-slash"></i>';
        btnMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye-slash"></i>';
      } else {
        formularioAlumnos.contrasenia.type = "password";
        formularioAlumnos.confirmar_contrasenia.type = "password";
        btnMostrarContrasenia[0].innerHTML = '<i class="fa fa-eye"></i>';
        btnMostrarContrasenia[1].innerHTML = '<i class="fa fa-eye"></i>';
      }
    };
  });

  formularioAlumnos.onchange = (e) => {
    if (e.target.name === "generacion") {
      errores[5].innerHTML = "";
    }
  };

  const tablaAlumnos = new DataTable(
    "[data-tablaAlumnos]",
    configurarDataTable(
      "alumnos",
      {
        paginacion: true,
        ordenamiento: true
      },
      {
        funcionMostrar: mostrar,
        funcionActivarDesactivarUsuario: activarDesactivarAlumno
      }
    )
  );

  //Funcion que se ejecuta al inicio
  function init() {
    for (let i = 0; i < inputs.length; i++) {
      inputs[i].oninput = () => {
        if (i <= 3) errores[i].innerText = "";
        else errores[i + 3].innerText = "";

        if (i == 0 || i == 1)
          inputs[5].value = (
            (inputs[1].value.at(0) !== undefined ? inputs[1].value.at(0) : "") +
            (inputs[1].value.at(1) !== undefined ? inputs[1].value.at(1) : "") +
            inputs[0].value +
            "@uaeh.edu.mx"
          ).toLowerCase();
      };
    }

    formularioAlumnos.contrasenia.oninput = () => {
      errores[10].innerText = "";
      errores[11].innerText = "";
    };

    formularioAlumnos.confirmar_contrasenia.oninput = () => {
      errores[10].innerText = "";
      errores[11].innerText = "";
    };

    mostrarform(false);
    formularioAlumnos.apellido_paterno.onkeypress = restringirSoloLetras;
    formularioAlumnos.apellido_materno.onkeypress = restringirSoloLetras;
    formularioAlumnos.nombre.onkeypress = restringirSoloLetras;
    formularioAlumnos.telefono.onkeypress = restringirSoloNumeros;
    formularioAlumnos.numero_cuenta.onkeypress = restringirSoloNumeros;

    $("#formulario").on("submit", (e) => {
      e.preventDefault();
      if (!validarCampos()) {
        agregarEditarAlumno(e, operacion);
      }
    });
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
    document.querySelector("#hombre").checked = false;
    document.querySelector("#mujer").checked = false;

    document.querySelector("#alumno").checked = true;
    document.querySelector("#administrador").checked = false;

    $("#numero_cuenta").val("");

    errores.forEach((error) => (error.innerText = ""));
  };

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
          formularioAlumnos.numero_cuenta.readOnly = false;
          formularioAlumnos.numero_cuenta.classList.remove(
            "formulario-datos__control_readonly"
          );
          formularioAlumnos.numero_cuenta.focus();
          etiquetaContrasenia.innerHTML = "Contraseña (*):";
          etiquetaConfirmarContrasenia.innerHTML = "Confirmar contraseña (*):";
          break;
        case "editar":
          formularioAlumnos.numero_cuenta.readOnly = true;
          formularioAlumnos.numero_cuenta.classList.add(
            "formulario-datos__control_readonly"
          );
          formularioAlumnos.apellido_paterno.focus();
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

  const cancelarform = () => {
    limpiar();
    mostrarform(false);
  };

  botonesCancelar.forEach((boton) => {
    boton.onclick = () => {
      cancelarform();
    };
  });

  const agregarEditarAlumno = async (e, operacion) => {
    e.preventDefault();
    $("#btnGuardar").prop("disabled", true);
    let formData = new FormData(formularioAlumnos);

    let peticion = await fetch(`alumnos/${operacion}Alumno`, {
      method: "POST",
      body: formData,
    });

    const respuesta = await peticion.json();
    const mensajeError = `Ocurrió un error al tratar de ${
      operacion === "agregar" ? "registrar al" : "actualizar los datos del"
    } alumno.\nError: ${respuesta}`;

    if (respuesta) {
      swal({
        title: "Éxito",
        text:
          operacion === "agregar"
            ? "Alumno registrado correctamente"
            : "Datos del alumno actualizados correctamente",
        icon: "success",
      }).then(() => {
        mostrarform(false);
        refrescarTabla();
        limpiar();
      });
    } else if (respuesta.includes("Duplicate entry")) {
      let variableDuplicada = obtenerVariableDuplicada(respuesta);

      swal({
        title: "Error",
        text: `Ya existe un alumno con ese ${variableDuplicada}. Por favor modifiqué sus datos e intentelo nuevamente`,
        icon: "error",
      }).then(() => {
        switch (variableDuplicada) {
          case "número de cuenta":
            formularioAlumnos.numero_cuenta.focus();
            errores[0].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`;
            break;
          case "número de teléfono":
            formularioAlumnos.telefono.focus();
            errores[7].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`;
            break;
          case "correo electrónico":
            formularioAlumnos.email.focus();
            errores[8].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`;
            break;
          case "nombre de usuario":
            formularioAlumnos.usuario.focus();
            errores[9].innerHTML = `Ya existe un alumno con ese ${variableDuplicada}`;
            break;
        }
      });
    } else {
      swal({
        title: "Error",
        text: mensajeError,
        icon: "error",
      });
    }
  };

  const refrescarTabla = async () => {
    const peticion = await fetch("alumnos/obtenerAlumnos");

    const informacionAlumnos = await peticion.json();

    tablaAlumnos.clear();

    // Añade las nuevas validaciones al DataTable
    informacionAlumnos.forEach((alumno) => {
      tablaAlumnos.row
        .add([
          `
            <div class="tabla__contenedor-botones">
                <button class="btn btn-warning"
                    data-boton-editar-alumno='${alumno.id}'>
                    <li class="fa fa-pencil"></li>
                </button>
                ${
                  alumno.nivel_acceso == "I"
                    ? `<button class="btn btn-primary" data-boton-activar-alumno='${alumno.id}'>
                    <li class="fa fa-check"></li>
                </button>`
                    : `<button class="btn btn-danger" data-boton-desactivar-alumno='${alumno.id}'>
                    <li class="fa fa-close"></li>
                </button>`
                }
            </div>
            `,
          alumno.semestre,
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
          alumno.telefono === null || alumno.telefono == ""
            ? "Sin teléfono"
            : alumno.telefono,
          alumno.email === null || alumno.email == ""
            ? "Sin email"
            : alumno.email,
          alumno.nivel_acceso == "I"
            ? `<span class="label bg-red">Desactivado</span>`
            : `<span class="label bg-green">Activado</span>`,
        ])
        .draw(false); // Usa draw(false) para que no se recalcule la paginación cada vez que se añade una fila
    });
  };

  const mostrar = async (idusuario) => {
    operacion = "editar";

    let parametros = new FormData();
    parametros.append("id_alumno", idusuario);

    let peticion = await fetch("alumnos/obtenerDatosAlumno", {
      method: "POST",
      body: parametros,
    });
    let datosAlumno = await peticion.json();

    mostrarform(true);

    $("#numero_cuenta").val(datosAlumno.numero_cuenta);
    $("#apellido_paterno").val(datosAlumno.apellido_paterno);
    $("#apellido_materno").val(datosAlumno.apellido_materno);
    $("#nombre").val(datosAlumno.nombre);

    formularioAlumnos.sexo.value = datosAlumno.sexo;
    formularioAlumnos.estatus_academico.value = datosAlumno.regular;

    $("#grado").val(datosAlumno.grado);
    $("#direccion").val(datosAlumno.direccion);
    $("#telefono").val(datosAlumno.telefono);
    $("#email").val(datosAlumno.email);
    $("#usuario").val(datosAlumno.usuario);
    $("#generacion").val(datosAlumno.generacion);
    $("#semestre").val(datosAlumno.semestre);

    switch (datosAlumno.nivel_acceso) {
      case "2":
        document.querySelector("#alumno").checked = true;
        document.querySelector("#administrador").checked = false;
        break;
      case "4":
        document.querySelector("#alumno").checked = false;
        document.querySelector("#administrador").checked = true;
        break;
    }
  };

  const activarDesactivarAlumno = async (idAlumno, operacion) => {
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
      datos.append("id_alumno", idAlumno);
      datos.append("nivel_acceso", operacion === "activar" ? "A" : "I");
      let peticion = await fetch("alumnos/activarDesactivarAlumno", {
        method: "POST",
        body: datos,
      });
      let operacionExitosa = await peticion.json();

      if (operacionExitosa) {
        swal({
          title: "Éxito",
          text: `Ha dado de ${
            operacion === "activar" ? "alta" : "baja"
          } al alumno correctamente`,
          icon: "success",
        });
        refrescarTabla();
      } else {
        swal({
          title: "Error",
          text: `Ocurrió un error al tratar de dar de ${
            operacion === "activar" ? "alta" : "baja"
          } al alumno.\nError: ${e}`,
          icon: "error",
        });
      }
    }
  };

  formularioAlumnos.onchange = (e) => {
    switch (e.target.name) {
      case "sexo":
        errores[4].innerHTML = "";
        break;
      case "generacion":
        errores[5].innerHTML = "";
        break;
    }
  };

  asignarFuncionalidadBotones(
    "alumnos",
    mostrar,
    activarDesactivarAlumno
  );

  init();
})();
