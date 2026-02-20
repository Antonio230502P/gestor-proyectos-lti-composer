<?php require_once __DIR__ . "/../../partials/head.php" ?>

<body class="hold-transition skin-blue sidebar-mini sidebar-collapse">
    <div class="wrapper">
        <?php require_once __DIR__ . "/../../partials/header.php" ?>
        <?php require_once __DIR__ . "/../../partials/menu.php" ?>

        <main class="main-footer">
            <div class="contenedor-tarjeta">
                <div class="row">
                    <div class="col-md-12">
                        <div>
                            <div class="box-header with-border">
                                <div class="contenedor-titulo_centrado">
                                    <h2>Proyectos</h2>
                                </div>
                                <div class="contenedor-botones">
                                    <button class="btn btn-success" data-btn-agregar>
                                        <i class="fa fa-plus-circle"></i> Agregar
                                    </button>
                                </div>
                            </div>

                            <div class="contenedor-boton contenedor-boton_derecha">
                                <button class="btn btn-success" data-btnLimpiarFiltros>
                                    <i class="fa-solid fa-broom"></i> Limpiar todos los filtros
                                </button>
                            </div>

                            <div class="panel-body" id="listadoregistros">
                                <div class="contenedor-filtros">
                                    <div class="contenedor-filtros__filtro" style="flex-grow: 1">
                                        <label for="filtroProyecto">Proyecto: </label>
                                        <div class="contenedor-filtros__select-boton">
                                            <select id="filtroProyecto" data-filtro="proyecto" data-filtroProyecto>
                                                <?php foreach ($datos["proyectos"] as $proyecto) { ?>
                                                    <option value="<?= $proyecto["nombre_proyecto"] ?>">
                                                        <?= $proyecto["nombre_proyecto"] ?>
                                                    </option>
                                                <?php } ?>
                                            </select>
                                            <button class="btn btn-success" data-btnLimpiarFiltro="1">
                                                <i class="fa-solid fa-broom"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="contenedor-filtros__filtro" style="flex-grow: 1">
                                        <label for="filtroAlumno">Alumno(s): </label>
                                        <div class="contenedor-filtros__select-boton">
                                            <select id="filtroAlumno" data-filtro="alumno">
                                                <option value="">Todos</option>
                                                <?php foreach ($datos["alumnos"] as $alumno) { ?>
                                                    <option value="<?= $alumno["nombre_alumno"] ?>">
                                                        <?= $alumno["nombre_alumno"] ?>
                                                    </option>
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

                                    <div class="contenedor-filtros__filtro" style="flex-grow: 1">
                                        <label for="filtroSemestre">Semestre: </label>
                                        <div class="contenedor-filtros__select-boton">
                                            <select id="filtroSemestre" data-filtro="semestre">
                                                <option value="">Todos</option>
                                                <option value="5">5to</option>
                                                <option value="6">6to</option>
                                                <option value="7">7mo</option>
                                                <option value="8">8vo</option>
                                                <option value="9">9no</option>
                                                <option value="Egresado">Egresado</option>
                                            </select>
                                            <button class="btn btn-success" data-btnLimpiarFiltro="4">
                                                <i class="fa-solid fa-broom"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="contenedor-filtros__filtro" style="flex-grow: 1">
                                        <label for="filtroCondicion">Condición: </label>
                                        <div class="contenedor-filtros__select-boton">
                                            <select id="filtroCondicion" data-filtro="condicion">
                                                <option value="">Todas</option>
                                                <option value="Regular">Regular</option>
                                                <option value="Irregular">Irregular</option>
                                            </select>
                                            <button class="btn btn-success" data-btnLimpiarFiltro="5">
                                                <i class="fa-solid fa-broom"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div class="contenedor-filtros__filtro" style="flex-grow: 1">
                                        <label for="filtroProfesor">Profesor: </label>
                                        <div class="contenedor-filtros__select-boton">
                                            <select id="filtroProfesor" data-filtro="profesor">
                                                <option value="">Todos</option>
                                                <option value="<?= $datos["MENSAJE_PUESTO_SIN_ASIGNAR"] ?>">Sin asignar</option>
                                                <?php foreach ($datos["profesores"] as $profesor) { ?>
                                                    <option value="<?= $profesor["nombre_docente"] ?>">
                                                        <?= $profesor["nombre_docente"] ?>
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
                                    <table id="tblistado" class="tabla" data-tablaProyectos>
                                        <thead>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Opciones
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Proyecto
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Alumno(s)
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Generación
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Semestre
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Condición
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Director
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Codirector
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Sinodal 1
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Sinodal 2
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">QR</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Estado
                                            </th>
                                        </thead>
                                        <tbody>
                                            <?php foreach ($datos["proyectos"] as $proyecto) { ?>
                                                <tr class="tabla__fila-contenido">
                                                    <td class="tabla__celda">
                                                        <div class="tabla__contenedor-botones">
                                                            <button class="btn btn-warning"
                                                                data-btn-mostrar="<?= $proyecto['id_proyecto'] ?>">
                                                                <i class="fa fa-pencil"></i>
                                                            </button>
                                                            <?php switch ($proyecto["nivel_acceso"]) {
                                                                case "A": ?>
                                                                    <button class="btn btn-danger"
                                                                        data-btn-desactivar="<?= $proyecto['id_proyecto'] ?>">
                                                                        <i class="fa fa-close"></i>
                                                                    </button>
                                                                <?php break;
                                                                default: ?>
                                                                    <button class="btn btn-primary"
                                                                        data-btn-activar="<?= $proyecto['id_proyecto'] ?>">
                                                                        <i class="fa fa-check"></i>
                                                                    </button>
                                                            <?php break;
                                                            } ?>
                                                        </div>
                                                    </td>
                                                    <td class="tabla__celda"><?= $proyecto['nombre_proyecto'] ?></td>
                                                    <td class="tabla__celda">
                                                        <?php if ($proyecto['alumno_2'] !== "" && $proyecto['alumno_2'] !== null || !empty($proyecto['alumno_2'])) {
                                                            echo trim(string: $proyecto['alumno_1']) . ", " . trim(string: $proyecto['alumno_2']);
                                                        } else {
                                                            echo trim(string: $proyecto['alumno_1']);
                                                        } ?>
                                                    </td>
                                                    <td class="tabla__celda"><?= $proyecto['generacion'] ?></td>
                                                    <td class="tabla__celda"><?= $proyecto['semestre'] == "e" ? "Egresado" : $proyecto['semestre'] ?></td>
                                                    <td class="tabla__celda">
                                                        <?= $proyecto['estatus_academico'] == "R" ? "Regular" : "Irregular" ?>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?= ($proyecto['director'] === null || empty($proyecto['director']) || $proyecto['director'] == "") ? $datos["MENSAJE_PUESTO_SIN_ASIGNAR"] : $proyecto['director'] ?>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?= ($proyecto['codirector'] === null || empty($proyecto['codirector']) || $proyecto['codirector'] == "") ? $datos["MENSAJE_PUESTO_SIN_ASIGNAR"] : $proyecto['codirector'] ?>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?= ($proyecto['sinodal_1'] === null || empty($proyecto['sinodal_1']) || $proyecto['sinodal_1'] == "") ? $datos["MENSAJE_PUESTO_SIN_ASIGNAR"] : $proyecto['sinodal_1'] ?>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?= ($proyecto['sinodal_2'] === null || empty($proyecto['sinodal_2']) || $proyecto['sinodal_2'] == "") ? $datos["MENSAJE_PUESTO_SIN_ASIGNAR"] : $proyecto['sinodal_2'] ?>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <img data-qr="<?= $proyecto["id_proyecto"] ?>" alt="QR Code">
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?php if ($proyecto['nivel_acceso']) { ?>
                                                            <span class="label bg-green">Activado</span>
                                                        <?php } else { ?>
                                                            <span class="label bg-red">Desactivado</span>
                                                        <?php } ?>
                                                    </td>
                                                </tr>
                                            <?php } ?>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div class="panel-body" id="formularioregistros">
                                <form name="formulario" id="formulario" data-formulario method="POST" novalidate>
                                    <div class="form-group col-lg-12 col-md-12 col-sm-12 col-xs-12">
                                        <label for="Nombre">Nombre del proyecto (*):</label>
                                        <input type="hidden" name="idproyecto" id="idproyecto">

                                        <textarea type="text" class="form-control" name="Nombre" id="Nombre"
                                            data-live-search="true" placeholder="Nombre del proyecto" required rows="2"
                                            style="resize: none;"></textarea>
                                        <span class="formulario-datos__mensaje-error"></span>

                                        <label for="semestre">Semestre: (*)</label>
                                        <select class="form-control" id="semestre" name="semestre"
                                            data-selectFormulario="1">
                                            <option value="5">5° semestre</option>
                                            <option value="6">6° semestre</option>
                                            <option value="7">7° semestre</option>
                                            <option value="8">8° semestre</option>
                                            <option value="9">9° semestre</option>
                                            <option value="e">Egresado</option>
                                        </select>

                                        <label for="regular">Estado: (*)</label>
                                        <select class="form-control" id="regular" name="regular">
                                            <option value="1">Regular</option>
                                            <option value="0">Irregular</option>
                                        </select>
                                    </div>
                                    <div class="form-group col-lg-6 col-md-6 col-sm-6 col-xs-12">
                                        <label for="Director">Director</label>
                                        <select class="form-control" name="Director" id="Director"
                                            data-selectFormulario="2" required>
                                            <option value="" selected disabled hidden>Selecciona el director del
                                                proyecto</option>
                                            <?php foreach ($datos["profesores"] as $profesor) { ?>
                                                <option value="<?= $profesor["id"] ?>">
                                                    <?= $profesor["nombre_docente"] ?>
                                                </option>
                                            <?php } ?>
                                        </select>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>
                                    <div class="form-group col-lg-6 col-md-6 col-sm-6 col-xs-12">
                                        <label for="Codirector">Codirector (Opcional)</label>
                                        <select class="form-control" name="Codirector" id="Codirector"
                                            data-selectFormulario="3" required>
                                            <option value="" selected disabled hidden>Selecciona el director del
                                                proyecto</option>
                                            <?php foreach ($datos["profesores"] as $profesor) { ?>
                                                <option value="<?= $profesor["id"] ?>">
                                                    <?= $profesor["nombre_docente"] ?>
                                                </option>
                                            <?php } ?>
                                        </select>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>
                                    <div class="form-group col-lg-6 col-md-6 col-sm-6 col-xs-12">
                                        <label for="sinodal_1">Sinodal 1</label>
                                        <select class="form-control" name="sinodal_1" id="sinodal_1"
                                            data-selectFormulario="4" required>
                                            <option value="" selected disabled hidden>Selecciona el sinodal 1 del
                                                proyecto</option>
                                            <?php foreach ($datos["profesores"] as $profesor) { ?>
                                                <option value="<?= $profesor["id"] ?>">
                                                    <?= $profesor["nombre_docente"] ?>
                                                </option>
                                            <?php } ?>
                                        </select>
                                    </div>
                                    <div class="form-group col-lg-6 col-md-6 col-sm-6 col-xs-12">
                                        <label for="sinodal_2">Sinodal 2</label>
                                        <select class="form-control" name="sinodal_2" id="sinodal_2"
                                            data-selectFormulario="5" required>
                                            <option value="" selected disabled hidden>Selecciona el sinodal 2 del
                                                proyecto</option>
                                            <?php foreach ($datos["profesores"] as $profesor) { ?>
                                                <option value="<?= $profesor["id"] ?>">
                                                    <?= $profesor["nombre_docente"] ?>
                                                </option>
                                            <?php } ?>
                                        </select>
                                    </div>
                                    <div class="form-group col-lg-6 col-md-6 col-sm-6 col-xs-12">
                                        <label for="alumno_1">Alumno 1 (*)</label>
                                        <select class="form-control" name="alumno_1" id="alumno_1"
                                            data-selectFormulario="6" required>
                                            <option value="" selected disabled hidden>Selecciona el alumno del proyecto
                                            </option>
                                            <?php foreach ($datos["alumnos"] as $alumno) { ?>
                                                <option value="<?= $alumno["id"] ?>">
                                                    <?= $alumno["nombre_alumno"] ?>
                                                </option>
                                            <?php } ?>
                                        </select>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>
                                    <div class="form-group col-lg-6 col-md-6 col-sm-6 col-xs-12">
                                        <label for="alumno_2">Alumno 2</label>
                                        <select class="form-control" name="alumno_2" id="alumno_2"
                                            data-selectFormulario="7">
                                            <option value="">Es un proyecto individual</option>
                                            <?php foreach ($datos["alumnos"] as $alumno) { ?>
                                                <option value="<?= $alumno["id"] ?>">
                                                    <?= $alumno["nombre_alumno"] ?>
                                                </option>
                                            <?php } ?>
                                        </select>
                                    </div>

                                    <br><br><br>

                                    <div class="form-group col-lg-12 col-md-12 col-sm-12 col-xs-12">
                                        <button class="btn btn-primary" type="submit" id="btnGuardar"><i
                                                class="fa fa-save"></i>
                                            Guardar</button>

                                        <button class="btn btn-danger" data-btn-cancelar>
                                            <i class="fa fa-arrow-circle-left"></i> Cancelar
                                        </button>
                                    </div>
                                </form>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
    <script src="<?= URL ?>src/public/js/pages/proyectos.js?v=5"></script>
</body>

</html>
