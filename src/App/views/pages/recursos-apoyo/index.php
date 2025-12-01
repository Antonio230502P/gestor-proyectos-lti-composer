<?php require_once __DIR__ . "/../../partials/head.php" ?>

<body class="hold-transition skin-blue sidebar-mini sidebar-collapse">
    <div class="wrapper">
        <?php require_once __DIR__ . "/../../partials/header.php" ?>
        <?php require_once __DIR__ . "/../../partials/menu.php" ?>

        <main class="main-footer">
            <section class="seccion">
                <div class="contenedor-titulo_centrado">
                    <h2>Recursos de apoyo</h2>
                </div>
                <button class="btn btn-success" data-agregar-recurso>
                    <i class="fa fa-plus-circle"></i> Agregar
                </button>

                <div class="contenedor-checkboxes">
                    <label><input type="checkbox" name="semestres" value="" checked> Todos</label>
                    <label><input type="checkbox" name="semestres" value="5to"> 5to</label>
                    <label><input type="checkbox" name="semestres" value="6to"> 6to</label>
                    <label><input type="checkbox" name="semestres" value="7mo"> 7mo</label>
                    <label><input type="checkbox" name="semestres" value="8vo"> 8vo</label>
                    <label><input type="checkbox" name="semestres" value="9no"> 9no</label>
                </div>

                <div class="contenedor-filtro-texto">
                    <input class="formulario-datos__control" type="text" data-filtroTextoRecursos placeholder="Buscar por nombre de archivo...">
                </div>

                <div class="recursos">
                    <?php switch ($datos["semestre"]) {
                        case "5":
                            foreach ($datos["archivos"]["5to"] as $archivo) {
                                $nombreArchivo = pathinfo(path: $archivo, flags: PATHINFO_FILENAME);
                                $extension = pathinfo(path: $archivo, flags: PATHINFO_EXTENSION);
                                $icono = $datos["iconos"][$extension] ?? "file-icon.png";
                    ?>
                                <div class="recursos__recurso">
                                    <p><strong class="recursos__nombre-recurso"><?= $nombreArchivo ?></strong></p>
                                    <img class="recursos__imagen" width="100px" height="100px"
                                        src="<?= URL ?>src/public/images/<?= $icono ?>" alt="">
                                    <a href="<?= $archivo ?>"
                                        class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                                </div>
                            <?php } ?>
                            <?php break;
                        case "6":
                            foreach ($datos["archivos"]["6to"] as $archivo) {
                                $nombreArchivo = pathinfo(path: $archivo, flags: PATHINFO_FILENAME);
                                $extension = pathinfo(path: $archivo, flags: PATHINFO_EXTENSION);
                                $icono = $datos["iconos"][$extension] ?? "file-icon.png";
                            ?>
                                <div class="recursos__recurso">
                                    <p><strong class="recursos__nombre-recurso"><?= $nombreArchivo ?></strong></p>
                                    <img class="recursos__imagen" width="100px" height="100px"
                                        src="<?= URL ?>src/public/images/<?= $icono ?>" alt="">
                                    <a href="<?= $archivo ?>"
                                        class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                                </div>
                            <?php } ?>
                            <?php break;
                        case "7":
                            foreach ($datos["archivos"]["7mo"] as $archivo) {
                                $nombreArchivo = pathinfo(path: $archivo, flags: PATHINFO_FILENAME);
                                $extension = pathinfo(path: $archivo, flags: PATHINFO_EXTENSION);
                                $icono = $datos["iconos"][$extension] ?? "file-icon.png";
                            ?>
                                <div class="recursos__recurso">
                                    <p><strong class="recursos__nombre-recurso"><?= $nombreArchivo ?></strong></p>
                                    <img class="recursos__imagen" width="100px" height="100px"
                                        src="<?= URL ?>src/public/images/<?= $icono ?>" alt="">
                                    <a href="<?= $archivo ?>"
                                        class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                                </div>
                            <?php } ?>
                            <?php break;
                        case "8":
                            foreach ($datos["archivos"]["8vo"] as $archivo) {
                                $nombreArchivo = pathinfo(path: $archivo, flags: PATHINFO_FILENAME);
                                $extension = pathinfo(path: $archivo, flags: PATHINFO_EXTENSION);
                                $icono = $datos["iconos"][$extension] ?? "file-icon.png";
                            ?>
                                <div class="recursos__recurso">
                                    <p><strong class="recursos__nombre-recurso"><?= $nombreArchivo ?></strong></p>
                                    <img class="recursos__imagen" width="100px" height="100px"
                                        src="<?= URL ?>src/public/images/<?= $icono ?>" alt="">
                                    <a href="<?= $archivo ?>"
                                        class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                                </div>
                            <?php } ?>
                            <?php break;
                        case "9":
                            foreach ($datos["archivos"]["9no"] as $archivo) {
                                $nombreArchivo = pathinfo(path: $archivo, flags: PATHINFO_FILENAME);
                                $extension = pathinfo(path: $archivo, flags: PATHINFO_EXTENSION);
                                $icono = $datos["iconos"][$extension] ?? "file-icon.png";
                            ?>
                                <div class="recursos__recurso">
                                    <p><strong class="recursos__nombre-recurso"><?= $nombreArchivo ?></strong></p>
                                    <img class="recursos__imagen" width="100px" height="100px"
                                        src="<?= URL ?>src/public/images/<?= $icono ?>" alt="">
                                    <a href="<?= $archivo ?>"
                                        class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                                </div>
                            <?php } ?>
                            <?php break;
                        default:
                            $archivosUnicos = [];

                            foreach ($datos["archivos"] as $semestre => $files) {
                                foreach ($files as $file) {
                                    $filename = basename($file);

                                    if (!isset($archivosUnicos[$filename])) {
                                        $archivosUnicos[$filename] = [
                                            "semestres" => [$semestre],
                                            "archivo"   => $file
                                        ];
                                    } else {
                                        if (!in_array($semestre, $archivosUnicos[$filename]["semestres"])) {
                                            $archivosUnicos[$filename]["semestres"][] = $semestre;
                                        }
                                    }
                                }
                            }

                            foreach ($archivosUnicos as $objetoArchivo) {
                                $archivo = $objetoArchivo["archivo"];
                                $semestres = $objetoArchivo["semestres"];
                                $semestresTexto = implode(', ', $semestres);

                                $nombreArchivo = pathinfo(path: $archivo, flags: PATHINFO_FILENAME);
                                $extension = pathinfo(path: $archivo, flags: PATHINFO_EXTENSION);
                                $icono = $datos["iconos"][$extension] ?? "file-icon.png";
                            ?>
                                <div class="recursos__recurso">
                                    <p>
                                        <strong class="recursos__nombre-recurso"><?= $nombreArchivo ?></strong>
                                        <br>
                                        <small>Semestres: <?= $semestresTexto ?></small>
                                    </p>
                                    <img class="recursos__imagen" width="100px" height="100px"
                                        src="<?= URL ?>src/public/images/<?= $icono ?>" alt="">
                                    <div class="recursos__contenedor-botones">
                                        <?php $semestreDescarga = $semestres[0];
                                        ?>
                                        <a href="<?= URL ?>src/public/documents/<?= $semestreDescarga ?>/<?= basename($archivo) ?>"
                                            class="btn btn-info"><i class="fa-solid fa-download"></i></a>
                                        <button class="btn btn-warning"
                                            data-editar-archivo="<?= $archivo ?>"
                                            data-semestres="<?= $semestresTexto ?>">
                                            <i class="fa fa-pencil"></i>
                                        </button>
                                        <button class="btn btn-danger" data-borrar-archivo="<?= $archivo ?>">
                                            <i class="fa fa-close"></i>
                                        </button>
                                    </div>
                                </div>
                            <?php } ?>
                    <?php break;
                    } ?>
                </div>

            </section>
        </main>
        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
    <script src="<?= URL ?>src/public/js/pages/recursos_apoyo.js?v=1"></script>
</body>

</html>
