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

                <form class="formulario-datos" data-formulario enctype="multipart/form-data" novalidate>
                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="numero_empleado">Número de empleado (*):</label>
                        <input class="formulario-datos__control formulario-datos__control_readonly" type="text"
                            id="numero_empleado" name="numero_empleado" value="<?= $datosDocente["numero_empleado"] ?>"
                            readonly>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="apellido_paterno">Apellido Paterno (*):</label>
                        <input class="formulario-datos__control" type="text" id="apellido_paterno"
                            name="apellido_paterno" value="<?= $datosDocente["apellido_paterno"] ?>" required><br>
                        <span class="formulario-datos__mensaje-error"></span>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="apellido_materno">Apellido Materno (*):</label>
                        <input class="formulario-datos__control" type="text" id="apellido_materno"
                            name="apellido_materno" value="<?= $datosDocente["apellido_materno"] ?>" required><br>
                        <span class="formulario-datos__mensaje-error"></span>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="nombre">Nombre(s) (*):</label>
                        <input class="formulario-datos__control" type="text" id="nombre" name="nombre"
                            value="<?= $datosDocente["nombre"] ?>" required><br>
                        <span class="formulario-datos__mensaje-error"></span>
                    </div>

                    <div class="campo">
                        <p class="formulario-datos__etiqueta">Sexo (*):</p>
                        <div class="contenedor-radiobuttons">
                            <div class="botonEtiqueta">
                                <input type="radio" name="sexo" id="hombre" value="H" <?= $datosDocente["sexo"] == "H" ? "checked" : "" ?>>
                                <label for="hombre" class="contenedor-radiobuttons__etiqueta-radiobutton">Hombre</label>
                            </div>
                            <div class="botonEtiqueta">
                                <input type="radio" name="sexo" id="mujer" value="M" <?= $datosDocente["sexo"] == "M" ? "checked" : "" ?>>
                                <label for="mujer" class="contenedor-radiobuttons__etiqueta-radiobutton">Mujer</label>
                            </div>
                        </div>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="grado">Grado académico (*):</label>
                        <select class="formulario-datos__control" name="grado" id="grado">
                            <?php if ($datosDocente["sexo"] === "H") { ?>
                                <option value="Lic." <?= $datosDocente["grado"] == "Lic." ? "selected" : "" ?>>Licenciado</option>
                                <option value="Ing." <?= $datosDocente["grado"] == "Ing." ? "selected" : "" ?>>Ingeniero</option>
                                <option value="Mtro." <?= $datosDocente["grado"] == "Mtro." ? "selected" : "" ?>>Maestro</option>
                                <option value="Dr." <?= $datosDocente["grado"] == "Dr." ? "selected" : "" ?>>Doctor</option>
                            <?php } elseif ($datosDocente["sexo"] === "M") { ?>
                                <option value="Lic." <?= $datosDocente["grado"] == "Lic." ? "selected" : "" ?>>Licenciada</option>
                                <option value="Ing." <?= $datosDocente["grado"] == "Ing." ? "selected" : "" ?>>Ingeniera</option>
                                <option value="Mtra." <?= $datosDocente["grado"] == "Mtra." ? "selected" : "" ?>>Maestra</option>
                                <option value="Dra." <?= $datosDocente["grado"] == "Dra." ? "selected" : "" ?>>Doctora</option>
                            <?php } ?>
                        </select>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="direccion">Dirección (*):</label>
                        <input class="formulario-datos__control" type="text" id="direccion" name="direccion"
                            value="<?= $datosDocente["direccion"] ?>" required><br>
                        <span class="formulario-datos__mensaje-error"></span>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="telefono">Teléfono (*):</label>
                        <input class="formulario-datos__control" type="text" id="telefono" name="telefono"
                            value="<?= $datosDocente["telefono"] ?>"
                            placeholder="Ingrese su número celular a 10 digitos" required minlength="10"
                            maxlength="10"><br>
                        <span class="formulario-datos__mensaje-error"></span>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="email">Correo institucional (*):</label>
                        <input class="formulario-datos__control" type="email" id="email" name="email"
                            value="<?= $datosDocente["email"] ?>" required
                            pattern="[a-zA-Z0-9._%+\-]+@uaeh\.edu\.mx"><br>
                        <span class="formulario-datos__mensaje-error"></span>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="usuario">Usuario (*):</label>
                        <input class="formulario-datos__control formulario-datos__control_readonly" type="text"
                            id="usuario" name="usuario" value="<?= $datosDocente["usuario"] ?>" required readonly><br>
                        <span class="formulario-datos__mensaje-error"></span>
                    </div>

                    <div class="campo">
                        <label class="formulario-datos__etiqueta" for="contrasenia">Contraseña:</label>
                        <div class="formulario-datos__contenedor-contrasenia">
                            <input class="formulario-datos__control" type="password" id="contrasenia" name="contrasenia"
                                class="password-input">
                            <button type="button" id="mostrarClave" class="formulario-datos__boton-ojito"
                                data-mostrarClave><i class="fa fa-eye"></i></button>
                            <span class="formulario-datos__mensaje-error"></span>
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
                            <span class="formulario-datos__mensaje-error"></span>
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
    <script src="<?= URL ?>src/public/js/pages/datos_profesor.js?v=1"></script>
</body>

</html>
