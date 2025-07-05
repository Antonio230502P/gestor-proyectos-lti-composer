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
                <div class="recursos">
                    <?php switch ($datos["semestre"]) {
                        case "5": ?>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Plantilla para la propuesta de Proyecto Terminal
                                        (PT)</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/word-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/plantilla_propuesta_proyecto_terminal.docx"
                                    class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Guía para el estudiante Propuesta de PT</strong>
                                </p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/guia_propuesta_pt.pdf" class="btn btn-info"
                                    target="__blank"><i class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 5to (Propuesta de proyecto)</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_5to.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                        <?php break;
                        case "6": ?>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Plantilla poster</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/powerpoint-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/plantilla_poster.pptx" class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 6to (Poster)</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_6to.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                        <?php break;
                        case "7": ?>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Formato de tesis</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/word-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/formato_tesis.docx" class="btn btn-info"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 7mo (Presentación y avances de
                                        proyecto)</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_7mo.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                        <?php break;
                        case "8": ?>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Formato de tesis</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/word-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/formato_tesis.docx" class="btn btn-info"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 8vo</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_8vo.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                        <?php break;
                        case "9": ?>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Formato de tesis</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/word-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/formato_tesis.docx" class="btn btn-info"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 9no</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_9no.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                        <?php break;
                        default: ?>
                            <!-- Recursos de quinto -->
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Plantilla para la propuesta de Proyecto Terminal
                                        (PT)</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/word-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/plantilla_propuesta_proyecto_terminal.docx"
                                    class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Guía para el estudiante Propuesta de PT</strong>
                                </p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/guia_propuesta_pt.pdf" class="btn btn-info"
                                    target="__blank"><i class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 5to (Propuesta de proyecto)</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_5to.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <!-- Recursos de sexto -->
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Plantilla poster</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/powerpoint-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/plantilla_poster.pptx" class="btn btn-info"><i class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 6to (Poster)</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_6to.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <!-- Recursos de septimo -->
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Formato de tesis</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/word-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/formato_tesis.docx" class="btn btn-info"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 7mo (Presentación y avances de
                                        proyecto)</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_7mo.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <!-- Recursos de octavo -->
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 8vo</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_8vo.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                            <!-- Recursos de noveno -->
                            <div class="recursos__recurso">
                                <p><strong class="recursos__nombre-recurso">Rúbrica 9no</strong></p>
                                <img class="recursos__imagen" width="100px" height="100px"
                                    src="<?= URL ?>src/public/images/pdf-icon.png" alt="">
                                <a href="<?= URL ?>src/public/documents/rubrica_9no.pdf" class="btn btn-info" target="__blank"><i
                                        class="fa-solid fa-download"></i> Descargar</a>
                            </div>
                    <?php break;
                    } ?>
                </div>
            </section>
        </main>
        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
</body>

</html>
