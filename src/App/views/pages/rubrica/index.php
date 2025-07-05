<?php require_once __DIR__ . "/../../partials/head.php" ?>

<body class="hold-transition skin-blue sidebar-mini sidebar-collapse">
    <div class="wrapper">
        <?php require_once __DIR__ . "/../../partials/header.php" ?>
        <?php require_once __DIR__ . "/../../partials/menu.php" ?>

        <main class="main-footer">
            <!-- Sección de los detalles del proyecto -->
            <section class="seccion" data-seccion="apartados">
                <div class="contenedor-titulo_centrado">
                    <h2><?= $datos["nombre_rubrica"] ?></h2>
                </div>
                <?php foreach ($datos["criterios_por_apartado"] as $apartado) { ?>
                    <div data-contenedorApartado="<?= $datos["contador_apartados"] ?>" class="apartado">
                        <div class="contenedor-apartado">
                            <h3 data-apartado class="contenedor-apartado__apartado">
                                <?= $apartado["nombre_apartado"] == "" ? "Sin apartado" : $apartado["nombre_apartado"] ?>
                            </h3>
                            <div class="contenedor-apartado__contenedor-botones">
                                <button class="btn btn-danger" data-btnEliminarApartado><i
                                        class="fa-regular fa-trash-can fa-lg"></i></button>
                                <button class="btn btn-warning" data-btnEditarApartado><i
                                        class="fa-solid fa-pencil"></i></button>
                            </div>
                            <div class="criterio__ponderacion">
                                <div class="form-group">
                                    <input type="text" class="form-control" id="inputPonderacion"
                                        aria-describedby="ponderacionHelp" placeholder="Ponderación apartado"
                                        value="<?= $apartado["ponderacion_apartado"] ?>">
                                    <small id="ponderacionHelp" class="form-text text-muted">Si todos los apartados tienen el mismo peso, coloque como ponderación un 1.</small>
                                </div>
                            </div>
                            <p style="margin: 0;">¿En qué tipo de proyecto se visualizará este apartado?</p>
                            <div class="contenedor-radiobuttons">
                                <div>
                                    <input type="radio" name="tipoProyecto<?= $datos["contador_apartados"] ?>" value="1" <?= $apartado["tipo_proyecto"] == "1" ? "checked" : "" ?>>
                                    <p class="contenedor-radiobuttons__etiqueta-radiobutton">Software</p>
                                </div>
                                <div>
                                    <input type="radio" name="tipoProyecto<?= $datos["contador_apartados"] ?>" value="2" <?= $apartado["tipo_proyecto"] == "2" ? "checked" : "" ?>>
                                    <p class="contenedor-radiobuttons__etiqueta-radiobutton">Hardware</p>
                                </div>
                                <div>
                                    <input type="radio" name="tipoProyecto<?= $datos["contador_apartados"]++ ?>" value="3" <?= $apartado["tipo_proyecto"] == "3" ? "checked" : "" ?>>
                                    <p class="contenedor-radiobuttons__etiqueta-radiobutton">Ambos</p>
                                </div>
                            </div>
                        </div>
                        <?php foreach ($apartado["criterios"] as $criterio) { ?>
                            <div class="criterio">
                                <div class="criterio__nombre-botones">
                                    <h4 class="criterio__nombre-criterio"><?= $criterio['criterio'] ?></h4>
                                    <div class="criterio__contenedor-botones">
                                        <button class="btn btn-danger" data-btnEliminarCriterio><i
                                                class="fa-regular fa-trash-can fa-lg"></i></button>
                                        <button class="btn btn-warning" data-btnEditarCriterio><i
                                                class="fa-solid fa-pencil"></i></button>
                                    </div>
                                </div>
                                <div class="criterio__ponderacion">
                                    <div class="form-group">
                                        <input type="text" class="form-control" id="inputPonderacion"
                                            aria-describedby="ponderacionHelp" placeholder="Ponderación criterio"
                                            value="<?= $criterio["ponderacion"] ?>">
                                        <small id="ponderacionHelp" class="form-text text-muted">Si todos los criterios tienen el mismo peso, coloque como ponderación un 1.</small>
                                    </div>
                                </div>
                                <div class="table-responsive">
                                    <table class="rubrica-editable">
                                        <thead>
                                            <tr>
                                                <th class="rubrica-editable__celda rubrica-editable__encabezado-opciones">
                                                    Opciones
                                                </th>
                                                <th class="rubrica-editable__celda rubrica-editable__encabezado-puntaje">Puntaje
                                                </th>
                                                <th class="rubrica-editable__celda rubrica-editable__encabezado-eliminar">
                                                    Eliminar
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <?php if ($criterio['opcion_1'] != "") { ?>
                                                <tr>
                                                    <td class="rubrica-editable__celda"><textarea cols="50" rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['opcion_1'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda">
                                                        <textarea rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['puntos_opcion_1'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda"><button class="btn btn-danger"
                                                            data-btnEliminarOpcion><i class="fa-regular fa-trash-can fa-lg"></i></button>
                                                    </td>
                                                </tr>
                                            <?php } ?>
                                            <?php if ($criterio['opcion_2'] != "") { ?>
                                                <tr>
                                                    <td class="rubrica-editable__celda">
                                                        <textarea cols="50" rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['opcion_2'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda">
                                                        <textarea rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['puntos_opcion_2'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda"><button class="btn btn-danger"
                                                            data-btnEliminarOpcion><i class="fa-regular fa-trash-can fa-lg"></i></button>
                                                    </td>
                                                </tr>
                                            <?php } ?>
                                            <?php if ($criterio['opcion_3'] != "") { ?>
                                                <tr>
                                                    <td class="rubrica-editable__celda"><textarea cols="50" rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['opcion_3'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda">
                                                        <textarea rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['puntos_opcion_3'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda"><button class="btn btn-danger"
                                                            data-btnEliminarOpcion><i class="fa-regular fa-trash-can fa-lg"></i></button>
                                                    </td>
                                                </tr>
                                            <?php } ?>
                                            <?php if ($criterio['opcion_4'] != "") { ?>
                                                <tr>
                                                    <td class="rubrica-editable__celda"><textarea cols="50" rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['opcion_4'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda">
                                                        <textarea rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['puntos_opcion_4'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda"><button class="btn btn-danger"
                                                            data-btnEliminarOpcion><i class="fa-regular fa-trash-can fa-lg"></i></button>
                                                    </td>
                                                </tr>
                                            <?php } ?>
                                            <?php if ($criterio['opcion_5'] != "") { ?>
                                                <tr>
                                                    <td class="rubrica-editable__celda"><textarea cols="50" rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['opcion_5'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda">
                                                        <textarea rows="4"
                                                            class="form-control rubrica-editable__textarea"><?= $criterio['puntos_opcion_5'] ?></textarea>
                                                    </td>
                                                    <td class="rubrica-editable__celda"><button class="btn btn-danger"
                                                            data-btnEliminarOpcion><i class="fa-regular fa-trash-can fa-lg"></i></button>
                                                    </td>
                                                </tr>
                                            <?php } ?>
                                            <?php if ($criterio['opcion_1'] == "" || $criterio['opcion_2'] == "" || $criterio['opcion_3'] == "" || $criterio['opcion_4'] == "" || $criterio['opcion_5'] == "") { ?>
                                                <tr>
                                                    <td colspan="3" class="rubrica-editable__celda rubrica-editable__celda_sin-borde"><button
                                                            class="btn btn-success btnAgregarOpcion" data-btnAgregarOpcion>Agregar
                                                            opción</button></td>
                                                </tr>
                                            <?php } ?>
                                        </tbody>
                                    </table>
                                </div>
                                <hr class="criterio__separador">
                            </div>
                        <?php } ?>
                        <div class="contenedor-boton contenedor-boton_centrado">
                            <button class="btn btn-success" data-btnAgregarCriterio>Agregar criterio</button>
                        </div>
                        <hr class="apartado__separador">
                    </div>
                <?php } ?>
                <div class="contenedor-boton contenedor-boton_centrado">
                    <button class="btn btn-success" data-btnAgregarApartado>Agregar apartado</button>
                </div>
                <br>
                <div class="contenedor-boton contenedor-boton_centrado">
                    <button class="btn btn-success" data-btnGuardarCambios>
                        <i class="fa-solid fa-floppy-disk fa-lg"></i> Guardar cambios</button>
                </div>
            </section>
        </main>
        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
    <script src="<?= URL ?>src/public/js/pages/rubrica.js?v=3"></script>
</body>

</html>
