(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const formularioActualizarDatos =
      document.querySelector("[data-formulario]");
    const mensajesError = document.querySelectorAll("[data-mensaje-error]");
    const btnMostrarContrasenia = document.querySelectorAll(
      "[data-mostrarClave]"
    );

    btnMostrarContrasenia.forEach((boton) => {
      boton.onclick = () => alternarVisibilidadContrasenia(btnMostrarContrasenia, formularioActualizarDatos);
    });

    //Limpieza de errores para el campo de teléfono
    formularioActualizarDatos.telefono.oninput = () => (mensajesError[0].innerHTML = "");

    //Limpieza de errores para las contraseñas
    formularioActualizarDatos.contrasenia.oninput = () => {
      mensajesError[1].innerHTML = "";
      mensajesError[2].innerHTML = "";
    };
    formularioActualizarDatos.confirmar_contrasenia.oninput = () => {
      mensajesError[1].innerHTML = "";
      mensajesError[2].innerHTML = "";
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

    formularioActualizarDatos.telefono.onkeypress = restringirSoloNumeros;

    const validarCampos = () => {
      let hayErrores = false;

      //Validaciones para la contraseña
      if (formularioActualizarDatos.contrasenia.value.trim() != "") {
        if (
          formularioActualizarDatos.confirmar_contrasenia.value.trim() == ""
        ) {
          hayErrores = true;
          mensajesError[2].innerText = "Por favor, confirma la contraseña";
          formularioActualizarDatos.confirmar_contrasenia.focus();
        } else if (
          formularioActualizarDatos.contrasenia.value !=
          formularioActualizarDatos.confirmar_contrasenia.value
        ) {
          hayErrores = true;
          mensajesError[1].innerText = "Las contraseñas no coinciden";
          formularioActualizarDatos.contrasenia.focus();
        }
      }
      //Validaciones para el telefono
      if (
        formularioActualizarDatos.telefono.validity.valueMissing ||
        formularioActualizarDatos.telefono.value.trim() == ""
      ) {
        hayErrores = true;
        mensajesError[0].innerText = "Por favor, escriba su teléfono";
        formularioActualizarDatos.telefono.focus();
      } else if (formularioActualizarDatos.telefono.validity.tooShort) {
        hayErrores = true;
        mensajesError[0].innerText = "El número de teléfono debe de tener 10 digitos";
        formularioActualizarDatos.telefono.focus();
      }

      return hayErrores;
    };

    const actualizarDatosUsuario = async () => {
      const datosFormulario = new FormData(formularioActualizarDatos);
      let peticion = await fetch("datos-alumno/actualizarDatos", {
        method: "POST",
        body: datosFormulario,
      });

      let respuestaPeticion = await peticion.json();

      if (respuestaPeticion.operacion_exitosa) {
        swal({
          title: "Éxito",
          text: "Se han actualizado correctamente sus datos",
          icon: "success",
        });
      }
      else if (respuestaPeticion.error){
        swal({
          title: "Error",
          text: `${respuestaPeticion.error}`,
          icon: "error",
        });
      }
      else if (
        respuestaPeticion.error.includes("Duplicate entry") &&
        respuestaPeticion.error.includes("alumnos.telefono_UNIQUE")
      ) {
        swal({
          title: "Error",
          text: `Ya existe un alumno con ese teléfono. Por favor modifiqué sus datos e intentelo nuevamente`,
          icon: "error",
        }).then(() => {
          formularioActualizarDatos.telefono.focus();
          mensajesError[0].innerHTML = `Ya existe un alumno con ese teléfono`;
        });
      }
    };

    formularioActualizarDatos.onsubmit = async (e) => {
      e.preventDefault();
      if (!validarCampos()) actualizarDatosUsuario();
    };
  });
})();
