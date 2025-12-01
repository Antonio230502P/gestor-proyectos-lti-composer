(() => {
    document.addEventListener("DOMContentLoaded", () => {

        const btnLimpiarFiltros = document.querySelector("[data-btnLimpiarFiltros]")

        const botonesLimpiarFiltrosIndividuales = document.querySelectorAll("[data-btnLimpiarFiltro]")

        botonesLimpiarFiltrosIndividuales.forEach(boton => {
            boton.onclick = () => {
                const indiceFiltro = parseInt(boton.getAttribute("data-btnLimpiarFiltro")) - 1 // Restar 1 para obtener el índice correcto en el array
                filtrosTabla1[indiceFiltro].val("").trigger("change")
                
                // Solo limpia el filtro por columna si es uno de ellos (posicion 0 a 3)
                if (indiceFiltro <= 3) {
                    tablaProyectos1.column(indiceFiltro).search("").draw()
                }
                // Si el filtro es de búsqueda personalizada (4 o 5), se necesita un draw final
                if (indiceFiltro >= 4) {
                    tablaProyectos1.draw()
                }
            }
        })

        const configuracionDataTable = {
            responsive: true,
            orderCellsTop: true,
            order: [], 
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
            searching: true, // Desactiva la barra de búsqueda (asumiendo que es un error y debería ser false si se usa filtros manuales)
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

        const normalizarTexto = texto => {
            return texto
                .normalize("NFD") // Normaliza el texto a su forma de descomposición (NFD: Normalization Form Canonical Decomposition)
                .replace(/[\u0300-\u036f]/g, "") // Elimina los acentos
                .toLowerCase() // Convierte el texto a minúsculas
                .trim(); // Elimina espacios al principio y al final
        }

        // 1. RE-DEFINICIÓN DE LA LISTA DE FILTROS Y SUS CORRESPONDIENTES ÍNDICES EN LA TABLA
        // He añadido el filtro de 'generacion' y he actualizado las posiciones en los comentarios
        const filtrosTabla1 = [
            $("[data-filtro='proyecto1']"),    // Columna 0 (si es filtro por columna)
            $("[data-filtro='alumno_1']"),     // Columna 1 (si es filtro por columna)
            $("[data-filtro='generacion']"),   // Columna 2 (si es filtro por columna)
            $("[data-filtro='semestre1']"),    // Columna 3 (si es filtro por columna)
            $("[data-filtro='condicion1']"),   // Columna 4 (si es filtro por columna)
            $("[data-filtro='profesor1']")     // Filtro de búsqueda personalizada (posicion 5)
        ]

        // 2. USO DE LOS FILTROS EN LA FUNCIÓN DE BÚSQUEDA PERSONALIZADA
        $.fn.dataTable.ext.search.push(
            (settings, data, dataIndex) => {
                // Obtener los valores de los filtros y normalizarlos
                // ¡IMPORTANTE! Las posiciones deben coincidir con la nueva lista de filtros.
                // Posición 4: condicion1
                // Posición 5: profesor1
                let valorFiltroCondicion = normalizarTexto(filtrosTabla1[4].val())
                let valorFiltroProfesor = normalizarTexto(filtrosTabla1[5].val())
                let valorFiltroProyectos = normalizarTexto(document.querySelector("input[name='proyectos']:checked").value)
                
                // Posición 2: generacion
                let valorFiltroGeneracion = normalizarTexto(filtrosTabla1[2].val())

                // Obtener los valores de las columnas y normalizarlos
                // Debes verificar la correspondencia entre el índice del array data[] y el índice de la columna en tu tabla.
                // Si la columna de Generacion es la columna 2, debes usar data[2].
                let columna1 = normalizarTexto(data[1] || '')
                let columna2 = normalizarTexto(data[2] || '') // Columna de Generacion
                let columna3 = normalizarTexto(data[3] || '')
                let columna4 = normalizarTexto(data[4] || '')
                let columna5 = normalizarTexto(data[5] || '')
                let columna6 = normalizarTexto(data[6] || '')
                let columna7 = normalizarTexto(data[7] || '')
                
                // Aplicar filtro de Generacion (asumiendo que es filtro por columna exacta)
                const cumpleGeneracion = filtroPorColumna(columna2, valorFiltroGeneracion)
                
                // Aplicar filtros personalizados
                const cumpleProyectos = filtroProyectos(columna1, columna4, columna5, columna6, columna7, valorFiltroProyectos)
                const cumpleProfesor = filtroProfesor(columna4, columna5, columna6, columna7, valorFiltroProfesor)
                const cumpleCondicion = filtroRegularIrregular(columna4, valorFiltroCondicion)
                
                // Combinar todos los filtros
                return cumpleGeneracion && cumpleProyectos && cumpleProfesor && cumpleCondicion
            }
        )
        
        // Función auxiliar para los filtros por columna (como Generacion)
        const filtroPorColumna = (columna, filtro) => {
            if (!filtro) {
                return true
            }
            return columna === filtro // Asumo que quieres coincidencia exacta, si es búsqueda parcial usa .includes(filtro)
        }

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

        // 3. ACTUALIZACIÓN DE LOS LISTENERS
        // Ahora hay 6 filtros en total (índices 0 a 5).
        filtrosTabla1.forEach((filtro, posicion) => {
            filtro.select2({
                width: '100%'
            });
            filtro.on('select2:select', () => {
                // Los filtros individuales por columna deben usar tablaProyectos1.column(INDEX).search
                // Los filtros que usan búsqueda personalizada (como profesor) deben usar tablaProyectos1.draw()
                
                // Caso A: Filtros que van directo a la columna de DataTables
                // Estos deben coincidir con las primeras 4 columnas que SÍ quieres filtrar directamente
                if (posicion <= 3) { // Posiciones 0, 1, 2, 3 (proyecto, alumno, generacion, semestre)
                    const indiceColumna = posicion
                    tablaProyectos1.column(indiceColumna).search(filtro.val(), false).draw();
                } 
                // Caso B: Filtros que usan la función de búsqueda personalizada
                // Estos incluyen condicion1 (posición 4) y profesor1 (posición 5)
                else if (posicion >= 4) { 
                    tablaProyectos1.draw();
                }
            });
        });

        // 4. ACTUALIZACIÓN EN btnLimpiarFiltros
        btnLimpiarFiltros.onclick = () => {
            // Recorre los 6 filtros
            filtrosTabla1.forEach((filtro, posicion) => {
                filtro.val("").trigger("change")
                
                // Solo limpia el filtro por columna si es uno de ellos (posicion 0 a 3)
                // Los filtros de busqueda personalizada (4 y 5) se limpian con .val("").trigger("change") y el draw general
                if (posicion <= 3) {
                     tablaProyectos1.column(posicion).search("").draw()
                }
            });
            
            // Si el filtro de 'profesor1' (posicion 5) usa la búsqueda personalizada, necesitas un draw final.
            tablaProyectos1.draw()
        }

        const radiobuttonsProyectos = document.querySelectorAll("input[name='proyectos']")

        radiobuttonsProyectos.forEach(radiobutton => radiobutton.onchange = async () => {
            tablaProyectos1.draw()
        })
    })
})()
