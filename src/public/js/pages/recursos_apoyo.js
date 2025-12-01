(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const ICONOS = Object.freeze({
      pdf: "pdf-icon.png",
      docx: "word-icon.png",
      doc: "word-icon.png",
      pptx: "powerpoint-icon.png",
      ppt: "powerpoint-icon.png",
    });

    const NOMBRE_PAGINA = "gestor-proyectos-lti-composer/";

    let botonesEliminarArchivo = document.querySelectorAll(
      "[data-borrar-archivo]"
    );

    let botonesEditarArchivo = document.querySelectorAll(
      "[data-editar-archivo]"
    );

    const btnAgregarArchivo = document.querySelector("[data-agregar-recurso]");

    const contenedorRecursos = document.querySelector(".recursos");

    // --- Elementos existentes ---
    const checkboxesSemestres = document.querySelectorAll(
      'input[name="semestres"]'
    );
    const todasLasTarjetas = document.querySelectorAll(".recursos__recurso");
    const checkboxTodos = document.querySelector(
      'input[value=""][name="semestres"]'
    );

    // --- Nuevo Elemento de Filtro de Texto ---
    const inputFiltroTexto = document.querySelector("[data-filtroTextoRecursos]");

    // 1. FUNCIÓN PRINCIPAL DE FILTRADO (Ahora unificada)
    const aplicarFiltroRecursos = () => {
      // --- Lógica del Filtro de Semestres ---
      const semestresSeleccionados = Array.from(checkboxesSemestres)
        .filter((checkbox) => checkbox.checked && checkbox.value !== "")
        .map((checkbox) => checkbox.value);
      const mostrarTodosSemestres =
        checkboxTodos.checked || semestresSeleccionados.length === 0;

      // --- Lógica del Filtro de Texto ---
      // Se normaliza y se convierte a minúsculas el texto del input para una búsqueda insensible a mayúsculas/minúsculas.
      const textoFiltro = inputFiltroTexto
        ? inputFiltroTexto.value.toLowerCase().trim()
        : "";
      const mostrarTodosNombres = textoFiltro.length === 0; // Si no hay texto, se considera que pasa el filtro.

      todasLasTarjetas.forEach((tarjeta) => {
        let cumpleFiltroSemestre = false;
        let cumpleFiltroTexto = false;

        // PARTE A: FILTRO POR SEMESTRE (Lógica existente)
        const smallElement = tarjeta.querySelector("small");
        const semestresTarjeta = smallElement
          ? smallElement.textContent.replace("Semestres:", "").trim()
          : "";

        if (mostrarTodosSemestres) {
          cumpleFiltroSemestre = true;
        } else {
          cumpleFiltroSemestre = semestresSeleccionados.some(
            (semestreFiltro) => {
              const regex = new RegExp(`\\b${semestreFiltro}\\b`, "i");
              return regex.test(semestresTarjeta);
            }
          );
        }

        // PARTE B: FILTRO POR NOMBRE DE ARCHIVO (Lógica nueva)
        if (mostrarTodosNombres) {
          cumpleFiltroTexto = true;
        } else {
          const nombreRecursoElement = tarjeta.querySelector(
            ".recursos__nombre-recurso"
          );
          if (nombreRecursoElement) {
            const nombreRecurso =
              nombreRecursoElement.textContent.toLowerCase();
            // Comprobar si el nombre del recurso incluye el texto de filtro.
            cumpleFiltroTexto = nombreRecurso.includes(textoFiltro);
          }
        }

        // La tarjeta solo debe mostrarse si CUMPLE AMBOS FILTROS.
        const debeMostrar = cumpleFiltroSemestre && cumpleFiltroTexto;

        // Mostrar u ocultar la tarjeta
        tarjeta.style.display = debeMostrar ? "block" : "none";
      });
    };

    // 2. FUNCIÓN PARA MANEJAR LA LÓGICA DE 'TODOS' (sin cambios, solo llama a la nueva función principal)
    const manejarCheckboxTodos = (checkboxCambiado) => {
      if (checkboxCambiado === checkboxTodos) {
        if (checkboxTodos.checked) {
          checkboxesSemestres.forEach((cb) => {
            if (cb !== checkboxTodos) {
              cb.checked = false;
            }
          });
        }
      } else {
        if (checkboxCambiado.checked) {
          checkboxTodos.checked = false;
        }
        const especificosMarcados = Array.from(checkboxesSemestres).some(
          (cb) => cb.checked && cb !== checkboxTodos
        );
        if (!especificosMarcados) {
          checkboxTodos.checked = true;
        }
      }
      aplicarFiltroRecursos(); // Llama a la función unificada
    };

    // 3. ASIGNACIÓN DE EVENT LISTENERS
    // Event listeners existentes para los checkboxes:
    checkboxesSemestres.forEach((checkbox) => {
      checkbox.addEventListener("change", (event) => {
        manejarCheckboxTodos(event.target);
      });
    });

    // ¡NUEVO! Event listener para el input de texto:
    if (inputFiltroTexto) {
      inputFiltroTexto.addEventListener("input", () => {
        aplicarFiltroRecursos(); // Ejecuta el filtro con cada pulsación de tecla
      });
    }

    // Aplicar el filtro al cargar la página
    aplicarFiltroRecursos();

    const validarSemestresSeleccionados = async (semestres) => {
      if (semestres.length === 0) {
        await swal({
          title: "Error",
          text: "Debes seleccionar al menos un semestre.",
          icon: "error",
        });
        return false;
      }
      return true;
    };

    const validarNombreRecurso = async (nombre) => {
      if (nombre === "") {
        await swal({
          title: "Error",
          text: "El nombre del recurso no puede ir en blanco.",
          icon: "error",
        });
        return false;
      }
      return true;
    };

    const validarArchivoSubido = async (inputArchivo) => {
      if (inputArchivo.files.length === 0) {
        await swal({
          title: "Error",
          text: "Debes seleccionar un archivo.",
          icon: "error",
        });
        return false;
      }

      return true;
    };

    const validarFormatoArchivo = async (inputArchivo) => {
      const archivo = inputArchivo.files[0];
      const extensionesValidas = [".doc", ".docx", ".ppt", ".pptx", ".pdf"];
      const nombreArchivo = archivo.name.toLowerCase();
      const esValido = extensionesValidas.some((ext) =>
        nombreArchivo.endsWith(ext)
      );

      if (!esValido) {
        await swal({
          title: "Error",
          text: "Formato de archivo no válido. Solo se permiten: .doc, .docx, .ppt, .pptx, .pdf",
          icon: "error",
        });
        return false;
      }
      return true;
    };

    const mostrarVentanaSubirArchivo = async (
      checkboxesSeleccionadosOriginalmente = []
    ) => {
      const subirArchivo = await swal({
        title: "Subir nuevo recurso de apoyo",
        content: {
          element: "div",
          attributes: {
            innerHTML: `
              <p>Selecciona los semestres a los que estará disponible el recurso:</p>
              <form>
                <div class="recursos__contenedor-checkboxes">
                  <label><input type="checkbox" name="5to" value="5to" ${
                    checkboxesSeleccionadosOriginalmente.includes("5to")
                      ? "checked"
                      : ""
                  }> 5to</label>
                  <label><input type="checkbox" name="6to" value="6to" ${
                    checkboxesSeleccionadosOriginalmente.includes("6to")
                      ? "checked"
                      : ""
                  }> 6to</label>
                  <label><input type="checkbox" name="7mo" value="7mo" ${
                    checkboxesSeleccionadosOriginalmente.includes("7mo")
                      ? "checked"
                      : ""
                  }> 7mo</label>
                  <label><input type="checkbox" name="8vo" value="8vo" ${
                    checkboxesSeleccionadosOriginalmente.includes("8vo")
                      ? "checked"
                      : ""
                  }> 8vo</label>
                  <label><input type="checkbox" name="9no" value="9no" ${
                    checkboxesSeleccionadosOriginalmente.includes("9no")
                      ? "checked"
                      : ""
                  }> 9no</label>
                </div>
                <br>
                <input type="file" name="archivo" accept=".doc, .docx, .ppt, .pptx, .pdf" required>
              </form>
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
            text: "Subir archivo",
            className: "btn btn-success",
            visible: true,
          },
        },
      });

      if (subirArchivo) {
        const formulario = document.querySelector("form");
        const checkboxes = formulario.querySelectorAll(
          'input[type="checkbox"]'
        );
        const inputArchivo = formulario.querySelector('input[type="file"]');

        const checkboxesSeleccionados = Array.from(checkboxes)
          .filter((checkbox) => checkbox.checked)
          .map((checkbox) => checkbox.value);

        if (!(await validarSemestresSeleccionados(checkboxesSeleccionados))) {
          return mostrarVentanaSubirArchivo();
        }

        if (!(await validarArchivoSubido(inputArchivo))) {
          return mostrarVentanaSubirArchivo(checkboxesSeleccionados);
        }

        if (!(await validarFormatoArchivo(inputArchivo))) {
          return mostrarVentanaSubirArchivo(checkboxesSeleccionados);
        }
        const archivo = inputArchivo.files[0];

        const formData = new FormData();
        formData.append("archivo", archivo);
        formData.append("semestres", JSON.stringify(checkboxesSeleccionados));

        const resultadoSubirRecurso = await fetch(
          `recursos-apoyo/agregarRecurso`,
          {
            method: "POST",
            body: formData,
          }
        );

        const respuesta = await resultadoSubirRecurso.json();

        switch (respuesta.estatus) {
          case -1:
            swal({
              title: "Error",
              text: respuesta.mensaje,
              icon: "error",
            });
            break;
          case 1:
            swal({
              title: "Éxito",
              text: respuesta.mensaje,
              icon: "success",
            });

            const consultaObtenerArchivos = await fetch(
              `recursos-apoyo/obtenerArchivos`
            );
            const listaArchivos = await consultaObtenerArchivos.json();

            while (contenedorRecursos.firstChild) {
              contenedorRecursos.removeChild(contenedorRecursos.firstChild);
            }

            console.log(listaArchivos);
            const nombresArchivos = Object.keys(listaArchivos);

            nombresArchivos.forEach((archivo) => {
              const nombreConExtension = `${archivo}.${listaArchivos[archivo].extension}`;

              const elementoArchivo = document.createElement("div");
              elementoArchivo.classList.add("recursos__recurso");

              const nombreArchivo = document.createElement("p");
              const nombreArchivoNegritas = document.createElement("strong");
              nombreArchivoNegritas.classList.add("recursos__nombre-recurso");
              nombreArchivoNegritas.textContent = archivo;
              nombreArchivo.appendChild(nombreArchivoNegritas);
              const saltoLinea = document.createElement("br");
              nombreArchivo.appendChild(saltoLinea);
              const semestresArchivo = document.createElement("small");
              const semestresTexto =
                listaArchivos[archivo].semestres.join(", ");
              semestresArchivo.textContent = `Semestres: ${semestresTexto}`;
              nombreArchivo.appendChild(semestresArchivo);

              const imagenExtension = document.createElement("img");
              imagenExtension.classList.add("recursos__imagen");
              imagenExtension.setAttribute("width", "100px");
              imagenExtension.setAttribute("height", "100px");

              const icono =
                ICONOS[listaArchivos[archivo].extension] || "file-icon.png";
              imagenExtension.setAttribute(
                "src",
                `${window.location.origin}/${NOMBRE_PAGINA}/src/public/images/${icono}`
              );

              const contenedorBotones = document.createElement("div");
              contenedorBotones.classList.add("recursos__contenedor-botones");

              const botonDescargarArchivo = document.createElement("a");
              botonDescargarArchivo.classList.add("btn", "btn-info");
              botonDescargarArchivo.setAttribute(
                "href",
                `${window.location.origin}/${NOMBRE_PAGINA}/src/public/documents/${listaArchivos[archivo].semestres[0]}/${nombreConExtension}`
              );
              const iconoDescargarArchivo = document.createElement("i");
              iconoDescargarArchivo.classList.add("fa-solid", "fa-download");
              botonDescargarArchivo.appendChild(iconoDescargarArchivo);

              const botonEditarArchivo = document.createElement("button");
              botonEditarArchivo.classList.add("btn", "btn-warning");
              botonEditarArchivo.setAttribute(
                "data-editar-archivo",
                nombreConExtension
              );
              botonEditarArchivo.setAttribute("data-semestres", semestresTexto);
              const iconoEditarArchivo = document.createElement("i");
              iconoEditarArchivo.classList.add("fa", "fa-pencil");
              botonEditarArchivo.appendChild(iconoEditarArchivo);

              const botonEliminarArchivo = document.createElement("button");
              botonEliminarArchivo.classList.add("btn", "btn-danger");
              botonEliminarArchivo.setAttribute(
                "data-borrar-archivo",
                nombreConExtension
              );
              const iconoEliminarArchivo = document.createElement("i");
              iconoEliminarArchivo.classList.add("fa", "fa-close");
              botonEliminarArchivo.appendChild(iconoEliminarArchivo);
              botonEliminarArchivo.addEventListener("click", () =>
                eliminarArchivo(botonEliminarArchivo)
              );

              contenedorBotones.appendChild(botonDescargarArchivo);
              contenedorBotones.appendChild(botonEditarArchivo);
              contenedorBotones.appendChild(botonEliminarArchivo);

              elementoArchivo.appendChild(nombreArchivo);
              elementoArchivo.appendChild(imagenExtension);
              elementoArchivo.appendChild(contenedorBotones);

              contenedorRecursos.appendChild(elementoArchivo);
            });

            break;
          default:
            swal({
              title: "Error",
              text: "Ocurrió un error inesperado. Por favor, intententelo de nuevo más tarde.",
              icon: "error",
            });
        }
      }
    };

    const mostrarVentanaModificarArchivo = async (
      nombreOriginal,
      nombreNuevo,
      extension,
      semestresActuales,
      semestresNuevos,
      primerVentana,
      tarjetaRecurso
    ) => {
      const nombreSinExtension = nombreNuevo || nombreOriginal;

      const semestres = primerVentana ? semestresActuales : semestresNuevos;

      const modificarArchivo = await swal({
        title: "Modificar recurso de apoyo",
        content: {
          element: "div",
          attributes: {
            innerHTML: `
              <label>Nombre del recurso: </label> <br>
              <textarea name="archivo-nombre-original" style="width: 100%; box-sizing: border-box; resize: none; text-align: center">${nombreSinExtension}</textarea>
              <p>Modifiqué los semestres en los que estará disponible el recurso:</p>
              <form>
                <div class="recursos__contenedor-checkboxes">
                  <label><input type="checkbox" name="5to" value="5to" ${
                    semestres.includes("5to") ? "checked" : ""
                  }> 5to</label>
                  <label><input type="checkbox" name="6to" value="6to" ${
                    semestres.includes("6to") ? "checked" : ""
                  }> 6to</label>
                  <label><input type="checkbox" name="7mo" value="7mo" ${
                    semestres.includes("7mo") ? "checked" : ""
                  }> 7mo</label>
                  <label><input type="checkbox" name="8vo" value="8vo" ${
                    semestres.includes("8vo") ? "checked" : ""
                  }> 8vo</label>
                  <label><input type="checkbox" name="9no" value="9no" ${
                    semestres.includes("9no") ? "checked" : ""
                  }> 9no</label>
                </div>
              </form>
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
            text: "Modificar recurso",
            className: "btn btn-success",
            visible: true,
          },
        },
      });

      if (modificarArchivo) {
        const formulario = document.querySelector("form");
        const checkboxes = formulario.querySelectorAll(
          'input[type="checkbox"]'
        );
        const inputNombreRecurso = document.querySelector("textarea");
        const nuevoNombreRecurso = inputNombreRecurso.value.trim();

        const nuevosSemestres = Array.from(checkboxes)
          .filter((checkbox) => checkbox.checked)
          .map((checkbox) => checkbox.value);

        if (!(await validarSemestresSeleccionados(nuevosSemestres))) {
          return mostrarVentanaModificarArchivo(
            nombreOriginal,
            nuevoNombreRecurso,
            extension,
            semestresActuales,
            nuevosSemestres,
            false,
            tarjetaRecurso
          );
        }

        if (!(await validarNombreRecurso(nuevoNombreRecurso))) {
          return mostrarVentanaModificarArchivo(
            nombreOriginal,
            nuevoNombreRecurso,
            extension,
            semestresActuales,
            nuevosSemestres,
            false,
            tarjetaRecurso
          );
        }

        const formData = new FormData();
        formData.append("nombre_original", `${nombreOriginal}.${extension}`);
        formData.append("nuevo_nombre", `${nuevoNombreRecurso}.${extension}`);
        formData.append(
          "semestres_actuales",
          JSON.stringify(semestresActuales)
        );
        formData.append("semestres_nuevos", JSON.stringify(nuevosSemestres));

        const resultadoModificarRecurso = await fetch(
          `recursos-apoyo/modificarRecurso`,
          {
            method: "POST",
            body: formData,
          }
        );

        const respuesta = await resultadoModificarRecurso.json();

        switch (respuesta.estatus) {
          case -1:
            swal({
              title: "Error",
              text: respuesta.mensaje,
              icon: "error",
            });
            break;
          case 1:
            swal({
              title: "Éxito",
              text: respuesta.mensaje,
              icon: "success",
            });

            console.log(tarjetaRecurso);

            const nombreArchivoElemento = tarjetaRecurso.querySelector(
              ".recursos__nombre-recurso"
            );
            nombreArchivoElemento.textContent = nuevoNombreRecurso;
            const semestresElemento = tarjetaRecurso.querySelector("small");
            semestresElemento.textContent = `Semestres: ${nuevosSemestres.join(
              ", "
            )}`;

            break;
          default:
            swal({
              title: "Error",
              text: "Ocurrió un error inesperado. Por favor, intententelo de nuevo más tarde.",
              icon: "error",
            });
        }
      }
    };

    if (btnAgregarArchivo) {
      btnAgregarArchivo.addEventListener("click", async () =>
        mostrarVentanaSubirArchivo()
      );
    }

    const eliminarArchivo = async (boton) => {
      const rutaArchivo = boton.getAttribute("data-borrar-archivo");
      const datos = new FormData();
      datos.append("archivo", rutaArchivo);

      const confirmacionEliminacion = await swal({
        title: "¿Estás seguro de eliminar el archivo?",
        text: "Una vez eliminado, no podrás recuperarlo.",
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

      if (confirmacionEliminacion) {
        const resultadoEliminacion = await fetch(
          `recursos-apoyo/eliminarRecurso`,
          {
            method: "POST",
            body: datos,
          }
        );

        const respuesta = await resultadoEliminacion.json();

        if (respuesta === "Archivo eliminado") {
          swal({
            title: "Archivo eliminado",
            text: "El archivo se ha sido eliminado correctamente.",
            icon: "success",
          });

          boton.parentElement.parentElement.remove();
        }
      }
    };

    botonesEliminarArchivo.forEach((boton) => {
      boton.addEventListener("click", () => eliminarArchivo(boton));
    });

    botonesEditarArchivo.forEach((boton) => {
      const nombreArchivoConExtension = boton.dataset.editarArchivo;
      const nombreEnPartes = nombreArchivoConExtension.split(".");
      const extension = nombreEnPartes.pop();
      const nombreArchivoSinExtension = nombreEnPartes.join(".");
      const semestresTexto = boton.dataset.semestres;
      const arregloSemestres = semestresTexto.split(", ");
      const tarjetaRecurso = boton.parentElement.parentElement;

      boton.addEventListener("click", () =>
        mostrarVentanaModificarArchivo(
          nombreArchivoSinExtension,
          "",
          extension,
          arregloSemestres,
          "",
          true,
          tarjetaRecurso
        )
      );
    });
  });
})();
