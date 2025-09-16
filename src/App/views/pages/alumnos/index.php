<?php require_once __DIR__ . "/../../partials/head.php" ?>

<style>
    .dt-search {
        display: block;
    }
</style>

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
                                    <h2>Alumnos</h2>
                                </div>
                                <button class="btn btn-success" id="btnagregar" data-agregarAlumno>
                                    <i class="fa fa-plus-circle"></i> Agregar
                                </button>
                            </div>

                            <div class="panel-body" id="listadoregistros">
                                <div class="table table-responsive">
                                    <table id="tblistado" class="tabla" data-tablaAlumnos>
                                        <thead>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Opciones</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Semestre</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Apellido Paterno</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Apellido Materno</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Nombre</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">No. de cuenta</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Sexo</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Generación</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Telefono</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Email</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Estado</th>
                                        </thead>
                                        <tbody>
                                            <?php foreach ($datos["alumnos"] as $alumno) { ?>
                                                <tr class="tabla__fila-contenido">
                                                    <td class="tabla__celda">
                                                        <div class="tabla__contenedor-botones">
                                                            <button
                                                                class="btn btn-warning"
                                                                data-boton-editar-alumno="<?= $alumno['id'] ?>"
                                                            >
                                                                <i class="fa fa-pencil"></i>
                                                            </button>
                                                            <?php if ($alumno["nivel_acceso"] === "I") { ?>
                                                                <button
                                                                    class="btn btn-primary"
                                                                    data-boton-activar-alumno="<?= $alumno['id'] ?>"
                                                                >
                                                                    <i class="fa fa-check"></i>
                                                                </button>
                                                            <?php } else { ?>
                                                                <button
                                                                    class="btn btn-danger"
                                                                    data-boton-desactivar-alumno="<?= $alumno['id'] ?>"
                                                                >
                                                                    <i class="fa fa-close"></i>
                                                                </button>
                                                            <?php } ?>
                                                        </div>
                                                    </td>
                                                    <td class="tabla__celda"><?= $alumno['semestre'] ?></td>
                                                    <td class="tabla__celda"><?= $alumno['apellido_paterno'] ?></td>
                                                    <td class="tabla__celda"><?= $alumno['apellido_materno'] ?></td>
                                                    <td class="tabla__celda"><?= $alumno['nombre'] ?></td>
                                                    <td class="tabla__celda">
                                                        <div class="" style="text-align:center;">
                                                            <?= $alumno['numero_cuenta'] ?>
                                                        </div>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?= $alumno['sexo'] == "H" ? "Hombre" : "Mujer" ?>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?= $alumno['generacion'] ?>
                                                    </td>
                                                    <td class="tabla__celda"><?= $alumno['telefono'] ?? "Sin teléfono" ?></td>
                                                    <td class="tabla__celda"><?= $alumno['email'] ?? "Sin email" ?></td>
                                                    <td class="tabla__celda">
                                                        <?php if ($alumno['nivel_acceso']) { ?>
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

                                <form class="formulario-datos"
                                    method="POST"
                                    id="formulario"
                                    name="formulario"
                                    enctype="multipart/form-data"
                                    data-formulario novalidate>

                                    <button class="btn btn-danger"
                                        data-boton-cancelar
                                        type="button">
                                        <i class="fa fa-arrow-circle-left"></i> Cancelar
                                    </button>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="numero_cuenta">
                                            Número de cuenta (*):
                                        </label>
                                        <input class="formulario-datos__control formulario-datos__control_readonly"
                                            type="text"
                                            id="numero_cuenta"
                                            name="numero_cuenta"
                                            minlength="6"
                                            maxlength="6">
                                        <br>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="apellido_paterno">Apellido Paterno: (*)</label>
                                        <input class="formulario-datos__control"
                                            id="apellido_paterno"
                                            type="text"
                                            name="apellido_paterno"
                                            required>
                                        <span class=" formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for=" apellido_paterno">Apellido
                                            Materno: (*)</label>
                                        <input class="formulario-datos__control" type="text" id="apellido_materno"
                                            name="apellido_materno"" required>
                                            <span class=" formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="nombre">Nombre(s): (*)</label>
                                        <input class="formulario-datos__control" type="text" id="nombre" name="nombre"
                                            required>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <p class="formulario-datos__etiqueta">Sexo: (*):</p>
                                        <div class="contenedor-radiobuttons">
                                            <div class="contenedor-radiobuttons">
                                                <div class="botonEtiqueta">
                                                    <input type="radio" name="sexo" id="hombre" value="H">
                                                    <label for="hombre" class="contenedor-radiobuttons__etiqueta-radiobutton">Hombre</label>
                                                </div>
                                                <div class="botonEtiqueta">
                                                    <input type="radio" name="sexo" id="mujer" value="M">
                                                    <label for="mujer" class="contenedor-radiobuttons__etiqueta-radiobutton">Mujer</label>
                                                </div>
                                            </div>
                                        </div>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="semestre">Semestre:
                                            (*)</label>
                                        <select class="formulario-datos__control" name="semestre" id="semestre">
                                            <?php for($i = 5; $i <= 9; $i++) { ?>
                                                <option value="<?= $i ?>"><?= $i ?>º</option>
                                            <?php } ?>
                                            <option value="e">Egresado</option>
                                        </select>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="generacion">Generación:
                                            (*)</label>
                                        <select class="formulario-datos__control" name="generacion" id="generacion">
                                            <option value="" selected hidden disabled>Seleccione la generación</option>
                                            <?php foreach ($datos["generaciones"] as $generacion) { ?>
                                                <option value="<?= $generacion ?>"><?= $generacion ?></option>
                                            <?php } ?>
                                        </select>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <p class="formulario-datos__etiqueta">Estatus académico: (*):</p>
                                        <div class="contenedor-radiobuttons">
                                            <div class="botonEtiqueta">
                                                <input type="radio" name="estatus_academico" id="regular" value="1" checked>
                                                <label for="regular" class="contenedor-radiobuttons__etiqueta-radiobutton">Regular
                                                </label>
                                            </div>
                                            <div class="botonEtiqueta">
                                                <input type="radio" name="estatus_academico" id="irregular" value="0">
                                                <label for="irregular" class="contenedor-radiobuttons__etiqueta-radiobutton">
                                                    Irregular
                                                </label>
                                            </div>
                                        </div>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <p class="formulario-datos__etiqueta">Nivel de acceso: (*):</p>
                                        <div class="contenedor-radiobuttons">
                                            <div class="botonEtiqueta">
                                                <input type="radio" name="nivel_acceso" id="alumno" value="A" checked>
                                                <label for="alumno" class="contenedor-radiobuttons__etiqueta-radiobutton">Alumno
                                                </label>
                                            </div>
                                            <div class="botonEtiqueta">
                                                <input type="radio" name="nivel_acceso" id="administrador" value="AA">
                                                <label for="administrador" class="contenedor-radiobuttons__etiqueta-radiobutton">
                                                    Administrador
                                                </label>
                                            </div>
                                        </div>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="telefono">Teléfono:</label>
                                        <input class="formulario-datos__control" type="text" id="telefono"
                                            name="telefono" placeholder="Ingrese su número celular a 10 digitos"
                                            maxlength="10" minlength="10" required>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="email">Correo
                                            institucional:</label>
                                        <input class="formulario-datos__control formulario-datos__control_readonly" type="email" id="email" name="email"
                                            required pattern="[a-zA-Z0-9._%+\-]+@uaeh\.edu\.mx" readonly>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="usuario">Usuario: (*)</label>
                                        <input class="formulario-datos__control" type="text" id="usuario" name="usuario"
                                            required><br>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="contrasenia"
                                            data-etiquetaContrasenia>Contraseña: (*)</label>
                                        <div class="formulario-datos__contenedor-contrasenia">
                                            <input class="formulario-datos__control" type="password" id="contrasenia"
                                                name="contrasenia" class="password-input">
                                            <button type="button" id="mostrarClave"
                                                class="formulario-datos__boton-ojito" data-mostrarClave><i
                                                    class="fa fa-eye"></i></button>
                                            <span class="formulario-datos__mensaje-error"></span>
                                        </div>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="confirmar_contrasenia"
                                            data-etiquetaConfirmar>Confirmar contraseña
                                            (*):</label>
                                        <div class="formulario-datos__contenedor-contrasenia">
                                            <input class="formulario-datos__control" type="password"
                                                id="confirmar_contrasenia" name="confirmar_contrasenia"
                                                class="password-input">
                                            <button type="button" id="mostrarClave2"
                                                class="formulario-datos__boton-ojito" data-mostrarClave><i
                                                    class="fa fa-eye"></i></button>
                                            <span class="error-validaciones"></span>
                                        </div>
                                    </div>

                                    <div class="contenedor-botones">
                                        <button
                                            class="btn btn-danger"
                                            data-boton-cancelar
                                            style="width: 45%;"
                                        >
                                            <i class="fa fa-arrow-circle-left"></i>
                                            Cancelar
                                        </button>
                                        <button class="btn btn-success" type="submit" name="guardar"
                                            style="width: 45%;"><i class="fa fa-save"></i>
                                            Guardar
                                            Cambios</button>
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
    <script src="<?= URL ?>src/public/js/pages/alumnos.js?v=1"></script>
</body>

</html>
