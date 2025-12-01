<?php require_once __DIR__ . "/../../partials/head.php" ?>

<body class="hold-transition skin-blue sidebar-mini sidebar-collapse">
    <div class="wrapper">
        <?php require_once __DIR__ . "/../../partials/header.php" ?>
        <?php require_once __DIR__ . "/../../partials/menu.php" ?>

        <main class="main-footer">
            <!-- Sección donde se visualizan los proyectos de los cuales es director o sinodal -->
            <section class="seccion">
                <div class="contenedor-titulo_centrado">
                    <h2>Proyectos</h2>
                </div>
                <div class="contenedor-radiobuttons contenedor-radiobuttons_centrado">
                    <div class="botonEtiqueta">
                        <input id="todosProyectos"
                            name="proyectos"
                            type="radio"
                            value=""
                            checked>
                        <label class="contenedor-radiobuttons__etiqueta-radiobutton" for="todosProyectos">Todos los proyectos</label>
                    </div>
                    <div class="botonEtiqueta">
                        <input id="misProyectos"
                            name="proyectos"
                            type="radio"
                            value="<?= $datos["nombre_usuario"] ?>">
                        <label class="contenedor-radiobuttons__etiqueta-radiobutton" for="misProyectos">Mis proyectos</label>
                    </div>
                </div>
                <div class="contenedor-boton contenedor-boton_derecha">
                    <button class="btn btn-success" data-btnLimpiarFiltros>
                        <i class="fa-solid fa-broom"></i> Limpiar todos los filtros
                    </button>
                </div>
                <div class="contenedor-filtros">
                    <div class="contenedor-filtros__filtro">
                        <label for="filtroProyecto1">Proyecto: </label>
                        <div class="contenedor-filtros__select-boton">
                            <select id="filtroProyecto1" data-filtro="proyecto1">
                                <option value="">Todos</option>
                                <?php foreach ($datos["nombres_todos_proyectos"] as $nombreProyecto) { ?>
                                    <option value="<?= $nombreProyecto ?>"><?= $nombreProyecto ?></option>
                                <?php } ?>
                            </select>
                            <button class="btn btn-success" data-btnLimpiarFiltro="1">
                                <i class="fa-solid fa-broom"></i>
                            </button>
                        </div>
                    </div>
                    <div class="contenedor-filtros__filtro">
                        <label for="filtroAlumno">Alumno(s): </label>
                        <div class="contenedor-filtros__select-boton">
                            <select id="filtroAlumno" data-filtro="alumno_1">
                                <option value="">Todos</option>
                                <?php foreach ($datos["nombres_todos_alumnos"] as $nombreAlumno) { ?>
                                    <option value="<?= $nombreAlumno ?>"><?= $nombreAlumno ?></option>
                                <?php } ?>
                            </select>
                            <button class="btn btn-success" data-btnLimpiarFiltro="2">
                                <i class="fa-solid fa-broom"></i>
                            </button>
                        </div>
                    </div>

                    <div class="contenedor-filtros__filtro">
                        <label for="filtroGeneracion">Generación: </label>
                        <div class="contenedor-filtros__select-boton">
                            <select id="filtroGeneracion" data-filtro="generacion">
                                <option value="">Todas</option>
                                <?php foreach ($datos["generaciones"] as $generacion) { ?>
                                    <option value="<?= $generacion ?>"><?= $generacion ?></option>
                                <?php } ?>
                            </select>
                            <button class="btn btn-success" data-btnLimpiarFiltro="3">
                                <i class="fa-solid fa-broom"></i>
                            </button>
                        </div>
                    </div>

                    <div class="contenedor-filtros__filtro">
                        <label for="filtroSemestre1">Semestre: </label>
                        <div class="contenedor-filtros__select-boton">
                            <select id="filtroSemestre1" data-filtro="semestre1">
                                <option value="">Todos</option>
                                <option value="5">5to</option>
                                <option value="6">6to</option>
                                <option value="7">7mo</option>
                                <option value="8">8vo</option>
                                <option value="9">9no</option>
                            </select>
                            <button class="btn btn-success" data-btnLimpiarFiltro="4">
                                <i class="fa-solid fa-broom"></i>
                            </button>
                        </div>
                    </div>
                    <div class="contenedor-filtros__filtro">
                        <label for="filtroCondicion1">Condición: </label>
                        <div class="contenedor-filtros__select-boton">
                            <select id="filtroCondicion1" data-filtro="condicion1">
                                <option value="">Todas</option>
                                <option value="Regular">Regular</option>
                                <option value="Irregular">Irregular</option>
                            </select>
                            <button class="btn btn-success" data-btnLimpiarFiltro="5">
                                <i class="fa-solid fa-broom"></i>
                            </button>
                        </div>
                    </div>
                    <div class="contenedor-filtros__filtro">
                        <label for="filtroProfesor1">Profesor: </label>
                        <div class="contenedor-filtros__select-boton">
                            <select id="filtroProfesor1" data-filtro="profesor1">
                                <option value="">Todos</option>
                                <?php foreach ($datos["nombres_todos_profesores"] as $nombreProfesor) {
                                    $nombreProfesor = $nombreProfesor === null ? $datos["SIN_ASIGNAR"] : trim($nombreProfesor) ?>
                                    <option value="<?= $nombreProfesor ?>">
                                        <?= $nombreProfesor ?>
                                    </option>
                                <?php } ?>
                            </select>
                            <button class="btn btn-success" data-btnLimpiarFiltro="6">
                                <i class="fa-solid fa-broom"></i>
                            </button>
                        </div>
                    </div>
                </div>
                <div class="table table-responsive">
                    <table data-tablaProyectos="1" class="tabla" id="tabla1">
                        <thead>
                            <tr>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Proyecto</tht>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Alumno(s)</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Generación</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Semestre</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Condicion</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Director</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Codirector</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Sinodal 1</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Sinodal 2</th>
                            </tr>
                        </thead>
                        <tbody id="tablaProyectos">
                            <?php foreach ($datos["todos_proyectos"] as $proyecto) { ?>
                                <tr class="tabla__fila-contenido">
                                    <td class="tabla__celda">
                                        <a href="proyecto?id=<?= $proyecto['id_proyecto'] ?>" aria-label="Ver detalles del proyecto <?= htmlspecialchars($proyecto['nombre_proyecto']) ?>"><?= $proyecto['nombre_proyecto'] ?></a>
                                    </td>
                                    <td class="tabla__celda">
                                        <?= trim($proyecto['alumno_1']) . ((isset($proyecto['alumno_2']) && $proyecto['alumno_2'] !== "") ? (", " . trim($proyecto['alumno_2'])) : "") ?>
                                    </td>
                                    <td class="tabla__celda">
                                        <?= $proyecto['generacion'] ?>
                                    </td>
                                    <td class="tabla__celda" style="text-align:center;">
                                        <?= $proyecto['semestre'] ?>
                                    </td>
                                    <td class="tabla__celda">
                                        <?= $proyecto['estatus_academico'] == "R" ? 'Regular' : 'Irregular' ?>
                                    </td>
                                    <td class="tabla__celda">
                                        <?= $proyecto['director'] == '' ? $datos["SIN_ASIGNAR"] : trim($proyecto['director']) ?>
                                    </td>
                                    <td class="tabla__celda">
                                        <?= $proyecto['codirector'] == '' ? $datos["SIN_ASIGNAR"] : trim($proyecto['codirector']) ?>
                                    </td>
                                    <td class="tabla__celda">
                                        <?= $proyecto['sinodal_1'] == '' ? $datos["SIN_ASIGNAR"] : trim($proyecto['sinodal_1']) ?>
                                    </td>
                                    <td class="tabla__celda">
                                        <?= $proyecto['sinodal_2'] == '' ? $datos["SIN_ASIGNAR"] : trim($proyecto['sinodal_2']) ?>
                                    </td>
                                </tr>
                            <?php } ?>
                        </tbody>
                    </table>
                </div>
            </section>

        </main>

        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
    <script src="<?= URL ?>src/public/js/pages/escritorio.js?v=6"></script>
</body>

</html>
