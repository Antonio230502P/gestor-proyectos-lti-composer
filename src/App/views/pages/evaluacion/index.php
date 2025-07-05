<?php require_once __DIR__ . "/../../partials/head.php" ?>

<body class="hold-transition skin-blue sidebar-mini sidebar-collapse">
    <div class="wrapper">
        <?php require_once __DIR__ . "/../../partials/header.php" ?>
        <?php require_once __DIR__ . "/../../partials/menu.php" ?>

        <main class="main-footer">
            <div class="contenedor-tarjeta">
                <div class="contenedor-titulo__centrado">
                    <h2><?= $datos["nombre_rubrica"] ?></h2>
                </div>
                <input type="hidden" data-semestre value="<?= $datos["semestre"] ?>">
                <input type="hidden" data-profesor value="<?= $_SESSION["id_profesor"] ?>">
                <input type="hidden" data-multiplicacionPonderaciones value="<?= $datos["multiplicacion_ponderaciones_apartados"] ?>">
                <form data-formulario>
                    <div class="table-responsive">
                        <table class="rubrica" data-rubrica>
                            <?php foreach ($datos["apartados_criterios"] as $apartado) { ?>
                                <tr>
                                    <th class="rubrica__celda rubrica__fila-apartado" colspan="6" scope="colgroup">
                                        <?= $apartado["nombre_apartado"] . ($datos["multiplicacion_ponderaciones_apartados"] == 1 ? "" : (" (" . floatval($apartado["ponderacion_apartado"]) * 100 . "%)")) ?>
                                    </th>
                                </tr>
                                <tr>
                                    <th class="rubrica__celda rubrica__fila-encabezado" class="filaEncabezados" scope="col">Criterio
                                    </th>
                                    <th class="rubrica__celda rubrica__fila-encabezado" class="filaEncabezados" colspan="5" scope="colgroup">
                                        Opciones</th>
                                </tr>
                                <?php foreach ($apartado["criterios"] as $criterio) { ?>
                                    <tr class="rubrica__fila-criterio" data-criterio data-apartado="<?= $apartado["nombre_apartado"] ?>" data-ponderacionApartado="<?= $apartado["ponderacion_apartado"] ?>" data-numeroCriterio="<?= $datos["contador_criterios"] ?>">
                                        <td class="rubrica__celda">
                                            <p class="rubrica__texto"><?= $criterio["criterio"] ?></p>
                                            <p class="rubrica__texto"><strong>(<?= $criterio["ponderacion"] ?>)</strong></p>
                                            <input type="hidden" name="ponderacion<?= $datos["contador_criterios"] ?>"
                                                value="<?= $criterio["ponderacion"] ?>">
                                        </td>
                                        <?php for ($i = 1; $i <= 5; $i++) {
                                            if ($criterio["opcion_$i"] != "") { ?>
                                                <td class="rubrica__celda">
                                                    <div class="rubrica__contenedor-opcion">
                                                        <p class="rubrica__texto"><?= $criterio["opcion_$i"] ?>
                                                        </p>
                                                        <label
                                                            for="criterio<?= $datos["contador_criterios"] ?>"><?= $criterio["puntos_opcion_$i"] == 1 ? $datos["UN_PUNTO"] : ($criterio["puntos_opcion_$i"] . " " . "puntos") ?></label>
                                                        <input type="radio" name="criterio<?= $datos["contador_criterios"] ?>"
                                                            id="criterio<?= $datos["contador_criterios"] ?>"
                                                            value="<?= $criterio["puntos_opcion_$i"] ?>" required>
                                                    </div>
                                                </td>
                                        <?php }
                                        } ?>
                                    </tr>
                            <?php $datos["contador_criterios"]++;
                                }
                            } ?>
                        </table>
                        <input type="hidden" data-cantidadCriterios value="<?= --$datos["contador_criterios"] ?>">

                        <div class="rubrica__contenedor-calificacion">
                            <p class="formulario-datos__etiqueta">Calificación final</p>
                            <div class="form-group">
                                <input class="rubrica__calificacion" type="text" class="form-control"
                                    placeholder="Calificación" readonly data-inputCalificacion>
                            </div>
                            <button class="btn btn-success" type="submit"><i class="fas fa-save"></i> Registrar
                                calificación</button>
                        </div>
                </form>
            </div>
        </main>

        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
    <script src="<?= URL ?>src/public/js/pages/evaluacion.js?v=4"></script>
</body>

</html>
