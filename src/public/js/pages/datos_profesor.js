(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const formularioActualizarDatos =
      document.querySelector("[data-formulario]");
    const nombresUsuario = document.querySelectorAll("[data-nombreUsuario]");
    const errores = document.querySelectorAll(
      ".formulario-datos__mensaje-error"
    );
    const inputs = document.querySelectorAll(
      "input[type='text'], input[type='email']"
    );
    const selectGrado = document.querySelector("select");
    const opcionSeleccionada = new Array(selectGrado.children.length);
    const btnMostrarContrasenia = document.querySelectorAll(
      "[data-mostrarClave]"
    );

    btnMostrarContrasenia.forEach((boton) => {
      boton.onclick = () => alternarVisibilidadContrasenia(btnMostrarContrasenia, formularioActualizarDatos);
    });

    const detectarOpcionSeleccionada = () => {
      for (let i = 0; i < 4; i++)
        opcionSeleccionada[i] = selectGrado.children[i].selected;
    };

    detectarOpcionSeleccionada();

    for (let i = 1; i < inputs.length; i++)
      inputs[i].oninput = () => (errores[i - 1].innerText = "");

    //Limpieza de errores para las contraseñas
    formularioActualizarDatos.contrasenia.oninput = () => {
      errores[7].innerHTML = "";
      errores[8].innerHTML = "";
    };
    formularioActualizarDatos.confirmar_contrasenia.oninput = () => {
      errores[7].innerHTML = "";
      errores[8].innerHTML = "";
    };

    formularioActualizarDatos.apellido_paterno.onkeypress =
      restringirSoloLetras;
    formularioActualizarDatos.apellido_materno.onkeypress =
      restringirSoloLetras;
    formularioActualizarDatos.nombre.onkeypress = restringirSoloLetras;
    formularioActualizarDatos.telefono.onkeypress = restringirSoloNumeros;

    const generarOpcionesMasculinas = (opcionSeleccionada) => `
        <option value="Lic." ${
          opcionSeleccionada[0] ? "selected" : ""
        }>Licenciado</option>
        <option value="Ing." ${
          opcionSeleccionada[1] ? "selected" : ""
        }>Ingeniero</option>
        <option value="Mtro." ${
          opcionSeleccionada[2] ? "selected" : ""
        }>Maestro</option>
        <option value="Dr." ${
          opcionSeleccionada[3] ? "selected" : ""
        }>Doctor</option>
        `;

    const generarOpcionesFemeninas = (opcionSeleccionada) => `
        <option value="Lic." ${
          opcionSeleccionada[0] ? "selected" : ""
        }>Licenciada</option>
        <option value="Ing." ${
          opcionSeleccionada[1] ? "selected" : ""
        }>Ingeniera</option>
        <option value="Mtra." ${
          opcionSeleccionada[2] ? "selected" : ""
        }>Maestra</option>
        <option value="Dra." ${
          opcionSeleccionada[3] ? "selected" : ""
        }>Doctora</option>
        `;

    const manejarCambioSexo = (value, opcionSeleccionada) => {
      const opciones = {
        H: generarOpcionesMasculinas(opcionSeleccionada),
        M: generarOpcionesFemeninas(opcionSeleccionada),
      };
      selectGrado.innerHTML = opciones[value] || "";
    };

    formularioActualizarDatos.onchange = (e) => {
      if (e.target.name === "sexo") {
        manejarCambioSexo(e.target.value, opcionSeleccionada);
      } else if (e.target.name === "grado") {
        detectarOpcionSeleccionada();
      }
    };

    const validarCampos = () => {
      let hayErrores = validarContrasenia();
      hayErrores = validarUsuario() || hayErrores;
      hayErrores = validarEmail() || hayErrores;
      hayErrores = validarTelefono() || hayErrores;
      hayErrores = validarDireccion() || hayErrores;
      hayErrores = validarNombre() || hayErrores;
      hayErrores = validarApellidoMaterno() || hayErrores;
      hayErrores = validarApellidoPaterno() || hayErrores;

      return hayErrores;
    };

    const validarContrasenia = () => {
      if (formularioActualizarDatos.contrasenia.value.trim() != "") {
        if (
          formularioActualizarDatos.confirmar_contrasenia.value.trim() == ""
        ) {
          errores[8].innerText = "Por favor, confirma la contraseña";
          formularioActualizarDatos.confirmar_contrasenia.focus();
          return true;
        } else if (
          formularioActualizarDatos.contrasenia.value !=
          formularioActualizarDatos.confirmar_contrasenia.value
        ) {
          errores[7].innerText = "Las contraseñas no coinciden";
          formularioActualizarDatos.contrasenia.focus();
          return true;
        }
      }
      return false;
    };

    const validarUsuario = () => {
      if (
        formularioActualizarDatos.usuario.validity.valueMissing ||
        formularioActualizarDatos.usuario.value.trim() == ""
      ) {
        errores[6].innerText = "Por favor, escriba su usuario";
        formularioActualizarDatos.usuario.focus();
        return true;
      }

      return false;
    };

    const validarEmail = () => {
      if (
        formularioActualizarDatos.email.validity.valueMissing ||
        formularioActualizarDatos.email.value.trim() == ""
      ) {
        errores[5].innerText = "Por favor, escriba su correo electrónico";
        formularioActualizarDatos.email.focus();
        return true;
      } else if (formularioActualizarDatos.email.validity.patternMismatch) {
        errores[5].innerText =
          "Por favor, escriba su correo institucional. Ejemplo: usuario@uaeh.edu.mx";
        formularioActualizarDatos.email.focus();
        return true;
      }
      return false;
    };

    const validarTelefono = () => {
      if (
        formularioActualizarDatos.telefono.validity.valueMissing ||
        formularioActualizarDatos.telefono.value.trim() == ""
      ) {
        errores[4].innerText = "Por favor, escriba su teléfono";
        formularioActualizarDatos.telefono.focus();
        return true;
      } else if (formularioActualizarDatos.telefono.validity.tooShort) {
        errores[4].innerText = "El número de teléfono debe de tener 10 digitos";
        formularioActualizarDatos.telefono.focus();
        return true;
      }
      return false;
    };

    const validarDireccion = () => {
      if (
        formularioActualizarDatos.direccion.validity.valueMissing ||
        formularioActualizarDatos.direccion.value.trim() == ""
      ) {
        errores[3].innerText = "Por favor, escriba su direccion";
        formularioActualizarDatos.direccion.focus();
        return true;
      }
      return false;
    };

    const validarNombre = () => {
      let regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]*$/;
      if (
        formularioActualizarDatos.nombre.validity.valueMissing ||
        formularioActualizarDatos.nombre.value.trim() == ""
      ) {
        errores[2].innerText = "Por favor, escriba su nombre";
        formularioActualizarDatos.nombre.focus();
        return true;
      } else if (!regex.test(formularioActualizarDatos.nombre.value)) {
        errores[2].innerText =
          "El nombre no puede contener números, símbolos o signos.";
        formularioActualizarDatos.nombre.focus();
        return true;
      }
      return false;
    };

    const validarApellidoMaterno = () => {
      let regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]*$/;
      if (
        formularioActualizarDatos.apellido_materno.validity.valueMissing ||
        formularioActualizarDatos.apellido_materno.value.trim() == ""
      ) {
        errores[1].innerText = "Por favor, escriba su apellido materno";
        formularioActualizarDatos.apellido_materno.focus();
        return true;
      } else if (
        !regex.test(formularioActualizarDatos.apellido_materno.value)
      ) {
        errores[1].innerText =
          "El apellido materno no puede contener números, símbolos o signos.";
        formularioActualizarDatos.apellido_materno.focus();
        return true;
      }
      return false;
    };

    const validarApellidoPaterno = () => {
      let regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s-]*$/;
      if (
        formularioActualizarDatos.apellido_paterno.validity.valueMissing ||
        formularioActualizarDatos.apellido_paterno.value.trim() == ""
      ) {
        errores[0].innerText = "Por favor, escriba su apellido paterno";
        formularioActualizarDatos.apellido_paterno.focus();
        return true;
      } else if (
        !regex.test(formularioActualizarDatos.apellido_paterno.value)
      ) {
        errores[0].innerText =
          "El apellido paterno no puede contener números, símbolos o signos.";
        formularioActualizarDatos.apellido_paterno.focus();
        return true;
      }
      return false;
    };

    const actualizarDatosUsuario = async () => {
      const datosFormulario = new FormData(formularioActualizarDatos);

      let peticion = await fetch("datosDocente/actualizarDatos", {
        method: "POST",
        body: datosFormulario,
      });

      let respuestaPeticion = await peticion.json();

      //Si el docente se agrega correctamente
      if (respuestaPeticion.status == 1) {
        swal({
          title: "Éxito",
          text: "Datos del usuario actualizados correctamente",
          icon: "success",
        }).then(() => {
          nombresUsuario[0].innerHTML = `${formularioActualizarDatos.grado.value} ${formularioActualizarDatos.apellido_paterno.value} ${formularioActualizarDatos.apellido_materno.value} ${formularioActualizarDatos.nombre.value}`;
          nombresUsuario[1].innerHTML = `${formularioActualizarDatos.grado.value} ${formularioActualizarDatos.apellido_paterno.value} ${formularioActualizarDatos.apellido_materno.value} ${formularioActualizarDatos.nombre.value}
                    <small>Proyectos terminales</small>`;
        });
      }
      // Si el docente no se inserta porque hay algun campo duplicado
      else if (respuestaPeticion.error.includes("Duplicate entry")) {
        let variableDuplicada = detectarVariableDuplicada(respuestaPeticion);

        swal({
          title: "Error",
          text: `Ya existe un profesor con ese ${variableDuplicada}. Por favor modifiqué sus datos e intentelo nuevamente`,
          icon: "error",
        }).then(() => enfocarVariableDuplicada(variableDuplicada));
      } else {
        swal({
          title: "Error",
          text: respuestaPeticion.error,
          icon: "error",
        });
      }
    };

    const detectarVariableDuplicada = (respuestaPeticion) => {
      if (respuestaPeticion.error.includes("profesores.usuario_UNIQUE")) {
        return "nombre de usuario"; //9
      }
      if (respuestaPeticion.error.includes("profesores.email_UNIQUE")) {
        return "correo electrónico"; // 8
      }
      if (respuestaPeticion.error.includes("profesores.telefono_UNIQUE")) {
        return "número de teléfono"; // 7
      }
      if (respuestaPeticion.error.includes("profesores.PRIMARY")) {
        return "número de empleado"; //0
      }
    };

    const enfocarVariableDuplicada = (variableDuplicada) => {
      switch (variableDuplicada) {
        case "número de empleado":
          formularioActualizarDatos.numero_empleado.focus();
          errores[0].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`;
          break;
        case "número de teléfono":
          formularioActualizarDatos.telefono.focus();
          errores[4].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`;
          break;
        case "correo electrónico":
          formularioActualizarDatos.email.focus();
          errores[5].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`;
          break;
        case "nombre de usuario":
          formularioActualizarDatos.usuario.focus();
          errores[6].innerHTML = `Ya existe un profesor con ese ${variableDuplicada}`;
          break;
      }
    };

    formularioActualizarDatos.onsubmit = async (e) => {
      e.preventDefault();
      if (!validarCampos()) {
        actualizarDatosUsuario();
      }
    };
  });
})();
