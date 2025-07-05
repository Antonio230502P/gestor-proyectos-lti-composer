<?php require_once __DIR__ . "/../../partials/head.php" ?>

<body class="hold-transition skin-blue sidebar-mini sidebar-collapse">
    <div class="wrapper">
        <?php require_once __DIR__ . "/../../partials/header.php" ?>
        <?php require_once __DIR__ . "/../../partials/menu.php" ?>

        <main class="main-footer">
            <div class="contenedor-tarjeta">
                <div class="contenedor-titulo_centrado">
                    <h2> Estadísticos de los Proyectos Terminales</h2>
                </div>
                <div class="contenedor-grafica">
                    <h3>Proyectos por semestre</h3>
                    <div class="contenedor-radiobuttons">
                        <div>
                            <input type="radio" name="tipoGrafica" data-radioButton checked>
                            <p class="contenedor-radiobuttons__etiqueta-radiobutton">Gráfica de barras</p>
                        </div>
                        <div>
                            <input type="radio" name="tipoGrafica" data-radioButton>
                            <p class="contenedor-radiobuttons__etiqueta-radiobutton">Gráfica de pastel</p>
                        </div>
                    </div>
                    <canvas class="contenedor-grafica__grafica" data-grafica></canvas>
                </div>

                <div class="contenedor-grafica">
                    <h3>Validaciones por proyecto</h3>
                    <div class="contenedor-grafica__contenedor-select">
                        <select id="selectAlumnos" style="width: 100%;">
                            <option value="" selected hidden disabled>Busque el (los) alumnos del proyecto que quiere
                                buscar</option>
                            <?php foreach ($proyectos as $proyecto) { ?>
                                <option value="<?= $proyecto['id_proyecto'] ?>">
                                    <?= $proyecto['alumno1'] ?>
                                    <?php
                                    if ($proyecto['alumno2'] != "") {
                                        echo ", " . $proyecto['alumno2'];
                                    }
                                    ?>
                                </option>
                            <?php } ?>
                        </select>
                    </div>
                    <canvas class="contenedor-grafica__grafica" data-grafica></canvas>

                    <h3 data-titulo hidden>Validaciones por docente</h3>
                    <canvas class="contenedor-grafica__grafica" data-grafica></canvas>
                </div>
            </div>
        </main>

        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
    <script src="<?= URL ?>src/public/js/pages/estadisticas_docente.js?v=1"></script>
</body>

</html>
