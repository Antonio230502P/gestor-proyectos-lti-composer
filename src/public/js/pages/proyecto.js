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
                btnEditarEnlaceTesis.innerText.trim() == "Agregar enlace"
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

        if (continuarInsercion) {
          const inputEnlace = document.querySelector(".swal-content__input");
          let enlaceTesisInput = await inputEnlace.value.trim();

          const datos = new FormData();
          datos.append("id_proyecto", idProyecto);
          datos.append("enlace_tesis", enlaceTesisInput);

          if (enlaceTesisInput != "" && enlaceTesisInput !== null) {
            if (
              enlaceTesisInput.includes("https://docs.google.com/document/") &&
              enlaceTesisInput.length > 33
            ) {
              let peticion = await fetch(
                "seguimiento-tesis/editarEnlaceTesis",
                {
                  method: "POST",
                  body: datos,
                }
              );

              let enlaceTesisEditado = await peticion.json();

              if (enlaceTesisEditado) {
                const ventanaExito = swal({
                  title: "Éxito",
                  text: `Enlace ${
                    btnEditarEnlaceTesis.innerText.trim() == "Agregar enlace"
                      ? "agregado"
                      : "editado"
                  } correctamente`,
                  icon: "success",
                });

                if (enlaceTesis === null) {
                  enlaceTesis = document.createElement("a");
                }

                enlaceTesis.setAttribute("href", enlaceTesisInput);
                enlaceTesis.innerHTML = `<p class="formulario-datos__etiqueta">Enlace al documento: </p>${enlaceTesisInput}`;
                enlaceTesis.setAttribute("target", "_blank");

                if (btnEditarEnlaceTesis.innerText.trim() == "Agregar enlace") {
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
              } else {
                swal({
                  title: "Error",
                  text: `Ha ocurrido un error al tratar de ${
                    btnEditarEnlaceTesis.innerText.trim() == "Agregar enlace"
                      ? "agregar"
                      : "editar"
                  } el enlace. Por favor intentelo de nuevo más tarde`,
                  icon: "error",
                });
              }
            } else {
              swal({
                title: "Error",
                text: "El enlace ingresado no corresponde al de un documento de Google Drive",
                icon: "error",
              });
            }
          } else {
            swal({
              title: "Error",
              text: "No se puede colocar un enlace en blanco",
              icon: "error",
            });
          }
        } else {
          if (continuarInsercion !== null) {
            if (continuarInsercion == "") {
              const inputEnlace = document.querySelector(
                ".swal-content__input"
              );
              let enlaceTesisInput = await inputEnlace.value.trim();
              if (enlaceTesisInput == "") {
                swal({
                  title: "Error",
                  text: "No se puede colocar un enlace en blanco",
                  icon: "error",
                });
              } else {
                swal({
                  title: "Sin modificaciones",
                  text: "No se detecto ningun cambio que guardar",
                  icon: "info",
                });
              }
            }
          }
        }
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
      let elemento;
      btnRechazarAvance.onclick = async (e) => {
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
        datos.append("id_proyecto", idProyecto);
        datos.append("veredicto", "2");

        let peticion = await fetch(
          "seguimiento-tesis/aprobarRechazarAvancesTesis",
          {
            method: "POST",
            body: datos,
          }
        );

        let actividadMovida = await peticion.json();

        if (actividadMovida) {
          elemento.parentElement.remove();
          peticion = await fetch(
            "seguimiento-tesis/saberSiElApartadoYaFueRevisado",
            {
              method: "POST",
              body: datos,
            }
          );

          let saberSiElApartadoYaFueRevisado = await peticion.json();

          //Si el apartado ya fue revisado
          if (
            saberSiElApartadoYaFueRevisado.saberSiElApartadoYaFueRevisado == "1"
          ) {
            peticion = await fetch(
              "seguimiento-tesis/eliminarActividadPendiente",
              {
                method: "POST",
                body: datos,
              }
            );

            let actividadEliminada = await peticion.json();

            if (actividadEliminada) {
              peticion = await fetch(
                "seguimiento-tesis/obtenerSeguimientoTesis",
                {
                  method: "POST",
                  body: datos,
                }
              );

              let seguimiento = await peticion.json();

              actividadesPendientes.innerHTML = "";
              seguimiento.forEach((actividad) => {
                if (actividad.estado == "1") {
                  actividadesPendientes.innerHTML += `
                                        <tr>
                                            <td data-id_seguimiento=${actividad.id_seguimiento}>${actividad.apartado}</td>
                                        </tr>
                                    `;
                }
              });

              actividadesConAprobacionPendiente.innerHTML = "";
              peticion = await fetch(
                "seguimiento-tesis/obtenerActividadesConValidacionPendientes",
                {
                  method: "POST",
                  body: datos,
                }
              );

              let actividadesConValidacionPendiente = await peticion.json();

              actividadesConValidacionPendiente.forEach((actividad) => {
                actividadesConAprobacionPendiente.innerHTML += `
                                    <tr>
                                        <td data-id_seguimiento=${
                                          actividad.apartado_numero
                                        }>${actividad.apartado_texto}</td>
                                        <td>
                                            ${
                                              actividad.veredicto_director ==
                                              "1"
                                                ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                                : actividad.veredicto_director ==
                                                  "2"
                                                ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                                : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                            }
                                        </td>
                                        <td>
                                            ${
                                              actividad.veredicto_sinodal1 ==
                                              "1"
                                                ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                                : actividad.veredicto_sinodal1 ==
                                                  "2"
                                                ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                                : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                            }
                                        </td>
                                        <td>
                                            ${
                                              actividad.veredicto_sinodal2 ==
                                              "1"
                                                ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                                : actividad.veredicto_sinodal2 ==
                                                  "2"
                                                ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                                : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                            }
                                        </td>
                                    </tr>
                                `;
              });

              actividadesEnRevision.appendChild(filaActividad);
              // elemento.parentElement.remove()
              botonesMoverEnCurso.forEach(
                (btnMoverEnCurso) => (btnMoverEnCurso.disabled = false)
              );
              // datos.append("correo_alumno1", "azr230502@gmail.com")
              // datos.append("correo_alumno2", "zra230502@gmail.com")
              datos.append("correo_alumno1", correoAlumno1);
              datos.append("correo_alumno2", correoAlumno2);
              datos.append("nombre_alumno1", nombreAlumno1);
              datos.append("nombre_alumno2", nombreAlumno2);
              datos.append("nombre_apartado", actividad.innerText.trim());
              datos.append("id_proyecto", idProyecto);
              datos.append("correoParaDocentes", false);

              fetch("correo/enviarCorreo", {
                method: "POST",
                body: datos,
              });
            }
          } else {
            actividadesConAprobacionPendiente.innerHTML = "";
            peticion = await fetch(
              "seguimiento-tesis/obtenerActividadesConValidacionPendientes",
              {
                method: "POST",
                body: datos,
              }
            );

            let actividadesConValidacionPendiente = await peticion.json();

            actividadesConValidacionPendiente.forEach((actividad) => {
              actividadesConAprobacionPendiente.innerHTML += `
                            <tr>
                                <td data-id_seguimiento=${
                                  actividad.apartado_numero
                                }>${actividad.apartado_texto}</td>
                                <td>
                                    ${
                                      actividad.veredicto_director == "1"
                                        ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                        : actividad.veredicto_director == "2"
                                        ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                        : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                    }
                                </td>
                                <td>
                                    ${
                                      actividad.veredicto_sinodal1 == "1"
                                        ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                        : actividad.veredicto_sinodal1 == "2"
                                        ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                        : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                    }
                                </td>
                                <td>
                                    ${
                                      actividad.veredicto_sinodal2 == "1"
                                        ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                        : actividad.veredicto_sinodal2 == "2"
                                        ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                        : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                    }
                                </td>
                            </tr>
                        `;
            });
          }
        } else {
          swal({
            title: "Error",
            text: "Ocurrió un error. Intentelo de nuevo más tarde",
            icon: "error",
          });
        }
      };
    });

    botonesAceptarAvance.forEach((btnAceptarAvance) => {
      let elemento;
      btnAceptarAvance.onclick = async (e) => {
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
        actividad.setAttribute(
          "data-id_seguimiento",
          elemento.dataset.id_seguimiento
        );
        actividad.innerText = elemento.innerText;
        filaActividad.appendChild(actividad);

        const datos = new FormData();
        datos.append("id_seguimiento", elemento.dataset.id_seguimiento);
        datos.append("id_proyecto", idProyecto);
        datos.append("veredicto", "1");

        let peticion = await fetch(
          "seguimiento-tesis/aprobarRechazarAvancesTesis",
          {
            method: "POST",
            body: datos,
          }
        );

        let actividadMovida = await peticion.json();

        if (actividadMovida) {
          elemento.parentElement.remove();
          peticion = await fetch("proyecto/saberSiElApartadoYaFueRevisado", {
            method: "POST",
            body: datos,
          });

          let saberSiElApartadoYaFueRevisado = await peticion.json();

          //Si el apartado ya fue revisado
          if (
            saberSiElApartadoYaFueRevisado.saberSiElApartadoYaFueRevisado == "1"
          ) {
            peticion = await fetch(
              "seguimiento-tesis/eliminarActividadPendiente",
              {
                method: "POST",
                body: datos,
              }
            );

            let actividadEliminada = await peticion.json();

            if (actividadEliminada) {
              peticion = await fetch(
                "seguimiento-tesis/obtenerSeguimientoTesis",
                {
                  method: "POST",
                  body: datos,
                }
              );

              let seguimiento = await peticion.json();

              actividadesAprobadas.innerHTML = "";
              seguimiento.forEach((actividad) => {
                if (actividad.estado == "4") {
                  actividadesAprobadas.innerHTML += `
                                <tr>
                                    <td data-id_seguimiento=${actividad.id_seguimiento}>${actividad.apartado}</td>
                                </tr>
                                `;
                }
              });

              actividadesConAprobacionPendiente.innerHTML = "";
              peticion = await fetch(
                "seguimiento-tesis/obtenerActividadesConValidacionPendientes",
                {
                  method: "POST",
                  body: datos,
                }
              );

              let actividadesConValidacionPendiente = await peticion.json();

              actividadesConValidacionPendiente.forEach((actividad) => {
                actividadesConAprobacionPendiente.innerHTML += `
                                    <tr>
                                        <td data-id_seguimiento=${
                                          actividad.apartado_numero
                                        }>${actividad.apartado_texto}</td>
                                        <td>
                                            ${
                                              actividad.veredicto_director ==
                                              "1"
                                                ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                                : actividad.veredicto_director ==
                                                  "2"
                                                ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                                : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                            }
                                        </td>
                                        <td>
                                            ${
                                              actividad.veredicto_sinodal1 ==
                                              "1"
                                                ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                                : actividad.veredicto_sinodal1 ==
                                                  "2"
                                                ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                                : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                            }
                                        </td>
                                        <td>
                                            ${
                                              actividad.veredicto_sinodal2 ==
                                              "1"
                                                ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                                : actividad.veredicto_sinodal2 ==
                                                  "2"
                                                ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                                : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                            }
                                        </td>
                                    </tr>
                                `;
              });

              // datos.append("correo_alumno1", "azr230502@gmail.com")
              // datos.append("correo_alumno2", "zra230502@gmail.com")
              datos.append("correo_alumno1", correoAlumno1);
              datos.append("correo_alumno2", correoAlumno2);
              datos.append("nombre_alumno1", nombreAlumno1);
              datos.append("nombre_alumno2", nombreAlumno2);
              datos.append("nombre_apartado", actividad.innerText.trim());
              datos.append("id_proyecto", idProyecto);
              datos.append("correoParaDocentes", false);

              fetch("correo/enviarCorreo", {
                method: "POST",
                body: datos,
              });
            }
          } else {
            actividadesConAprobacionPendiente.innerHTML = "";
            peticion = await fetch(
              "seguimiento-tesis/obtenerActividadesConValidacionPendientes",
              {
                method: "POST",
                body: datos,
              }
            );

            let actividadesConValidacionPendiente = await peticion.json();

            actividadesConValidacionPendiente.forEach((actividad) => {
              actividadesConAprobacionPendiente.innerHTML += `
                            <tr>
                                <td data-id_seguimiento=${
                                  actividad.apartado_numero
                                }>${actividad.apartado_texto}</td>
                                <td>
                                    ${
                                      actividad.veredicto_director == "1"
                                        ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                        : actividad.veredicto_director == "2"
                                        ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                        : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                    }
                                </td>
                                <td>
                                    ${
                                      actividad.veredicto_sinodal1 == "1"
                                        ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                        : actividad.veredicto_sinodal1 == "2"
                                        ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                        : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                    }
                                </td>
                                <td>
                                    ${
                                      actividad.veredicto_sinodal2 == "1"
                                        ? `<i class="fa-solid fa-circle-check" style="color: #04a702;"></i>`
                                        : actividad.veredicto_sinodal2 == "2"
                                        ? `<i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>`
                                        : `<i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>`
                                    }
                                </td>
                            </tr>
                        `;
            });
          }
        } else {
          swal({
            title: "Error",
            text: "Ocurrió un error. Intentelo de nuevo más tarde",
            icon: "error",
          });
        }
      };
    });

    const mostrarResultadosVotacion = document.querySelector(
      "[data-mostrarResultadosVotacion]"
    ).value;
    const codigoQR = document.querySelector("[data-qr]");
    const host = "https://coordinacionlti.serv00.net/";

    const configurarDataTable = (datosAlmacena, paginacion, ordenamiento) => {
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
          info: `${
            paginacion
              ? `Mostrando _START_ a _END_ de _TOTAL_ ${datosAlmacena}`
              : ""
          }`,
          infoEmpty: `Mostrando 0 a 0 de 0 ${datosAlmacena}`,
          infoFiltered: `(filtrado de _MAX_ ${datosAlmacena} totales)`,
          paginate: {
            first: `Primera`,
            last: `Última`,
            next: `Siguiente`,
            previous: `Anterior`,
          },
          zeroRecords: `No se encontraron ${datosAlmacena}`,
          emptyTable: `No se han registrado ${datosAlmacena}`,
          loadingRecords: `Cargando...`,
          processing: `Procesando...`,
        },
        searching: true, // Desactiva la barra de búsqueda
        lengthMenu: [5, 10, 15, 20], //Cantidades de registros que se mostraran
        autoWidth: false, // Asegura que DataTables no ajuste automáticamente el ancho
        fixedColumns: true, // Asegura que las columnas se mantengan fijas si es necesario,
        ordering: ordenamiento, // Desactiva el ordenamiento por columnas
        paging: paginacion, // Desactiva la paginación
      };
    };

    const tablaDetallesProyecto = new DataTable(
      "[data-tablaDetallesProyecto]",
      configurarDataTable(
        (datosAlmacena = "proyectos"),
        (paginacion = false),
        (ordenamiento = false)
      )
    );
    const tablaVotosAprobacion = new DataTable(
      "[data-tablaVotosAprobacion]",
      configurarDataTable(
        (datosAlmacena = "votos"),
        (paginacion = true),
        (ordenamiento = false)
      )
    );
    let tablaSeguimientoProyecto = new DataTable(
      "[data-tablaSeguimientoProyecto]",
      configurarDataTable(
        (datosAlmacena = "revisiones"),
        (paginacion = true),
        (ordenamiento = true)
      )
    );
    const tablaEvaluacionesProyecto = new DataTable(
      "[data-tablaEvaluacionesProyecto]",
      configurarDataTable(
        (datosAlmacena = "evaluaciones"),
        (paginacion = false),
        (ordenamiento = false)
      )
    );

    new QRious({
      element: codigoQR,
      value: `${host}?id=${codigoQR.dataset.qr}`, // La URL o el texto
      size: 100,
      backgroundAlpha: 1, // 0 para fondo transparente
      foreground: "black", // Color del QR
      level: "H", // Puede ser L,M,Q y H (L es el de menor nivel, H el mayor)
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
          const textAreaValidaciones = await document.querySelector(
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
              const ventanaExito = swal({
                title: "Éxito",
                text: "Revisión registrada correctamente",
                icon: "success",
              });
              refrescarTabla(
                (datos = datosValidacion),
                (url = "seguimiento-producto/obtenerRevisiones"),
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

    const mostrarVentanaVoto = async (razones = "", voto = "") => {
      const continuarInsercion = await swal({
        title: "Voto de aprobación del proyecto",
        content: {
          element: "div",
          attributes: {
            innerHTML: `
                            <div class="campo">
                                <div class="contenedor-radiobuttons" style="justify-content: center; gap: 30px;">
                                    <div class="botonEtiqueta" style="display:flex; flex-direction: column;">
                                        <p style="font-size: 15px; margin: 0;" class="contenedor-radiobuttons__etiqueta-radiobutton">Aprobado</p>
                                        <input type="radio" name="estado" id="aprobado" value="2" ${
                                          voto == "2" ? "checked" : ""
                                        }>
                                    </div>
                                    <div class="botonEtiqueta" style="display:flex; flex-direction: column;">
                                        <p style="font-size: 15px; margin: 0;" class="contenedor-radiobuttons__etiqueta-radiobutton">Aprobado con observaciones</p>
                                        <input type="radio" name="estado" id="aprobadoConObservaciones" value="1" ${
                                          voto == "1" ? "checked" : ""
                                        }> 
                                    </div>
                                    <div class="botonEtiqueta" style="display:flex; flex-direction: column;">
                                        <p style="font-size: 15px; margin: 0;" class="contenedor-radiobuttons__etiqueta-radiobutton">Rechazado</p>
                                        <input type="radio" name="estado" id="rechazado" value="0" ${
                                          voto == "0" ? "checked" : ""
                                        }>
                                    </div>
                                </div>
                            </div>
                            <textarea class="swal-content__textarea" id="myTextarea" placeholder="Exponga los motivos de su voto" rows="10" style="resize: none;">${razones}</textarea>
                        `,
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
            text: "Enviar voto",
            value: true,
            visible: true,
            className: "btn btn-success",
            closeModal: true,
          },
        },
      });

      if (continuarInsercion) {
        const textAreaRazon = document.querySelector(".swal-content__textarea");
        let razones = textAreaRazon.value.trim();

        let voto = document.querySelector('input[name="estado"]:checked');

        if (!voto) {
          await swal({
            title: "Dato faltante",
            text: "Debes seleccionar una opción de voto",
            icon: "warning",
          });
          // Volver a mostrar la ventana de votación
          await mostrarVentanaVoto((razones = razones), (voto = ""));
          return;
        }

        voto = voto.value; // Obtener el valor del voto seleccionado

        const datosVoto = new FormData();
        datosVoto.append("id_profesor", inputNumeroEmpleado.value);
        datosVoto.append("id_proyecto", idProyecto);
        datosVoto.append("razones", razones);
        datosVoto.append("voto", voto);

        if (razones !== "" || (razones === "" && voto === "2")) {
          let confirmacionVoto = await swal({
            title: "Confirmar voto",
            text: `¿Realmente desea ${
              voto == "2"
                ? "aprobar"
                : voto == "1"
                ? "aprobar con observaciones"
                : "rechazar"
            } la propuesta de proyecto de ${nombreEstudiante}?`,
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

          if (confirmacionVoto) {
            let peticion = await fetch("votacion/agregarEditarVoto", {
              method: "POST",
              body: datosVoto,
            });

            let respuesta = await peticion.json();

            let mensajeExito = "";
            let mensajeError = "";

            switch (respuesta.operacion) {
              case "agregar":
                mensajeExito = "Voto registrado correctamente";
                mensajeError = "Ocurrió un error al registrar el voto";
                break;
              case "editar":
                mensajeExito = "Voto editado correctamente";
                mensajeError = "Ocurrió un error al editar el voto";
                break;
            }

            if (respuesta.exito) {
              swal({
                title: "Éxito",
                text: mensajeExito,
                icon: "success",
              });
              refrescarTabla(
                (datos = datosVoto),
                (url = `${
                  mostrarResultadosVotacion == "1"
                    ? "votacion/obtenerVotos"
                    : "votacion/obtenerVotoDocente"
                }`),
                tablaVotosAprobacion
              );
              btnNuevoVoto.style.display = "none";
              btnEditarVoto.style.display = "inline-block";

              if (mostrarResultadosVotacion == "1" && btnNuevoVoto !== null)
                graficarResultados();
            } else {
              swal({
                title: "Error",
                text: mensajeError,
                icon: "error",
              });
            }
          } else {
            await mostrarVentanaVoto((razones = razones), (voto = voto));
            return;
          }
        } else {
          await swal({
            title: "Datos faltante",
            text: "Por favor, indique los motivos de su voto",
            icon: "warning",
          });

          await mostrarVentanaVoto((razones = ""), (voto = voto));
          return;
        }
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
                registro["profesor"],
                registro["voto"] == "2"
                  ? "Aprobado"
                  : registro["voto"] == "1"
                  ? "Aprobado con observaciones"
                  : "Rechazado",
                registro["razones"] == ""
                  ? "Sin observaciones"
                  : registro["razones"],
                registro["fecha"],
                registro["hora"],
              ])
              .draw(false);
          });
          break;
        case "votacion/obtenerVotos":
          registros.forEach((registro) => {
            tabla.row
              .add([
                registro["profesor"],
                registro["voto"] == "2"
                  ? "Aprobado"
                  : registro["voto"] == "1"
                  ? "Aprobado con observaciones"
                  : "Rechazado",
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

    const crearGraficaBarras = (
      etiquetas,
      datos,
      coloresBordes,
      coloresFondo
    ) => {
      let config = {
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
        options: {
          plugins: {
            legend: {
              display: true,
              labels: {
                generateLabels: (chart) => {
                  const dataset = chart.data.datasets[0];
                  const labels = etiquetas;
                  return labels.map((label, index) => ({
                    text: label,
                    fillStyle: dataset.backgroundColor[index],
                    strokeStyle: dataset.borderColor[index],
                    lineWidth: dataset.borderWidth,
                    hidden: false,
                    index: index,
                  }));
                },
              },
            },
          },
          scales: {
            x: {
              type: "category",
              ticks: {
                maxRotation: 0, // Evita la rotación de las etiquetas
                minRotation: 0, // Evita la rotación de las etiquetas
                autoSkip: true, // Ajusta las etiquetas si son demasiadas
                maxTicksLimit: 10, // Limita la cantidad de etiquetas visibles
              },
            },
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 1, // Asegura que solo se muestren cantidades enteras
              },
            },
          },
        },
      };

      if (!primeraGrafica) graficoVotaciones.destroy();
      primeraGrafica = false;

      graficoVotaciones = new Chart(graficaVotos, config);
    };

    const graficarResultados = async () => {
      if (mostrarResultadosVotacion == "1") {
        let id_proyecto = new FormData();
        id_proyecto.append("id_proyecto", idProyecto);
        let peticion = await fetch("votacion/obtenerResultadosVotacion", {
          method: "POST",
          body: id_proyecto,
        });

        let resultadosVotacion = await peticion.json();

        if (
          parseInt(resultadosVotacion.cantidad_votos_aprobatorios) >
          parseInt(resultadosVotacion.cantidad_votos_no_aprobatorios)
        ) {
          etiquetaResultadoVotacion.classList.remove("bg-red", "bg-gray");
          etiquetaResultadoVotacion.classList.add("bg-green");
          etiquetaResultadoVotacion.innerText = "Proyecto aprobado";
          if (btnReiniciarVotacion !== null)
            btnReiniciarVotacion.disabled = true;
        } else if (
          parseInt(resultadosVotacion.cantidad_votos_aprobatorios) <
          parseInt(resultadosVotacion.cantidad_votos_no_aprobatorios)
        ) {
          etiquetaResultadoVotacion.classList.remove("bg-green", "bg-gray");
          etiquetaResultadoVotacion.classList.add("bg-red");
          etiquetaResultadoVotacion.innerText = "Proyecto rechazado";
          if (btnReiniciarVotacion !== null)
            btnReiniciarVotacion.disabled = false;
        } else {
          etiquetaResultadoVotacion.classList.remove("bg-red", "bg-green");
          etiquetaResultadoVotacion.classList.add("bg-gray");
          etiquetaResultadoVotacion.innerText = "Empate de votos";

          if (btnReiniciarVotacion !== null)
            btnReiniciarVotacion.disabled =
              resultadosVotacion.cantidad_votos_aprobatorios === null &&
              resultadosVotacion.cantidad_votos_no_aprobatorios === null;
        }

        crearGraficaBarras(
          (etiquetas = ["Aprobado", "Rechazado"]),
          (datos = [
            resultadosVotacion.cantidad_votos_aprobatorios,
            resultadosVotacion.cantidad_votos_no_aprobatorios,
          ]),
          (coloresBordes = ["rgba(44, 218, 38, 1)", "rgba(240, 47, 47, 1)"]),
          (coloresFondo = ["rgba(44, 218, 38, 0.2)", "rgba(240, 47, 47, 0.2)"])
        );
      } else
        crearGraficaBarras(
          (etiquetas = ["Aprobado", "Rechazado"]),
          (datos = [0, 0]),
          (coloresBordes = ["rgba(44, 218, 38, 1)", "rgba(240, 47, 47, 1)"]),
          (coloresFondo = ["rgba(44, 218, 38, 0.2)", "rgba(240, 47, 47, 0.2)"])
        );
    };
    semestre == "5" && graficarResultados();
  });
})();
