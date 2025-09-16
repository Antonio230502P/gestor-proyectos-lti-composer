(() => {
  document.addEventListener("DOMContentLoaded", () => {
    const formularioRubrica = document.querySelector("[data-formulario]");
    let calificacion = 0;
    const urlActual = new URL(window.location);
    const idProyecto = urlActual.searchParams.get("id");
    const criterios = document.querySelectorAll("[data-criterio]");
    const radioButtons = document.querySelectorAll("input[type='radio']");
    const inputCalificacion = document.querySelector(
      "[data-inputCalificacion]"
    );
    const semestre = document.querySelector("[data-semestre]").value;
    const profesor = document.querySelector("[data-profesor]").value;
    const multiplicacionPonderaciones = document.querySelector(
      "[data-multiplicacionPonderaciones]"
    ).value;

    formularioRubrica.onsubmit = async (e) => {
      e.preventDefault();
      calificacion = calcularCalificacion();

      let confirmarRegistroCalificacion = await swal({
        title: "Confirmar",
        text: `¿Está seguro de subir la calificación de ${calificacion} al proyecto? Una vez confirmada la calificación, ya no habrá futuras modificaciones.`,
        icon: `warning`,
      });

      if (confirmarRegistroCalificacion) {
        const datos = new FormData();
        datos.append("proyecto", idProyecto);
        datos.append("semestre", semestre);
        datos.append("profesor", profesor);
        datos.append("calificacion", calificacion);
        let peticion = await fetch("evaluacion/registrarCalificacion", {
          method: "POST",
          body: datos,
        });

        let calificacionRegistradaCorrectamente = await peticion.json();
        if (calificacionRegistradaCorrectamente) {
          await swal({
            title: "Éxito",
            text: "Calificación registrada correctamente.",
            icon: "success",
          });
          window.location.href = `proyecto?id=${idProyecto}`;
        } else {
          swal({
            title: "Error",
            text: "Ocurrió un error al tratar de registrar la calificación. Por favor intentelo de nuevo más tarde.",
            icon: "error",
          });
        }
      }
    };

    const obtenerMayorPuntaje = (opciones) => {
      let mayor = 0;
      for (let opcion of opciones) {
        const valor = parseFloat(opcion.value);
        if (valor > mayor) mayor = valor;
      }
      return mayor;
    };

    const obtenerValorFormulario = (campo, defecto = "0") => {
      const valor = formularioRubrica[campo].value;
      return valor === "" ? defecto : valor;
    };

    const calcularPorCriteriosSimples = () => {
      let sumaMayor = 0,
        sumaObtenida = 0;
      criterios.forEach((criterio) => {
        const opciones = criterio.querySelectorAll("input[type='radio']");
        const ponderacion = parseFloat(
          criterio.querySelector("input[type='hidden']").value
        );
        sumaMayor += obtenerMayorPuntaje(opciones) * ponderacion;
      });

      const cantidadCriterios = parseInt(
        document.querySelector("[data-cantidadCriterios]").value
      );
      for (let i = 1; i <= cantidadCriterios; i++) {
        const criterio = parseFloat(obtenerValorFormulario(`criterio${i}`));
        const ponderacion = parseFloat(
          obtenerValorFormulario(`ponderacion${i}`)
        );
        sumaObtenida += criterio * ponderacion;
      }

      return (sumaObtenida * 10) / sumaMayor || 0;
    };

    const calcularPorApartados = () => {
      let calificacionTotal = 0;
      const apartados = new Set();
      criterios.forEach((criterio) => apartados.add(criterio.dataset.apartado));

      apartados.forEach((apartado) => {
        calificacionTotal += calcularPorApartado(apartado);
      });

      return calificacionTotal;
    };

    const calcularPorApartado = (apartado) => {
      const criteriosPorApartado = document.querySelectorAll(
        `[data-apartado="${apartado}"]`
      );
      let sumaMayor = 0,
        sumaObtenida = 0,
        primerNumero = 999;
      const ponderacionApartado = parseFloat(
        criteriosPorApartado[0].dataset.ponderacionapartado
      );

      criteriosPorApartado.forEach((criterio) => {
        const opciones = criterio.querySelectorAll("input[type='radio']");
        const ponderacion = parseFloat(
          criterio.querySelector("input[type='hidden']").value
        );
        const numero = parseInt(criterio.dataset.numerocriterio);
        if (numero < primerNumero) primerNumero = numero;
        sumaMayor += obtenerMayorPuntaje(opciones) * ponderacion;
      });

      const cantidad = criteriosPorApartado.length;
      for (let i = primerNumero; i < primerNumero + cantidad; i++) {
        const criterio = parseFloat(obtenerValorFormulario(`criterio${i}`));
        const ponderacion = parseFloat(
          obtenerValorFormulario(`ponderacion${i}`)
        );
        sumaObtenida += criterio * ponderacion;
      }

      const calificacionApartado = (sumaObtenida * 10) / sumaMayor || 0;
      return calificacionApartado * ponderacionApartado;
    };

    const calcularCalificacion = () => {
      let resultado =
        multiplicacionPonderaciones == "1"
          ? calcularPorCriteriosSimples()
          : calcularPorApartados();

      resultado = Math.round((resultado + Number.EPSILON) * 100) / 100;
      inputCalificacion.value = resultado;
      return resultado;
    };

    radioButtons.forEach(
      (radioButton) => (radioButton.onchange = calcularCalificacion)
    );
  });
})();
