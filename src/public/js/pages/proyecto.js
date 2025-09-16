(() => {
  document.addEventListener("DOMContentLoaded", async () => {
    const btnNuevaValidacion = document.querySelector(
      "[data-btnNuevaValidacion]"
    );
    const btnNuevoVoto = document.querySelector("[data-btnNuevoVoto]");
    const btnEditarVoto = document.querySelector("[data-btnEditarVoto]");
    const btnReiniciarVotacion = document.querySelector(
      "[data-btnReiniciarVotacion]"
    );
    const btnEditarObjetivoGeneral = document.querySelector(
      "[data-btnEditarObjetivoGeneral]"
    );
    const btnEditarObjetivosEspecificos = document.querySelector(
      "[data-btnEditarObjetivosEspecificos]"
    );
    const btnHabilitarResultadosVotacion = document.querySelector(
      "[data-btnHabilitar]"
    );
    const btnDeshabilitarResultadosVotacion = document.querySelector(
      "[data-btnDeshabilitar]"
    );

    const objetivoGeneral = document.querySelector("[data-objetivoGeneral]");
    const objetivosEspecificos = document.querySelector(
      "[data-objetivosEspecificos]"
    );

    const inputNumeroEmpleado = document.querySelector("[data-numeroEmpleado]");
    const urlActual = new URL(window.location);
    const idProyecto = urlActual.searchParams.get("id");
    const graficaVotos = document.querySelector("[data-graficaVotos]");
    const nombreEstudiante = document.querySelector(
      "[data-nombreEstudiante]"
    ).innerText;
    const etiquetaResultadoVotacion = document.querySelector(
      "[data-resultadoVotacion]"
    );
    const correoAlumno1 = document
      .querySelector("[data-correoAlumno1]")
      .dataset.correoalumno1.trim();
    const correoAlumno2 = document
      .querySelector("[data-correoAlumno2]")
      .dataset.correoalumno2.trim();
    const correoDirector = document
      .querySelector("[data-correoDirector]")
      .dataset.correodirector.trim();
    const correoSinodal1 = document
      .querySelector("[data-correoSinodal1]")
      .dataset.correosinodal1.trim();
    const correoSinodal2 = document
      .querySelector("[data-correoSinodal2]")
      .dataset.correosinodal2.trim();
    const nombreAlumno1 = document
      .querySelector("[data-nombreAlumno1]")
      .dataset.nombrealumno1.trim();
    const nombreAlumno2 = document
      .querySelector("[data-nombreAlumno2]")
      .dataset.nombrealumno2.trim();
    const nombreDirector = document
      .querySelector("[data-nombreDirector]")
      .dataset.nombredirector.trim();
    const nombreSinodal1 = document
      .querySelector("[data-nombreSinodal1]")
      .dataset.nombresinodal1.trim();
    const nombreSinodal2 = document
      .querySelector("[data-nombreSinodal2]")
      .dataset.nombresinodal2.trim();

    const contenedorEnlaceTesis = document.querySelector(
      "[data-contenedorEnlaceTesis]"
    );
    let enlaceTesis = document.querySelector("[data-enlaceTesis]");
    const btnEditarEnlaceTesis = document.querySelector(
      "[data-btnEditarEnlace]"
    );
    let botonesMoverEnCurso = document.querySelectorAll(
      "[data-btnMoverEnCurso]"
    );
    const botonesCancelarActividad = document.querySelectorAll(
      "[data-btnCancelarActividad]"
    );
    const botonesMoverARevision = document.querySelectorAll(
      "[data-btnMoverARevision]"
    );
    const botonesRechazarAvance = document.querySelectorAll(
      "[data-btnRechazarAvance]"
    );
    const botonesAceptarAvance = document.querySelectorAll(
      "[data-btnAprobarAvance]"
    );

    const actividadesPendientes = document.querySelector(
      "[data-actividadesPendientes]"
    );
    const actividadesEnCurso = document.querySelector(
      "[data-actividadesEnCurso]"
    );
    const actividadesEnRevision = document.querySelector(
      "[data-actividadesEnRevision]"
    );
    const actividadesConAprobacionPendiente = document.querySelector(
      "[data-actividadesAprobacionPendiente]"
    );
    const actividadesAprobadas = document.querySelector(
      "[data-actividadesAprobadas]"
    );

    const btnNuevaEvaluacion = document.querySelector(
      "[data-btnNuevaEvaluacion]"
    );

    btnNuevaEvaluacion.onclick = () =>
      (window.location.href = `evaluacion?id=${idProyecto}`);

    const semestre = document.querySelector("[data-semestre]").value;

    let primeraGrafica = true;
    let graficoVotaciones;

    if (btnHabilitarResultadosVotacion !== null) {
      const datos = new FormData();
      datos.append("id_proyecto", idProyecto);
      datos.append("mostrar_resultados_votacion", "1");

      btnHabilitarResultadosVotacion.onclick = async () => {
        const peticion = await fetch(
          "proyecto/habilitarDeshabilitarResultadosVotacion",
          {
            method: "POST",
            body: datos,
          }
        );

        const resultadosHabilitados = await peticion.json();

        if (resultadosHabilitados) {
          await swal({
            title: "Éxito",
            text: "Se han habilitado los resultados de la votación correctamente",
            icon: "success",
          });
          window.location.reload();
        } else {
          await swal({
            title: "Error",
            text: "Ocurrio un error al habilitar los resultados de la votación. Por favor intentelo de nuevo más tarde",
            icon: "error",
          });
        }
      };
    }

    if (btnDeshabilitarResultadosVotacion !== null) {
      const datos = new FormData();
      datos.append("id_proyecto", idProyecto);
      datos.append("mostrar_resultados_votacion", "0");

      btnDeshabilitarResultadosVotacion.onclick = async () => {
        const peticion = await fetch(
          "proyecto/habilitarDeshabilitarResultadosVotacion",
          {
            method: "POST",
            body: datos,
          }
        );

        const resultadosHabilitados = await peticion.json();

        if (resultadosHabilitados) {
          await swal({
            title: "Éxito",
            text: "Se han deshabilitado los resultados de la votación correctamente",
            icon: "success",
          });
          window.location.reload();
        } else {
          await swal({
            title: "Error",
            text: "Ocurrio un error al deshabilitar los resultados de la votación. Por favor intentelo de nuevo más tarde",
            icon: "error",
          });
        }
      };
    }

    if (btnEditarObjetivoGeneral !== null) {
      btnEditarObjetivoGeneral.onclick = async () => {
        const continuarInsercion = await swal({
          title: "Objetivo general",
          content: {
            element: "textarea",
            attributes: {
              placeholder: "Escriba el objetivo general",
              id: "myTextarea",
              rows: 10,
              style: "resize: none;",
              value: `${
                objetivoGeneral.innerText ==
                "Aún no se ha definido el objetivo general."
                  ? ""
                  : objetivoGeneral.innerText
              }`,
            },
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
              text: `${
                objetivoGeneral.innerText ==
                "Aún no se ha definido el objetivo general."
                  ? "Agregar"
                  : "Editar"
              } objetivo general`,
              value: true,
              visible: true,
              className: "btn btn-success",
              closeModal: true,
            },
          },
        });

        if (continuarInsercion) {
          const textAreaValidaciones = document.querySelector(
            ".swal-content__textarea"
          );
          let objetivoGeneralTextArea = await textAreaValidaciones.value.trim();

          const datos = new FormData();
          datos.append("id_proyecto", idProyecto);
          datos.append("objetivo_general", objetivoGeneralTextArea);

          if (
            objetivoGeneralTextArea != "" &&
            objetivoGeneralTextArea != null
          ) {
            let peticion = await fetch("proyecto/editarObjetivoGeneral", {
              method: "POST",
              body: datos,
            });

            let objetivoEditado = await peticion.json();

            if (objetivoEditado) {
              swal({
                title: "Éxito",
                text: "Objetivo editado correctamente",
                icon: "success",
              });

              objetivoGeneral.innerText = objetivoGeneralTextArea;
            } else {
              swal({
                title: "Error",
                text: `Ocurrió un error al tratar de ${
                  objetivoGeneral.innerText ==
                  "Aún no se ha definido el objetivo general."
                    ? "agregar"
                    : "editar"
                } el objetivo general`,
                icon: "error",
              });
            }
          } else {
            swal({
              title: "Error",
              text: "No se puede dejar el objetivo general en blanco",
              icon: "error",
            });
          }
        }
      };
    }

    if (btnEditarObjetivosEspecificos !== null) {
      btnEditarObjetivosEspecificos.onclick = async () => {
        const continuarInsercion = await swal({
          title: "Objetivos específicos",
          content: {
            element: "textarea",
            attributes: {
              placeholder:
                "Escriba los objetivos generales en forma de lista, separandolos con un salto de línea, por ejemplo:\n\n1. Implementar un sistema...\n2. Desarrollar un prototipo...\n3. Optimizar el proceso...",
              id: "myTextarea",
              rows: 10,
              style: "resize: none;",
              value: `${
                objetivosEspecificos.innerText ==
                "Aún no se han definido los objetivos específicos."
                  ? ""
                  : objetivosEspecificos.innerText
              }`,
            },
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
              text: `${
                objetivosEspecificos.innerText ==
                "Aún no se han definido los objetivos específicos."
                  ? "Agregar"
                  : "Editar"
              } objetivos específicos`,
              value: true,
              visible: true,
              className: "btn btn-success",
              closeModal: true,
            },
          },
        });

        if (continuarInsercion) {
          const textAreaValidaciones = document.querySelector(
            ".swal-content__textarea"
          );
          let objetivosEspecificosTextArea =
            await textAreaValidaciones.value.trim();
          let objetivosEspecificosTextAreaModificados =
            objetivosEspecificosTextArea.replaceAll("\n", "SALTO");

          const datos = new FormData();
          datos.append("id_proyecto", idProyecto);
          datos.append(
            "objetivos_especificos",
            objetivosEspecificosTextAreaModificados
          );

          if (
            objetivosEspecificosTextArea != "" &&
            objetivosEspecificosTextArea != null
          ) {
            let peticion = await fetch("proyecto/editarObjetivosEspecificos", {
              method: "POST",
              body: datos,
            });

            let objetivoEditado = await peticion.json();

            if (objetivoEditado) {
              swal({
                title: "Éxito",
                text: "Objetivos editados correctamente",
                icon: "success",
              });

              objetivosEspecificos.innerText = objetivosEspecificosTextArea;
            } else {
              swal({
                title: "Error",
                text: `Ocurrió un error al tratar de ${
                  objetivosEspecificos.innerText ==
                  "Aún no se han definido los objetivos específicos."
                    ? "agregar"
                    : "editar"
                } los objetivos específicos`,
                icon: "error",
              });
            }
          } else {
            swal({
              title: "Error",
              text: "No se pueden dejar los objetivos específicos en blanco",
              icon: "error",
            });
          }
        }
      };
    }

    const validarEnlaceNoVacio = (valor) => valor !== "";

    const validarEnlaceGoogleDocs = (valor) =>
      valor.includes("https://docs.google.com/document/") && valor.length > 33;

    const prepararDatos = (idProyecto, enlace) => {
      const datos = new FormData();
      datos.append("id_proyecto", idProyecto);
      datos.append("enlace_tesis", enlace);
      return datos;
    };

    const guardarEnlace = async (datos) => {
      const peticion = await fetch("seguimiento-tesis/editarEnlaceTesis", {
        method: "POST",
        body: datos,
      });
      return await peticion.json();
    };

    const actualizarUIEnlace = (enlaceTesisInput) => {
      if (enlaceTesis === null) {
        enlaceTesis = document.createElement("a");
      }
      enlaceTesis.setAttribute("href", enlaceTesisInput);
      enlaceTesis.innerHTML = `<p class="formulario-datos__etiqueta">Enlace al documento: </p>${enlaceTesisInput}`;
      enlaceTesis.setAttribute("target", "_blank");

      if (btnEditarEnlaceTesis.innerText.trim() === "Agregar enlace") {
        contenedorEnlaceTesis.innerHTML = ``;
        contenedorEnlaceTesis.appendChild(enlaceTesis);
        contenedorEnlaceTesis.style.marginBottom = "15px";
        btnEditarEnlaceTesis.innerHTML = `<i class="fa-solid fa-link"></i> Editar enlace`;
        btnEditarEnlaceTesis.classList.remove("btn-success");
        btnEditarEnlaceTesis.classList.add("btn-warning");
      }

      botonesMoverEnCurso.forEach(
        (btnMoverEnCurso) => (btnMoverEnCurso.disabled = false)
      );
    };

    const mostrarError = (texto) => {
      swal({ title: "Error", text: texto, icon: "error" });
    };

    const mostrarExito = (texto) => {
      swal({ title: "Éxito", text: texto, icon: "success" });
    };

    const accionTexto = () => {
      return btnEditarEnlaceTesis.innerText.trim() === "Agregar enlace"
        ? "agregado"
        : "editado";
    };

    if (btnEditarEnlaceTesis !== null) {
      btnEditarEnlaceTesis.onclick = async () => {
        const continuarInsercion = await swal({
          title: btnEditarEnlaceTesis.innerText,
          content: {
            element: "input",
            attributes: {
              placeholder: "https://docs.google.com/document/...",
              value: enlaceTesis === null ? "" : enlaceTesis.innerHTML.trim(),
              id: "myInput",
            },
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
              text: `${
                btnEditarEnlaceTesis.innerText.trim() === "Agregar enlace"
                  ? "Agregar"
                  : "Editar"
              } enlace`,
              value: true,
              visible: true,
              className: "btn btn-success",
              closeModal: true,
            },
          },
          icon: "info",
        });

        if (!continuarInsercion) return;

        const inputEnlace = document.querySelector(".swal-content__input");
        const enlaceTesisInput = inputEnlace.value.trim();

        if (!validarEnlaceNoVacio(enlaceTesisInput))
          return mostrarError("No se puede colocar un enlace en blanco");

        if (!validarEnlaceGoogleDocs(enlaceTesisInput))
          return mostrarError(
            "El enlace ingresado no corresponde al de un documento de Google Drive"
          );

        const datos = prepararDatos(idProyecto, enlaceTesisInput);
        const enlaceTesisEditado = await guardarEnlace(datos);

        if (!enlaceTesisEditado)
          return mostrarError(
            `Ha ocurrido un error al tratar de ${accionTexto()} el enlace. Por favor intentelo de nuevo más tarde`
          );

        actualizarUIEnlace(enlaceTesisInput);
        mostrarExito(`Enlace ${accionTexto()} correctamente`);
      };
    }

    const moverActividadAEnCurso = async (e) => {
      let elemento;
      if (actividadesEnCurso.children.length == 0) {
        switch (e.target.tagName) {
          case "BUTTON":
            elemento = e.target.parentElement.previousElementSibling;
            break;
          case "svg":
            elemento =
              e.target.parentElement.parentElement.previousElementSibling;
            break;
          case "path":
            elemento =
              e.target.parentElement.parentElement.parentElement
                .previousElementSibling;
            break;
        }
        const filaActividad = document.createElement("tr");
        const actividad = document.createElement("td");
        actividad.classList.add("tarjetas__actividad");
        actividad.setAttribute(
          "data-id_seguimiento",
          elemento.dataset.id_seguimiento
        );

        const celdaBotonCancelar = document.createElement("td");
        celdaBotonCancelar.classList.add("tarjetas__celda-boton");
        const btnCancelar = document.createElement("button");
        btnCancelar.classList.add("btn", "btn-danger");
        btnCancelar.onclick = moverActividadAPendientes;
        btnCancelar.innerHTML = `<i class="fa-solid fa-ban"></i>`;
        celdaBotonCancelar.appendChild(btnCancelar);

        const celdaBotonMover = document.createElement("td");
        celdaBotonMover.classList.add("tarjetas__celda-boton");
        const btnMoverEnRevision = document.createElement("button");
        btnMoverEnRevision.onclick = moverActividadAEnRevision;
        btnMoverEnRevision.classList.add("btn", "btn-success");
        btnMoverEnRevision.innerHTML = `<i class="fa-solid fa-arrow-right">`;
        celdaBotonMover.appendChild(btnMoverEnRevision);

        actividad.innerText = elemento.innerText;
        filaActividad.appendChild(actividad);
        filaActividad.appendChild(celdaBotonCancelar);
        filaActividad.appendChild(celdaBotonMover);

        const datos = new FormData();
        datos.append("id_seguimiento", elemento.dataset.id_seguimiento);
        datos.append("estado", "2");

        let peticion = await fetch("seguimiento-tesis/cambiarEstadoActividad", {
          method: "POST",
          body: datos,
        });

        let actividadMovida = await peticion.json();

        if (actividadMovida) {
          actividadesEnCurso.appendChild(filaActividad);
          elemento.parentElement.remove();
          botonesMoverEnCurso.forEach(
            (btnMoverEncurso) => (btnMoverEncurso.disabled = true)
          );
        } else {
          swal({
            title: "Error",
            text: "Ocurrió un error al tratar de mover la actividad a el apartado 'En Curso'. Intentelo de nuevo más tarde",
            icon: "error",
          });
        }
      }
    };

    botonesMoverEnCurso.forEach(
      (btnMoverEncurso) => (btnMoverEncurso.onclick = moverActividadAEnCurso)
    );

    const moverActividadAPendientes = async (e) => {
      let elemento;

      switch (e.target.tagName) {
        case "BUTTON":
          elemento = e.target.parentElement.previousElementSibling;
          break;
        case "svg":
          elemento =
            e.target.parentElement.parentElement.previousElementSibling;
          break;
        case "path":
          elemento =
            e.target.parentElement.parentElement.parentElement
              .previousElementSibling;
          break;
      }

      const datos = new FormData();
      datos.append("id_seguimiento", elemento.dataset.id_seguimiento);
      datos.append("estado", "1");

      let peticion = await fetch("seguimiento-tesis/cambiarEstadoActividad", {
        method: "POST",
        body: datos,
      });

      let actividadMovida = await peticion.json();

      if (actividadMovida) {
        datos.append("id_proyecto", idProyecto);
        peticion = await fetch("seguimiento-tesis/obtenerSeguimientoTesis", {
          method: "POST",
          body: datos,
        });

        let seguimiento = await peticion.json();

        actividadesPendientes.innerHTML = "";
        seguimiento.forEach((actividadSeguimiento) => {
          if (actividadSeguimiento.estado == "1") {
            const filaActividad = document.createElement("tr");
            const actividad = document.createElement("td");
            actividad.classList.add("tarjetas__actividad");
            actividad.setAttribute(
              "data-id_seguimiento",
              actividadSeguimiento.id_seguimiento
            );

            const celdaBotonMover = document.createElement("td");
            celdaBotonMover.classList.add("tarjetas__celda-boton");
            const btnMoverEnRevision = document.createElement("button");
            btnMoverEnRevision.classList.add("btn", "btn-success");
            btnMoverEnRevision.onclick = moverActividadAEnCurso;
            btnMoverEnRevision.innerHTML = `<i class="fa-solid fa-arrow-right">`;
            btnMoverEnRevision.setAttribute("data-btnMoverEnCurso", "");
            celdaBotonMover.appendChild(btnMoverEnRevision);

            actividad.innerText = actividadSeguimiento.apartado;
            filaActividad.appendChild(actividad);
            filaActividad.appendChild(celdaBotonMover);
            actividadesPendientes.appendChild(filaActividad);
          }
        });

        elemento.parentElement.remove();
        botonesMoverEnCurso = document.querySelectorAll(
          "[data-btnMoverEnCurso]"
        );
        botonesMoverEnCurso.forEach(
          (btnMoverEnCurso) => (btnMoverEnCurso.disabled = false)
        );
      } else {
        swal({
          title: "Error",
          text: "Ocurrió un error al tratar de mover la actividad a el apartado 'En Curso'. Intentelo de nuevo más tarde",
          icon: "error",
        });
      }
    };

    botonesCancelarActividad.forEach(
      (btnCancelarActividad) =>
        (btnCancelarActividad.onclick = moverActividadAPendientes)
    );

    const moverActividadAEnRevision = async (e) => {
      let elemento;
      switch (e.target.tagName) {
        case "BUTTON":
          elemento =
            e.target.parentElement.previousElementSibling
              .previousElementSibling;
          break;
        case "svg":
          elemento =
            e.target.parentElement.parentElement.previousElementSibling
              .previousElementSibling;
          break;
        case "path":
          elemento =
            e.target.parentElement.parentElement.parentElement
              .previousElementSibling.previousElementSibling;
          break;
      }

      const filaActividad = document.createElement("tr");
      const actividad = document.createElement("td");
      actividad.setAttribute(
        "data-id_seguimiento",
        elemento.dataset.id_seguimiento
      );
      actividad.innerText = elemento.innerText;
      filaActividad.appendChild(actividad);

      const datos = new FormData();
      datos.append("id_seguimiento", elemento.dataset.id_seguimiento);
      datos.append("estado", "3");

      let peticion = await fetch("seguimiento-tesis/cambiarEstadoActividad", {
        method: "POST",
        body: datos,
      });

      let actividadMovida = await peticion.json();

      if (actividadMovida) {
        actividadesEnRevision.appendChild(filaActividad);
        elemento.parentElement.remove();
        botonesMoverEnCurso.forEach(
          (btnMoverEnCurso) => (btnMoverEnCurso.disabled = false)
        );
        // datos.append("correo_director", "azr230502@gmail.com")
        // datos.append("correo_sinodal1", "zra230502@gmail.com")
        // datos.append("correo_sinodal2", "za447459@uaeh.edu.mx")
        datos.append("correo_director", correoDirector);
        datos.append("correo_sinodal1", correoSinodal1);
        datos.append("correo_sinodal2", correoSinodal2);
        datos.append("nombre_alumno1", nombreAlumno1);
        datos.append("nombre_alumno2", nombreAlumno2);
        datos.append("nombre_director", nombreDirector);
        datos.append("nombre_sinodal1", nombreSinodal1);
        datos.append("nombre_sinodal2", nombreSinodal2);
        datos.append("nombre_apartado", actividad.innerText.trim());
        datos.append("enlace_tesis", enlaceTesis.innerHTML.trim());
        datos.append("id_proyecto", idProyecto);
        datos.append("correoParaDocentes", true);

        fetch("correo/enviarCorreo", {
          method: "POST",
          body: datos,
        });
      } else {
        swal({
          title: "Error",
          text: "Ocurrió un error al tratar de mover la actividad a el apartado 'En Revisión'. Intentelo de nuevo más tarde",
          icon: "error",
        });
      }
    };

    botonesMoverARevision.forEach(
      (btnMoverARevision) =>
        (btnMoverARevision.onclick = moverActividadAEnRevision)
    );

    botonesRechazarAvance.forEach((btnRechazarAvance) => {
      btnRechazarAvance.onclick = async (e) => {
        const elemento = obtenerElemento(e.target);
        const filaActividad = crearFilaActividad(elemento);

        const datos = prepararDatosSeguimiento(elemento.dataset.id_seguimiento);

        const actividadMovida = await moverActividad(datos);
        if (!actividadMovida)
          return mostrarError("Ocurrió un error. Intentelo de nuevo más tarde");

        elemento.parentElement.remove();

        const revisado = await saberSiApartadoFueRevisado(datos);

        if (revisado) {
          await eliminarActividadPendiente(datos);

          const seguimiento = await obtenerSeguimiento(datos);
          renderSeguimiento(seguimiento);

          const actividadesPendientes =
            await obtenerActividadesConValidacionPendientes(datos);
          renderActividadesConValidacion(actividadesPendientes);

          actividadesEnRevision.appendChild(filaActividad);
          habilitarBotonesMoverEnCurso();
          enviarCorreo(datos, elemento.innerText.trim());
        } else {
          const actividadesPendientes =
            await obtenerActividadesConValidacionPendientes(datos);
          renderActividadesConValidacion(actividadesPendientes);
        }
      };
    });

    const obtenerElemento = (target) => {
      switch (target.tagName) {
        case "BUTTON":
          return target.parentElement.previousElementSibling
            .previousElementSibling;
        case "svg":
          return target.parentElement.parentElement.previousElementSibling
            .previousElementSibling;
        case "path":
          return target.parentElement.parentElement.parentElement
            .previousElementSibling.previousElementSibling;
      }
    };

    const crearFilaActividad = (elemento) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `<td data-id_seguimiento="${elemento.dataset.id_seguimiento}">
                      ${elemento.innerText}
                    </td>`;
      return fila;
    };

    const prepararDatosSeguimiento = (idSeguimiento) => {
      const datos = new FormData();
      datos.append("id_seguimiento", idSeguimiento);
      datos.append("id_proyecto", idProyecto);
      datos.append("veredicto", "2");
      return datos;
    };

    const moverActividad = async (datos) => {
      return await (
        await fetch("seguimiento-tesis/aprobarRechazarAvancesTesis", {
          method: "POST",
          body: datos,
        })
      ).json();
    };

    const saberSiApartadoFueRevisado = async (datos) => {
      const result = await (
        await fetch("seguimiento-tesis/saberSiElApartadoYaFueRevisado", {
          method: "POST",
          body: datos,
        })
      ).json();
      return result.saberSiElApartadoYaFueRevisado == "1";
    };

    const eliminarActividadPendiente = async (datos) => {
      return await (
        await fetch("seguimiento-tesis/eliminarActividadPendiente", {
          method: "POST",
          body: datos,
        })
      ).json();
    };

    const obtenerSeguimiento = async (datos) => {
      return await (
        await fetch("seguimiento-tesis/obtenerSeguimientoTesis", {
          method: "POST",
          body: datos,
        })
      ).json();
    };

    const obtenerActividadesConValidacionPendientes = async (datos) => {
      return await (
        await fetch(
          "seguimiento-tesis/obtenerActividadesConValidacionPendientes",
          { method: "POST", body: datos }
        )
      ).json();
    };

    const renderSeguimiento = (seguimiento) => {
      actividadesPendientes.innerHTML = seguimiento
        .filter((a) => a.estado == "1")
        .map(
          (a) =>
            `<tr><td data-id_seguimiento="${a.id_seguimiento}">${a.apartado}</td></tr>`
        )
        .join("");
    };

    const renderActividadesConValidacion = (actividades) => {
      actividadesConAprobacionPendiente.innerHTML = actividades
        .map(
          (a) => `
      <tr>
        <td data-id_seguimiento="${a.apartado_numero}">${a.apartado_texto}</td>
        <td>${iconoVeredicto(a.veredicto_director)}</td>
        <td>${iconoVeredicto(a.veredicto_sinodal1)}</td>
        <td>${iconoVeredicto(a.veredicto_sinodal2)}</td>
      </tr>
    `
        )
        .join("");
    };

    const iconoVeredicto = (valor) => {
      switch (valor) {
        case "1":
          return `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`;
        case "2":
          return `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`;
        default:
          return `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`;
      }
    };

    const habilitarBotonesMoverEnCurso = () => {
      botonesMoverEnCurso.forEach((btn) => (btn.disabled = false));
    };

    const enviarCorreo = (datos, nombreApartado) => {
      datos.append("correo_alumno1", correoAlumno1);
      datos.append("correo_alumno2", correoAlumno2);
      datos.append("nombre_alumno1", nombreAlumno1);
      datos.append("nombre_alumno2", nombreAlumno2);
      datos.append("nombre_apartado", nombreApartado);
      datos.append("id_proyecto", idProyecto);
      datos.append("correoParaDocentes", false);

      fetch("correo/enviarCorreo", { method: "POST", body: datos });
    };

    const renderIcon = (veredicto) => {
      const icons = {
        1: `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`,
        2: `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`,
      };
      return (
        icons[veredicto] ||
        `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
      );
    };

    const renderPendientes = (lista) => {
      actividadesConAprobacionPendiente.innerHTML = lista
        .map(
          (actividad) => `
        <tr>
          <td data-id_seguimiento=${actividad.apartado_numero}>${
            actividad.apartado_texto
          }</td>
          <td>${renderIcon(actividad.veredicto_director)}</td>
          <td>${renderIcon(actividad.veredicto_sinodal1)}</td>
          <td>${renderIcon(actividad.veredicto_sinodal2)}</td>
        </tr>`
        )
        .join("");
    };

    const fetchJson = async (url, datos) => {
      const res = await fetch(url, { method: "POST", body: datos });
      return res.json();
    };

    const obtenerElementoAceptarAvance = (target) => {
      switch (target.tagName) {
        case "BUTTON":
          return target.parentElement.previousElementSibling;
        case "svg":
          return target.parentElement.parentElement.previousElementSibling;
        case "path":
          return target.parentElement.parentElement.parentElement
            .previousElementSibling;
        default:
          return null;
      }
    };

    const crearDatos = (elemento, idProyecto) => {
      const datos = new FormData();
      datos.append("id_seguimiento", elemento.dataset.id_seguimiento);
      datos.append("id_proyecto", idProyecto);
      datos.append("veredicto", "1");
      return datos;
    };

    const esAprobada = (actividad) => actividad.estado == "4";

    const renderActividadAprobada = (actividad) =>
      `<tr><td data-id_seguimiento=${actividad.id_seguimiento}>${actividad.apartado}</td></tr>`;

    const actualizarActividadesAprobadas = async (datos) => {
      const seguimiento = await fetchJson(
        "seguimiento-tesis/obtenerSeguimientoTesis",
        datos
      );
      actividadesAprobadas.innerHTML = seguimiento
        .filter(esAprobada)
        .map(renderActividadAprobada)
        .join("");
    };

    const actualizarPendientes = async (datos) => {
      const actividadesConValidacionPendiente = await fetchJson(
        "seguimiento-tesis/obtenerActividadesConValidacionPendientes",
        datos
      );
      renderPendientes(actividadesConValidacionPendiente);
    };

    const enviarCorreoNotificacion = (datos, elemento) => {
      datos.append("correo_alumno1", correoAlumno1);
      datos.append("correo_alumno2", correoAlumno2);
      datos.append("nombre_alumno1", nombreAlumno1);
      datos.append("nombre_alumno2", nombreAlumno2);
      datos.append("nombre_apartado", elemento.innerText.trim());
      datos.append("correoParaDocentes", false);

      fetch("correo/enviarCorreo", { method: "POST", body: datos });
    };

    botonesAceptarAvance.forEach((btnAceptarAvance) => {
      btnAceptarAvance.onclick = async (e) => {
        const elemento = obtenerElementoAceptarAvance(e.target);
        if (!elemento) return;

        const datos = crearDatos(elemento, idProyecto);

        const actividadMovida = await fetchJson(
          "seguimiento-tesis/aprobarRechazarAvancesTesis",
          datos
        );

        if (!actividadMovida) {
          mostrarError("Ocurrió un error. Intentelo de nuevo más tarde");
          return;
        }

        elemento.parentElement.remove();

        const saberSiElApartadoYaFueRevisado = await fetchJson(
          "proyecto/saberSiElApartadoYaFueRevisado",
          datos
        );

        if (
          saberSiElApartadoYaFueRevisado.saberSiElApartadoYaFueRevisado == "1"
        ) {
          const actividadEliminada = await fetchJson(
            "seguimiento-tesis/eliminarActividadPendiente",
            datos
          );

          if (actividadEliminada) {
            await actualizarActividadesAprobadas(datos);
            await actualizarPendientes(datos);
            enviarCorreoNotificacion(datos, elemento);
          }
        } else {
          await actualizarPendientes(datos);
        }
      };
    });

    const mostrarResultadosVotacion = document.querySelector(
      "[data-mostrarResultadosVotacion]"
    ).value;
    const codigoQR = document.querySelector("[data-qr]");
    const host = "https://coordinacionlti.serv00.net/";

    new DataTable( // NOSONAR: Este DataTable no se asigna a una variable porque no se va a manipular después de su creación
      "[data-tablaDetallesProyecto]",
      configurarDataTable("proyectos", false, false)
    ); 

    const tablaVotosAprobacion = new DataTable(
      "[data-tablaVotosAprobacion]",
      configurarDataTable("votos", true, false)
    );

    const tablaSeguimientoProyecto = new DataTable(
      "[data-tablaSeguimientoProyecto]",
      configurarDataTable("revisiones", true, true)
    );

    new DataTable( // NOSONAR: Este DataTable no se asigna a una variable porque no se va a manipular después de su creación
      "[data-tablaEvaluacionesProyecto]",
      configurarDataTable("evaluaciones", false, false)
    );

    const qr = new QRious({
      element: codigoQR,
      value: `${host}?id=${codigoQR.dataset.qr}`, // La URL o el texto
      size: 100,
      foreground: "black", // Color del QR
      level: "H", // Puede ser L,M,Q y H (L es el de menor nivel, H el mayor)
    });

    qr.set({
      backgroundAlpha: 1, // 0 para fondo transparente
    });

    if (btnNuevaValidacion !== null) {
      btnNuevaValidacion.onclick = async () => {
        const continuarInsercion = await swal({
          title: "Nueva revisión",
          content: {
            element: "textarea",
            attributes: {
              placeholder:
                "Escriba todas las observaciones y/o recomendaciones que tenga sobre el proyecto",
              id: "myTextarea",
              rows: 10,
              style: "resize: none;",
            },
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
              text: "Agregar revisión",
              value: true,
              visible: true,
              className: "btn btn-success",
              closeModal: true,
            },
          },
        });

        if (continuarInsercion) {
          const textAreaValidaciones = document.querySelector(
            ".swal-content__textarea"
          );
          let recomendaciones = await textAreaValidaciones.value.trim();

          const datosValidacion = new FormData();
          datosValidacion.append("id_profesor", inputNumeroEmpleado.value);
          datosValidacion.append("id_proyecto", idProyecto);
          datosValidacion.append("revision", recomendaciones);

          if (recomendaciones.trim() != "" && recomendaciones != null) {
            let peticion = await fetch("seguimiento-producto/agregarRevision", {
              method: "POST",
              body: datosValidacion,
            });

            let validacionInsertada = await peticion.json();

            if (validacionInsertada) {
              swal({
                title: "Éxito",
                text: "Revisión registrada correctamente",
                icon: "success",
              });
              refrescarTabla(
                datosValidacion,
                "seguimiento-producto/obtenerRevisiones",
                tablaSeguimientoProyecto
              );
            } else {
              swal({
                title: "Error",
                text: "No se ha ingresado ninguna validación",
                icon: "error",
              });
            }
          } else {
            swal({
              title: "Error",
              text: "No se puede registrar una recomendación en blanco",
              icon: "error",
            });
          }
        }
      };
    }

    // Construye el formulario dinámico de votación
    const crearFormularioVoto = (razones = "", voto = "") => ({
      title: "Voto de aprobación del proyecto",
      content: {
        element: "div",
        attributes: {
          innerHTML: `
        <div class="campo">
          <div class="contenedor-radiobuttons" style="justify-content: center; gap: 30px;">
            ${crearOpcionVoto("Aprobado", "A", voto)}
            ${crearOpcionVoto("Aprobado con observaciones", "AO", voto)}
            ${crearOpcionVoto("Rechazado", "R", voto)}
          </div>
        </div>
        <textarea class="swal-content__textarea" id="myTextarea" placeholder="Exponga los motivos de su voto" rows="10" style="resize: none;">${razones}</textarea>
      `,
        },
      },
      buttons: {
        cancel: {
          text: "Cancelar",
          className: "btn btn-danger",
          visible: true,
        },
        confirm: {
          text: "Enviar voto",
          className: "btn btn-success",
          visible: true,
        },
      },
    });

    // Crea una opción de radio
    const crearOpcionVoto = (texto, valor, voto) => `
      <div class="botonEtiqueta" style="display:flex; flex-direction: column;">
        <p style="font-size: 15px; margin: 0;" class="contenedor-radiobuttons__etiqueta-radiobutton">${texto}</p>
        <input type="radio" name="estado" value="${valor}" ${
      voto == valor ? "checked" : ""
    }>
      </div>
    `;

    // Valida que haya selección
    const validarSeleccionVoto = async () => {
      const seleccion = document.querySelector('input[name="estado"]:checked');
      if (!seleccion) {
        await swal({
          title: "Dato faltante",
          text: "Debes seleccionar una opción de voto",
          icon: "warning",
        });
        return null;
      }
      return seleccion.value;
    };

    // Valida razones según voto
    const validarRazones = async (razones, voto) => {
      if (razones === "" && voto !== "A") {
        await swal({
          title: "Dato faltante",
          text: "Por favor, indique los motivos de su voto",
          icon: "warning",
        });
        return false;
      }
      return true;
    };

    // Confirmación del voto
    const confirmarVoto = async (voto, nombreEstudiante) => {
      const mensajes = {
        A: "aprobar",
        AO: "aprobar con observaciones",
        R: "rechazar",
      };

      const mensaje = mensajes[voto] || "rechazar";

      return swal({
        title: "Confirmar voto",
        text: `¿Realmente desea ${mensaje} la propuesta de proyecto de ${nombreEstudiante}?`,
        icon: "warning",
        buttons: {
          cancel: {
            text: "Cancelar",
            className: "btn btn-danger",
            visible: true,
          },
          confirm: {
            text: "Aceptar",
            className: "btn btn-success",
            visible: true,
          },
        },
      });
    };

    // Envía el voto al backend
    const enviarVoto = async (datosVoto) => {
      const peticion = await fetch("votacion/agregarEditarVoto", {
        method: "POST",
        body: datosVoto,
      });
      return peticion.json();
    };

    // Función principal simplificada
    const mostrarVentanaVoto = async (razones = "", voto = "") => {
      const continuar = await swal(crearFormularioVoto(razones, voto));
      if (!continuar) return;

      const textAreaRazon = document.querySelector(".swal-content__textarea");
      razones = textAreaRazon.value.trim();

      voto = await validarSeleccionVoto();
      if (!voto) return mostrarVentanaVoto(razones);

      const razonesValidas = await validarRazones(razones, voto);
      if (!razonesValidas) return mostrarVentanaVoto("", voto);

      const confirmado = await confirmarVoto(voto, nombreEstudiante);
      if (!confirmado) return mostrarVentanaVoto(razones, voto);

      const datosVoto = new FormData();
      datosVoto.append("id_profesor", inputNumeroEmpleado.value);
      datosVoto.append("id_proyecto", idProyecto);
      datosVoto.append("razones", razones);
      datosVoto.append("voto", voto);

      const respuesta = await enviarVoto(datosVoto);

      const mensajes = {
        agregar: [
          "Voto registrado correctamente",
          "Ocurrió un error al registrar el voto",
        ],
        editar: [
          "Voto editado correctamente",
          "Ocurrió un error al editar el voto",
        ],
      };

      const [mensajeExito, mensajeError] = mensajes[respuesta.operacion] || [
        "Operación realizada",
        "Error en la operación",
      ];

      if (respuesta.exito) {
        swal({ title: "Éxito", text: mensajeExito, icon: "success" });
        refrescarTabla(
          datosVoto,
          "votacion/obtenerVotoDocente",
          tablaVotosAprobacion
        );
        btnNuevoVoto.style.display = "none";
        btnEditarVoto.style.display = "inline-block";

        if (mostrarResultadosVotacion == "1" && btnNuevoVoto !== null)
          graficarResultados();
      } else {
        swal({ title: "Error", text: mensajeError, icon: "error" });
      }
    };

    if (btnNuevoVoto !== null)
      btnNuevoVoto.onclick = async () => await mostrarVentanaVoto();

    if (btnEditarVoto !== null) {
      btnEditarVoto.onclick = async () => {
        const formularioIdProyecto = new FormData();
        formularioIdProyecto.append("id_proyecto", idProyecto);

        let peticion = await fetch("votacion/obtenerVotoDocente", {
          method: "POST",
          body: formularioIdProyecto,
        });
        let votoDocente = await peticion.json();

        await mostrarVentanaVoto(votoDocente[0].razones, votoDocente[0].voto);
      };
    }

    if (btnReiniciarVotacion !== null) {
      btnReiniciarVotacion.onclick = async () => {
        let confirmacionReinicioVotacion = await swal({
          title: "Reiniciar votación",
          text: "¿Está seguro de reiniciar la votación de este proyecto?",
          icon: "warning",
          buttons: {
            cancel: {
              text: "Cancelar",
              value: null,
              visible: true,
              className: "btn btn-danger",
              closeModal: true,
            },
            confirm: {
              text: "Aceptar",
              value: true,
              visible: true,
              className: "btn btn-success",
              closeModal: true,
            },
          },
        });

        if (confirmacionReinicioVotacion) {
          const formularioIdProyecto = new FormData();
          formularioIdProyecto.append("id_proyecto", idProyecto);

          let peticion = await fetch("votacion/reiniciarVotacion", {
            method: "POST",
            body: formularioIdProyecto,
          });
          let votacionReiniciada = await peticion.json();

          if (votacionReiniciada) {
            swal({
              title: "Éxito",
              text: "Votación reiniciada correctamente.",
              icon: "success",
            });

            const datosVoto = new FormData();
            datosVoto.append("id_profesor", inputNumeroEmpleado.value);
            datosVoto.append("id_proyecto", idProyecto);

            if (mostrarResultadosVotacion == "1" && btnNuevoVoto !== null)
              graficarResultados();

            tablaVotosAprobacion.clear();
            tablaVotosAprobacion.draw();
            btnReiniciarVotacion.disabled = true;
          }
        }
      };
    }

    const refrescarTabla = async (datos, url, tabla) => {
      let peticion = await fetch(url, {
        method: "POST",
        body: datos,
      });

      let registros = await peticion.json();

      tabla.clear();

      const votos = {
        0: "Rechazado",
        1: "Aprobado con observaciones",
        2: "Aprobado",
      };

      switch (url) {
        case "seguimiento-producto/obtenerRevisiones":
          registros.forEach((registro) => {
            tabla.row
              .add([
                registro["profesor"],
                registro["revision"],
                registro["fecha"],
                registro["hora"],
              ])
              .draw(false);
          });
          break;
        case "votacion/obtenerVotoDocente":
          registros.forEach((registro) => {
            tabla.row
              .add([
                votos[registro["voto"]],
                registro["razones"] == ""
                  ? "Sin observaciones"
                  : registro["razones"],
                registro["fecha"],
                registro["hora"],
              ])
              .draw(false);
          });
          break;
      }
    };

    // Función auxiliar para generar cada label del legend
    const generarLabel = (label, index, dataset) => ({
      text: label,
      fillStyle: dataset.backgroundColor[index],
      strokeStyle: dataset.borderColor[index],
      lineWidth: dataset.borderWidth,
      hidden: false,
      index,
    });

    // Función auxiliar para generar las etiquetas del legend
    const generarLabelsLegend = (chart, etiquetas) => {
      const dataset = chart.data.datasets[0];
      return etiquetas.map((label, index) =>
        generarLabel(label, index, dataset)
      );
    };

    // Función auxiliar para configurar las opciones de la gráfica
    const obtenerOpcionesGrafica = (etiquetas) => ({
      plugins: {
        legend: {
          display: true,
          labels: {
            generateLabels: (chart) => generarLabelsLegend(chart, etiquetas),
          },
        },
      },
      scales: {
        x: {
          type: "category",
          ticks: {
            maxRotation: 0,
            minRotation: 0,
            autoSkip: true,
            maxTicksLimit: 10,
          },
        },
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
          },
        },
      },
    });

    const crearGraficaBarras = (
      etiquetas,
      datos,
      coloresBordes,
      coloresFondo
    ) => {
      const config = {
        type: "bar",
        data: {
          labels: etiquetas,
          datasets: [
            {
              data: datos,
              borderColor: coloresBordes,
              backgroundColor: coloresFondo,
              borderWidth: 1,
              fill: false,
            },
          ],
        },
        options: obtenerOpcionesGrafica(etiquetas),
      };

      if (!primeraGrafica) graficoVotaciones.destroy();
      primeraGrafica = false;

      graficoVotaciones = new Chart(graficaVotos, config);
    };

    const obtenerClaseYTexto = (aprobados, noAprobados) => {
      if (aprobados > noAprobados)
        return {
          clase: "bg-green",
          texto: "Proyecto aprobado",
          disabled: true,
        };
      if (aprobados < noAprobados)
        return {
          clase: "bg-red",
          texto: "Proyecto rechazado",
          disabled: false,
        };
      return {
        clase: "bg-gray",
        texto: "Empate de votos",
        disabled: aprobados === null && noAprobados === null,
      };
    };

    const graficarResultados = async () => {
      if (mostrarResultadosVotacion !== "1") {
        crearGraficaBarras(
          ["Aprobado", "Rechazado"],
          [0, 0],
          ["rgba(44, 218, 38, 1)", "rgba(240, 47, 47, 1)"],
          ["rgba(44, 218, 38, 0.2)", "rgba(240, 47, 47, 0.2)"]
        );
        return;
      }

      const formData = new FormData();
      formData.append("id_proyecto", idProyecto);

      const peticion = await fetch("votacion/obtenerResultadosVotacion", {
        method: "POST",
        body: formData,
      });
      const resultados = await peticion.json();

      const aprobados = parseInt(resultados.cantidad_votos_aprobatorios);
      const noAprobados = parseInt(resultados.cantidad_votos_no_aprobatorios);

      const { clase, texto, disabled } = obtenerClaseYTexto(
        aprobados,
        noAprobados
      );

      etiquetaResultadoVotacion.classList.remove(
        "bg-red",
        "bg-green",
        "bg-gray"
      );
      etiquetaResultadoVotacion.classList.add(clase);
      etiquetaResultadoVotacion.innerText = texto;

      if (btnReiniciarVotacion !== null)
        btnReiniciarVotacion.disabled = disabled;

      crearGraficaBarras(
        ["Aprobado", "Rechazado"],
        [aprobados || 0, noAprobados || 0],
        ["rgba(44, 218, 38, 1)", "rgba(240, 47, 47, 1)"],
        ["rgba(44, 218, 38, 0.2)", "rgba(240, 47, 47, 0.2)"]
      );
    };

    semestre == "5" && graficarResultados();
  });
})();
