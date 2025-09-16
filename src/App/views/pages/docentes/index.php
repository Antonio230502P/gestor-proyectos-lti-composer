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
                                    <h2>Docentes</h2>
                                </div>
                                <button class="btn btn-success" id="btnagregar" data-agregarProfesor><i
                                        class="fa fa-plus-circle"></i> Agregar</button>
                                <div class="box-tools pull-right">
                                </div>
                            </div>

                            <div class="panel-body" id="listadoregistros">
                                <div class="table table-responsive">
                                    <table id="tblistado" class="tabla" data-tablaDocentes>
                                        <thead>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Opciones</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Grado</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">ApellidoPaterno</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">ApellidoMaterno</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Nombre</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center"
                                                style="text-align: center;">Número de empleado
                                            </th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Sexo</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Dirección</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Teléfono</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Email</th>
                                            <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Estado</th>
                                        </thead>
                                        <tbody>
                                            <?php foreach ($datos["profesores"] as $profesor) { ?>
                                                <tr class="tabla__fila-contenido">
                                                    <td class="tabla__celda">
                                                        <div class="tabla__contenedor-botones">
                                                            <button
                                                                class="btn btn-warning"
                                                                data-boton-editar-docente="<?= $profesor['id'] ?>">
                                                                <i class="fa fa-pencil"></i>
                                                            </button>
                                                            <?php if ($profesor["nivel_acceso"] != "I") { ?>
                                                                <button class="btn btn-danger"
                                                                    data-boton-desactivar-docente="<?= $profesor['id'] ?>">
                                                                    <i class="fa fa-close"></i>
                                                                </button>
                                                            <?php } else { ?>
                                                                <button
                                                                    class="btn btn-primary"
                                                                    data-boton-activar-docente="<?= $profesor['id'] ?>">
                                                                    <i class="fa fa-check"></i>
                                                                </button>
                                                            <?php } ?>
                                                        </div>
                                                    </td>
                                                    <td class="tabla__celda"><?= $profesor['grado'] ?></td>
                                                    <td class=" tabla__celda"><?= $profesor['apellido_paterno'] ?>
                                                    </td>
                                                    <td class="tabla__celda"><?= $profesor['apellido_materno'] ?></td>
                                                    <td class=" tabla__celda"><?= $profesor['nombre'] ?></td>
                                                    <td class="tabla__celda">
                                                        <div class="" style="text-align:center;">
                                                            <?= $profesor['numero_empleado'] ?>
                                                        </div>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?= $profesor['sexo'] == "H" ? "Hombre" : "Mujer" ?>
                                                    </td>
                                                    <td class="tabla__celda">
                                                        <?= $profesor['direccion'] ?? "Sin dirección" ?>
                                                    </td>
                                                    <td class="tabla__celda"><?= $profesor['telefono'] ?? "Sin teléfono" ?>
                                                    </td>
                                                    <td class="tabla__celda"><?= $profesor['email'] ?? "Sin email" ?></td>
                                                    <td class="tabla__celda">
                                                        <?php if ($profesor['nivel_acceso']) { ?>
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

                                <form class="formulario-datos" method="POST" data-formulario id="formulario"
                                    name="formulario" enctype="multipart/form-data" novalidate>
                                    <button class="btn btn-danger" data-boton-cancelar><i
                                            class="fa fa-arrow-circle-left"></i> Cancelar</button>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="numero_empleado">Número de
                                            empleado (*):</label>
                                        <input class="formulario-datos__control formulario-datos__control_readonly"
                                            type="text" id="numero_empleado" name="numero_empleado"" minlength=" 4"
                                            maxlength="5"><br>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for=" apellido_paterno">Apellido
                                            Paterno: (*)</label>
                                        <input class="formulario-datos__control" type="text" id="apellido_paterno"
                                            name="apellido_paterno"" required>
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
                                        <label class="formulario-datos__etiqueta" for=" nombre">Nombre(s): (*)</label>
                                        <input class="formulario-datos__control" type="text" id="nombre" name="nombre"
                                            required><br>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta">Sexo: (*):</label>
                                        <div class="contenedor-radiobuttons">
                                            <div class="contenedor-radiobuttons">
                                                <div class="botonEtiqueta">
                                                    <input type="radio" name="sexo" id="hombre" value="H">
                                                    <p class="contenedor-radiobuttons__etiqueta-radiobutton">Hombre</p>
                                                </div>
                                                <div class="botonEtiqueta">
                                                    <input type="radio" name="sexo" id="mujer" value="M">
                                                    <p class="contenedor-radiobuttons__etiqueta-radiobutton">Mujer</p>
                                                </div>
                                            </div>
                                        </div>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="grado">Grado académico:
                                            (*)</label>
                                        <select class="formulario-datos__control" name="grado" id="grado" disabled>
                                            <option value="" hidden disabled selected>Primero seleccione su sexo
                                            </option>
                                        </select>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta">Nivel de acceso: (*):</label>
                                        <div class="contenedor-radiobuttons">
                                            <div class="botonEtiqueta">
                                                <input type="radio" name="nivel_acceso" id="profesor" value="1" checked>
                                                <p class="contenedor-radiobuttons__etiqueta-radiobutton">Profesor
                                                </p>
                                            </div>
                                            <div class="botonEtiqueta">
                                                <input type="radio" name="nivel_acceso" id="administrador" value="3">
                                                <p class="contenedor-radiobuttons__etiqueta-radiobutton">
                                                    Administrador
                                                </p>
                                            </div>
                                        </div>
                                        <span class="formulario-datos__mensaje-error"></span>
                                    </div>

                                    <div class="campo">
                                        <label class="formulario-datos__etiqueta" for="direccion">Dirección:</label>
                                        <input class="formulario-datos__control" type="text" id="direccion"
                                            name="direccion" required>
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
                                        <input class="formulario-datos__control" type="email" id="email" name="email"
                                            required pattern="[a-zA-Z0-9._%+\-]+@uaeh\.edu\.mx">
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
                                        <button class="btn btn-danger" data-boton-cancelar
                                            style="width: 45%;"><i class="fa fa-arrow-circle-left"></i>
                                            Cancelar</button>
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
    <script src="<?= URL ?>src/public/js/pages/docentes.js?v=1"></script>
</body>

</html>
