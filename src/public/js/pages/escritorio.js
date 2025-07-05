(() => {
    document.addEventListener("DOMContentLoaded", () => {

        const btnLimpiarFiltros = document.querySelector("[data-btnLimpiarFiltros]")

        const configuracionDataTable = {
            responsive: true,
            orderCellsTop: true,
            order: [], //Evitar el ordenamiento inicial de los datos
            language: {
                lengthMenu: "Mostrar _MENU_ proyectos por página",
                info: "Mostrando _START_ a _END_ de _TOTAL_ proyectos",
                infoEmpty: "Mostrando 0 a 0 de 0 proyectos",
                infoFiltered: "(filtrado de _MAX_ proyectos totales)",
                paginate: {
                    first: "Primera",
                    last: "Última",
                    next: "Siguiente",
                    previous: "Anterior"
                },
                zeroRecords: "No se encontraron proyectos",
                emptyTable: "No hay datos disponibles en la tabla",
                loadingRecords: "Cargando...",
                processing: "Procesando..."
            },
            searching: true, // Desactiva la barra de búsqueda
            lengthMenu: [5, 10, 15, 20], //Cantidades de registros que se mostraran
            columnDefs: [
                {
                    targets: 0, // Columna 0
                    width: "auto" // Tomará el espacio restante
                },
                {
                    targets: [1, 2, 3, 4, 5, 6, 7], // Columnas 1 a 6
                    width: null // Ajusta el ancho según el contenido del encabezado
                }
            ],
            autoWidth: false, // Asegura que DataTables no ajuste automáticamente el ancho
            fixedColumns: true // Asegura que las columnas se mantengan fijas si es necesario
        }

        const tablaProyectos1 = new DataTable("[data-tablaProyectos='1']", configuracionDataTable)
        // const tablaProyectos2 = new DataTable("[data-tablaProyectos='2']", configuracionDataTable)

        const normalizarTexto = texto => {
            return texto
                .normalize("NFD") // Normaliza el texto a su forma de descomposición (NFD: Normalization Form Canonical Decomposition)
                .replace(/[\u0300-\u036f]/g, "") // Elimina los acentos
                .toLowerCase() // Convierte todo a minúsculas
                .trim(); // Elimina espacios al principio y al final
        }

        $.fn.dataTable.ext.search.push(
            (settings, data, dataIndex) => {
                // Obtener los valores de los filtros y normalizarlos
                let valorFiltroRegularIrregular = normalizarTexto(filtrosTabla1[3].val())
                let valorFiltroProfesor = normalizarTexto(filtrosTabla1[4].val())
                let valorFiltroProyectos = normalizarTexto(document.querySelector("input[name='proyectos']:checked").value)

                // Obtener los valores de las columnas y normalizarlos
                let columna1 = normalizarTexto(data[1] || '')
                let columna3 = normalizarTexto(data[3] || '')
                let columna4 = normalizarTexto(data[4] || '')
                let columna5 = normalizarTexto(data[5] || '')
                let columna6 = normalizarTexto(data[6] || '')
                let columna7 = normalizarTexto(data[7] || '')

                return filtroProyectos(columna1, columna4, columna5, columna6, columna7, valorFiltroProyectos) &&
                filtroProfesor(columna4, columna5, columna6, columna7, valorFiltroProfesor) &&
                filtroRegularIrregular(columna3, valorFiltroRegularIrregular)
            }
        )

        const filtroProyectos = (col1, col4, col5, col6, col7, filtro) => {
            if (!filtro) {
                return true
            }
            return col1.includes(filtro) || col4.includes(filtro) || col5.includes(filtro) || col6.includes(filtro) || col7.includes(filtro)
        }
        
        const filtroProfesor = (col4, col5, col6, col7, filtro) => {
            if (!filtro) {
                return true
            }
            return col4.includes(filtro) || col5.includes(filtro) || col6.includes(filtro) || col7.includes(filtro)
        }
        
        const filtroRegularIrregular = (col3, filtro) => {
            if (!filtro) {
                return true
            }
            return col3 === filtro
        }

        const filtrosTabla1 = [
            $("[data-filtro='proyecto1']"),
            $("[data-filtro='alumno_1']"),
            $("[data-filtro='semestre1']"),
            $("[data-filtro='condicion1']"),
            $("[data-filtro='profesor1']")
        ]

        // Luego puedes agregar los listeners de tus filtrosTabla1
        filtrosTabla1.forEach((filtro, posicion) => {
            filtro.select2({
                width: '100%'
            });
            filtro.on('select2:select', () => {
                if (posicion <= 3) {
                    // Filtro individual por columna
                    tablaProyectos1.column(posicion).search(filtro.val(), false).draw();
                } else if (posicion == 4) {
                    // Redibujar la tabla cuando cambies el filtro en las columnas 4, 5, 6
                    tablaProyectos1.draw();
                }
            });
        });

        btnLimpiarFiltros.onclick = () => {
            filtrosTabla1.forEach((filtro, posicion) => {
                filtro.val("").trigger("change")
                // Eliminar los filtros de las columnas
                tablaProyectos1.column(posicion).search("").draw()
            });

            // Redibujar la tabla para que se actualice sin filtros
            tablaProyectos1.draw()
        }

        const radiobuttonsProyectos = document.querySelectorAll("input[name='proyectos']")

        radiobuttonsProyectos.forEach(radiobutton => radiobutton.onchange = async () => {
            tablaProyectos1.draw()
        })
    })
})()
