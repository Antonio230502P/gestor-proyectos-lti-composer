<?php require_once __DIR__ . "/../../partials/head.php" ?>

<body class="hold-transition skin-blue sidebar-mini sidebar-collapse body-general">
    <div class="wrapper">
        <?php require_once __DIR__ . "/../../partials/header.php" ?>
        <?php require_once __DIR__ . "/../../partials/menu.php" ?>

        <main class="main-footer">
            <div class="contenedor-tarjeta">
                <div class="contenedor-titulo_centrado">
                    <h2>Mis datos</h2>
                </div>

                <form class="formulario-datos" data-formulario novalidate>
                    <div class="campo">
                        <label
                            class="formulario-datos__etiqueta"
                            for="numero_cuenta"
                        >
                            No. Cuenta (*):
                        </label>
                        <input
                            class="formulario-datos__control formulario-datos__control_readonly"
                            type="text"
                            name="numero_cuenta"
                            value="<?= $datos["datos_alumno"]['numero_cuenta'] ?>"
                            readonly
                        >
                    </div>

                    <div class="campo">
                        <label
                            class="formulario-datos__etiqueta"
                            for="apellido_paterno">Apellido Paterno (*):
                        </label>
                        <input
                            class="formulario-datos__control formulario-datos__control_readonly"
                            type="text"
                            name="apellido_paterno"
                            value="<?= $datos["datos_alumno"]['apellido_paterno'] ?>"
                            pattern="[a-zA-Z\u00E1\u00E9\u00ED\u00F3\u00FA\u00C1\u00C9\u00CD\u00D3\u00DA\u00F1\u00D1\s-]*"
                            readonly
                        >
                    </div>

                    <div class="campo">
                        <label
                            class="formulario-datos__etiqueta"
                            for="apellido_materno">Apellido Materno (*):
                        </label>
                        <input
                            class="formulario-datos__control formulario-datos__control_readonly"
                            type="text"
                            name="apellido_materno"
                            value="<?= $datos["datos_alumno"]['apellido_materno'] ?>"
                            pattern="[a-zA-Z\u00E1\u00E9\u00ED\u00F3\u00FA\u00C1\u00C9\u00CD\u00D3\u00DA\u00F1\u00D1\s-]*"
                            readonly
                        >
                    </div>

                    <div class="campo">
                        <label
                            class="formulario-datos__etiqueta"
                            for="nombre">Nombre (*):
                        </label>
                        <input
                            class="formulario-datos__control formulario-datos__control_readonly"
                            type="text"
                            name="nombre"
                            value="<?= $datos["datos_alumno"]['nombre'] ?>"
                            pattern="[a-zA-Z\u00E1\u00E9\u00ED\u00F3\u00FA\u00C1\u00C9\u00CD\u00D3\u00DA\u00F1\u00D1\s-]*"
                            readonly><br>
                    </div>

                    <div class="campo">
                        <p class="formulario-datos__etiqueta">Sexo (*):</p>
                        <div class="contenedor-radiobuttons">
                            <div class="botonEtiqueta">
                                <input type="radio" name="sexo" id="hombre" value="H" <?= $datos["datos_alumno"]["sexo"] == "H" ? "checked" : "" ?>>
                                <label for="hombre" class="contenedor-radiobuttons__etiqueta-radiobutton">Hombre</label>
                            </div>
                            <div class="botonEtiqueta">
                                <input type="radio" name="sexo" id="mujer" value="M" <?= $datos["datos_alumno"]["sexo"] == "M" ? "checked" : "" ?>>
                                <label for="mujer" class="contenedor-radiobuttons__etiqueta-radiobutton">Mujer</label>
                            </div>
                        </div>
                    </div>

                    <div class="campo">
                        <label
                            class="formulario-datos__etiqueta"
                            for="generacion"
                        >
                            Generación (*):
                        </label>
                        <input
                            class="formulario-datos__control formulario-datos__control_readonly"
                            type="text"
                            name="generacion"
                            value="<?= $datos["datos_alumno"]["generacion"] ?>"
                            readonly
                        >
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="telefono">Teléfono
                            (*):</label>
                        <input type="text" class="formulario-datos__control" value="<?= $datos["datos_alumno"]["telefono"] ?>"
                            id="telefono" name="telefono" placeholder="Ingrese su número celular a 10 digitos"
                            minlength="10" maxlength="10" required>
                        <span
                            class="formulario-datos__mensaje-error"
                            data-mensaje-error
                        ></span>
                    </div>

                    <div class="campo">
                        <label
                            class="formulario-datos__etiqueta"
                            for="email"
                        >
                            Correo institucional (*):
                        </label>
                        <input
                            class="formulario-datos__control formulario-datos__control_readonly"
                            type="email"
                            name="email"
                            value="<?= $datos["datos_alumno"]["email"] ?>"
                            pattern="[a-zA-Z0-9._%+\-]+@uaeh\.edu\.mx"
                            readonly
                        >
                    </div>

                    <div class="campo">
                        <label
                            class="formulario-datos__etiqueta"
                            for="usuario"
                        >
                            Usuario (*):
                        </label>
                        <input
                            class="formulario-datos__control formulario-datos__control_readonly"
                            type="text"
                            name="usuario"
                            value="<?= $datos["datos_alumno"]["usuario"] ?>"
                            readonly
                        >
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="contrasenia">Contraseña:</label>
                        <div class="formulario-datos__contenedor-contrasenia">
                            <input class="formulario-datos__control" type="password" name="contrasenia"
                                class="password-input">
                            <button type="button" id="mostrarClave" class="formulario-datos__boton-ojito"
                                data-mostrarClave><i class="fa fa-eye"></i></button>
                            <span
                                class="formulario-datos__mensaje-error"
                                data-mensaje-error
                            ></span>
                        </div>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="confirmar_contrasenia">Confirmar
                            contraseña:</label>
                        <div class="formulario-datos__contenedor-contrasenia">
                            <input class="formulario-datos__control" type="password" id="confirmar_contrasenia"
                                name="confirmar_contrasenia" class="password-input">
                            <button type="button" id="mostrarClave2" class="formulario-datos__boton-ojito"
                                data-mostrarClave><i class="fa fa-eye"></i></button>
                            <span
                                class="formulario-datos__mensaje-error"
                                data-mensaje-error
                            ></span>
                        </div>
                    </div>

                    <button class="formulario-datos__control formulario-datos__boton-submit" type="submit"
                        name="guardar">Guardar Cambios</button>
                </form>
            </div>
        </main>

        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
    <script src="<?= URL ?>src/public/js/pages/datos_alumno.js?v=1"></script>
</body>

</html>
