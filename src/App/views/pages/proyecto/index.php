<?php require_once __DIR__ . "/../../partials/head.php" ?>

<body class="hold-transition skin-blue sidebar-mini sidebar-collapse">
    <div class="wrapper">
        <?php require_once __DIR__ . "/../../partials/header.php" ?>
        <?php require_once __DIR__ . "/../../partials/menu.php" ?>

        <input type="hidden" data-mostrarResultadosVotacion value="<?= $datos["informacion_proyecto"]["mostrar_resultados_votacion"] ?>">
        <input type="hidden" data-semestre value="<?= $datos["informacion_proyecto"]["semestre"] ?>">

        <main class="main-footer">
            <!-- Sección de los detalles del proyecto -->
            <section class="seccion">
                <div class="contenedor-titulo_centrado">
                    <h2>Detalles del Proyecto</h2>
                </div>
                <div class="dashboard-container table-responsive">
                    <table id="proyectosRegistrados" data-tablaDetallesProyecto class="tabla">
                        <thead>
                            <tr>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Nombre</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Alumno(s)</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Semestre</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Director</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Codirector</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Sinodal 1</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Sinodal 2</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Código QR</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="tabla__fila-contenido">
                                <td class="tabla__celda"><?= $datos["informacion_proyecto"]['nombre_proyecto']; ?></td>
                                <td class="tabla__celda" data-nombreEstudiante
                                    data-nombreAlumno1="<?= $datos["informacion_proyecto"]['alumno_1'] ?>"
                                    data-nombreAlumno2="<?= $datos["informacion_proyecto"]['alumno_2'] ?>"
                                    data-correoAlumno1="<?= $datos["informacion_proyecto"]["email_alumno_1"] ?>"
                                    data-correoAlumno2="<?= $datos["informacion_proyecto"]["email_alumno_2"] ?>">
                                    <?= $datos["informacion_proyecto"]['alumno_1'] . ($datos["informacion_proyecto"]['alumno_2'] !== null ? (", " . $datos["informacion_proyecto"]['alumno_2']) : "") ?>
                                </td>
                                <td class="tabla__celda">
                                    <div style="text-align: center;"><?= $datos["informacion_proyecto"]['semestre']; ?></div>
                                </td>
                                <td data-correoDirector="<?= $datos["informacion_proyecto"]["email_director"] ?>"
                                    data-nombreDirector="<?= $datos["informacion_proyecto"]['director'] ?>">
                                    <?= $datos["informacion_proyecto"]['director'] === null ? "Sin director" : $datos["informacion_proyecto"]['director'] ?>
                                </td>
                                <td data-correoDirector="<?= $datos["informacion_proyecto"]["email_codirector"] ?>"
                                    data-nombreDirector="<?= $datos["informacion_proyecto"]['codirector'] ?>">
                                    <?= $datos["informacion_proyecto"]['codirector'] === null ? "Sin codirector" : $datos["informacion_proyecto"]['codirector'] ?>
                                </td>
                                <td class="tabla__celda"
                                    data-correoSinodal1="<?= $datos["informacion_proyecto"]["email_sinodal_1"] ?>"
                                    data-nombreSinodal1="<?= $datos["informacion_proyecto"]['sinodal_1'] ?>">
                                    <?= $datos["informacion_proyecto"]['sinodal_1'] === null ? "Sin sinodal 1" : $datos["informacion_proyecto"]['sinodal_1'] ?>
                                </td>
                                <td class="tabla__celda"
                                    data-correoSinodal2="<?= $datos["informacion_proyecto"]["email_sinodal_2"] ?>"
                                    data-nombreSinodal2="<?= $datos["informacion_proyecto"]['sinodal_2'] ?>">
                                    <?= $datos["informacion_proyecto"]['sinodal_2'] === null ? "Sin sinodal 2" : $datos["informacion_proyecto"]['sinodal_2'] ?>
                                </td>
                                <td class="tabla__celda"><img data-qr="<?= $_GET["id"] ?>" alt="QR Code"></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="contenedor-edicion-objetivos">
                    <h2>Objetivo general</h2>
                    <?php if ($datos["cargo"] == "Director") { ?>
                        <button class="btn btn-warning" data-btnEditarObjetivoGeneral><i
                                class="fa-solid fa-pencil"></i></button>
                    <?php } ?>
                </div>
                <p data-objetivoGeneral><?= $datos["informacion_proyecto"]["objetivo_general"] ?? "Aún no se ha definido el objetivo general." . (isset($_SESSION["numero_cuenta"]) ? " Acérquese con su director para que lo registre en el sistema" : "") ?>
                </p>

                <div class="contenedor-edicion-objetivos">
                    <h2>Objetivos específicos</h2>
                    <?php if ($datos["cargo"] == "Director") { ?>
                        <button class="btn btn-warning" data-btnEditarObjetivosEspecificos><i
                                class="fa-solid fa-pencil"></i></button>
                    <?php } ?>
                </div>
                <p data-objetivosEspecificos><?= $datos["informacion_proyecto"]["objetivos_especificos"] ?></p>
            </section>

            <!-- Sección para aprobar los proyectos -->
            <?php if ($datos["informacion_proyecto"]["semestre"] == "5") { ?>
                <input type="hidden" data-mostrarResultadosVotacion
                    value="<?= $datos["informacion_proyecto"]["mostrar_resultados_votacion"] ?>">
                <?php if ($_SESSION["nivel_acceso"] === "3" || $_SESSION["nivel_acceso"] === "4") { ?>

                    <button class="btn btn-success"
                        style="display: <?= $datos["informacion_proyecto"]["mostrar_resultados_votacion"] == '0' ? 'inline-block' : 'none' ?>"
                        data-btnHabilitar>
                        <i class="fa-regular fa-circle-check"></i> Habilitar los resultados de la
                        ción
                    </button>
                    <button class="btn btn-danger"
                        style="display: <?= $datos["informacion_proyecto"]["mostrar_resultados_votacion"] == '1' ? 'inline-block' : 'none' ?>"
                        data-btnDeshabilitar>
                        <i class="fa-solid fa-ban"></i> Deshabilitar los resultados de la votación
                    </button>

                <?php } ?>

                <section class="seccion">
                    <h2>Aprobación del proyecto</h2>

                    <p>Los resultados de la votación se determinarán por mayoría. Si hay un mayor número de votos
                        aprobatorios (ya sea aprobado con o sin observaciones) el proyecto se aprueba, por el contrario, si
                        hay un mayor número de votos no aprobatorios, el proyecto se rechaza. En caso de empate, se tendrá
                        que determinar si el proyecto se rechaza o se replantea.</p>

                    <div class="contenedor-botones">
                        <button id="btnVotar" class="btn btn-success boton<?= !isset($_SESSION["numero_empleado"]) || $yaVoto ? $datos["PROPIEDAD_OCULTO"] : "" ?>" data-btnNuevoVoto>
                            <i class="fa fa-plus-circle"></i> Votar
                        </button>
                        <button id="btnVotar" class="btn btn-warning boton<?= !isset($_SESSION["numero_empleado"]) || $yaVoto ? $datos["PROPIEDAD_OCULTO"] : "" ?>" data-btnEditarVoto>
                            <i class="fa-solid fa-pencil"></i> Editar voto
                        </button>
                        <?php if (($_SESSION["nivel_acceso"] == "AA" || $_SESSION["nivel_acceso"] == "PA") && $datos["informacion_proyecto"]["mostrar_resultados_votacion"] == "1") { ?>
                            <button id="btnReiniciar" class="btn btn-info boton" data-btnReiniciarVotacion <?= (int) $datos["resultados_votacion"]["cantidad_votos_aprobatorios"] == 0 && (int) $datos["resultados_votacion"]["cantidad_votos_no_aprobatorios"] == 0 ? "disabled" : "" ?>><i
                                    class="fa-solid fa-arrow-rotate-left"></i> Reiniciar votación</button>
                        <?php } ?>
                    </div>
                    <input type="hidden" data-numeroEmpleado value="<?= $_SESSION["numero_empleado"] ?? "" ?>">

                    <div class="contenedor-grafica">
                        <h3>Resultados de la votación</h3>
                        <?php if ($datos["informacion_proyecto"]["mostrar_resultados_votacion"] == "1") {
                            if ((int) $datos["resultados_votacion"]["cantidad_votos_aprobatorios"] > (int) $datos["resultados_votacion"]["cantidad_votos_no_aprobatorios"]) { ?>
                                <span data-resultadoVotacion class="label bg-green"
                                    style="font-size: 15px; margin: 10px 0;">Proyecto aprobado</span>
                            <?php } elseif ((int) $datos["resultados_votacion"]["cantidad_votos_aprobatorios"] < (int) $datos["resultados_votacion"]["cantidad_votos_no_aprobatorios"]) { ?>
                                <span data-resultadoVotacion class="label bg-red" style="font-size: 15px; margin: 10px 0;">Proyecto
                                    rechazado</span>
                            <?php } else { ?>
                                <span data-resultadoVotacion class="label bg-gray" style="font-size: 15px; margin: 10px 0;">Empate
                                    de votos</span>
                            <?php }
                        } else { ?>
                            <span data-resultadoVotacion class="label bg-gray" style="font-size: 15px; margin: 10px 0;">Aún no pueden visualizarse los resultados</span>
                        <?php } ?>
                        <canvas class="contenedor-grafica__grafica" data-graficaVotos></canvas>
                    </div>

                    <div class="table table-responsive">
                        <table class="tabla" data-tablaVotosAprobacion>
                            <thead>
                                <tr>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Docente</th>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Voto</th>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Razones</th>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Fecha</th>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Hora</th>
                                </tr>
                            </thead>
                            <tbody data-contenidoTablaAprobaciones>
                                <?php if ($datos["informacion_proyecto"]["mostrar_resultados_votacion"]) {
                                    foreach ($datos["votos_proyecto"] as $voto) { ?>
                                        <tr class="tabla__fila-contenido">
                                            <td class="tabla__celda"><?= $voto["profesor"] ?></td>
                                            <td class="tabla__celda">
                                                <?= $voto["voto"] ?>
                                            </td>
                                            <td class="tabla__celda">
                                                <?= empty($voto["razones"]) ? "Sin observaciones" : $voto["razones"] ?>
                                            </td>
                                            <td class="tabla__celda"><?= $voto["fecha"] ?></td>
                                            <td class="tabla__celda"><?= $voto["hora"] ?></td>
                                        </tr>
                                    <?php }
                                } else if(isset($_SESSION["numero_empleado"])) { ?>
                                    <tr class="tabla__fila-contenido">
                                        <td class="tabla__celda"><?= $datos["voto_docente"]["profesor"] ?></td>
                                        <td class="tabla__celda">
                                            <?= $datos["voto_docente"]["voto"] ?>
                                        </td>
                                        <td class="tabla__celda">
                                            <?= empty($datos["voto_docente"]["razones"]) ? "Sin observaciones" : $datos["voto_docente"]["razones"] ?>
                                        </td>
                                        <td class="tabla__celda"><?= $datos["voto_docente"]["fecha"] ?></td>
                                        <td class="tabla__celda"><?= $datos["voto_docente"]["hora"] ?></td>
                                    </tr>
                                <?php } ?>
                            </tbody>
                        </table>
                    </div>
                </section>
            <?php } ?>

            <!-- Seccion para hacer el seguimiento de la documentación -->
            <?php if ($datos["rol_usuario"] != "Sin rol") { ?>
                <section class="seccion">
                    <h2>Seguimiento de la documentación (Tesis)</h2>
                    <?php if ($datos["informacion_proyecto"]["enlace_tesis"] === null || empty($datos["informacion_proyecto"]["enlace_tesis"])) { ?>
                        <?php if ($_SESSION["nivel_acceso"] === "2" || $_SESSION["nivel_acceso"] === "4") { ?>
                            <button id="btnEditarEnlace" class="btn btn-success boton" data-btnEditarEnlace
                                <?= isset($_SESSION["numero_empleado"]) ? $datos["PROPIEDAD_HIDDEN"] : "" ?>><i
                                    class="fa-solid fa-link"></i>
                                Agregar enlace</button><br>
                        <?php } ?>
                        <div data-contenedorEnlaceTesis>
                            <p class="formulario-datos__etiqueta">Enlace al documento: </p>
                            <p style="display: inline-block;">Sin enlace</p>
                        </div>
                    <?php } else { ?>
                        <button id="btnEditarEnlace" class="btn btn-warning boton" data-btnEditarEnlace
                            <?= isset($_SESSION["numero_empleado"]) ? $datos["PROPIEDAD_HIDDEN"] : "" ?>><i
                                class="fa-solid fa-link"></i>
                            Editar enlace</button><br>
                        <div data-contenedorEnlaceTesis>
                            <a href="<?= $datos["informacion_proyecto"]["enlace_tesis"] ?>" data-enlaceTesis target="_blank">
                                <p class="formulario-datos__etiqueta">Enlace al documento: </p>
                                <?= $datos["informacion_proyecto"]["enlace_tesis"] ?>
                            </a>
                        </div>
                        <br>
                    <?php } ?>
                    <p><strong>NOTA: </strong><?= isset($_SESSION["numero_cuenta"]) ? "Antes de enviar un apartado a revisión, rectifica que dicho apartado no supere el 25% de plagio ni el 25% de contenido redactado por IA, de lo contrario en automático se rechazará el avance. Puedes verificar lo anterior con el <a href='https://www.duplichecker.com/es' target='_blank'>detector de plagio</a> y con el <a href='https://www.zerogpt.com/' target='_blank'>detector de IA</a>" : "Antes de aprobar un apartado, verifiqué que este no supere el 25% de plagio ni el 25% de contenido redactado por IA, de lo contrario se deberá rechazar el avance. Puede verificar lo anterior con el <a href='https://www.duplichecker.com/es' target='_blank'>detector de plagio</a> y con el <a href='https://www.zerogpt.com/' target='_blank'>detector de IA</a>" ?> </p>

                    <input type="hidden" data-numeroEmpleado value="<?= $_SESSION["numero_empleado"] ?? "" ?>">

                    <ul class="tarjetas">
                        <li class="tarjetas_tarjeta">
                            <h3 class="tarjetas__titulo">Pendientes</h3>
                            <div class="table table-responsive tarjetas__actividades">
                                <table class="table table-striped table-hover">
                                    <thead>
                                        <tr>
                                            <th class="tarjetas__encabezado-actividad">Actividad</th>
                                            <?php if ($datos["rol_usuario"] == "alumno") { ?>
                                                <th class="tarjetas__encabezado-boton">Mover</th>
                                            <?php } ?>
                                        </tr>
                                    </thead>
                                    <tbody data-actividadesPendientes>
                                        <?php foreach ($datos["actividades_pendientes"] as $actividad) { ?>
                                            <tr>
                                                <td class="tarjetas__actividad"
                                                    data-id_seguimiento=<?= $actividad["id"] ?>><?= $actividad["apartado_tesis"] ?></td>
                                                <?php if ($datos["rol_usuario"] == "alumno") { ?>
                                                    <td class="tarjetas__celda-boton"><button class="btn btn-success"
                                                            data-btnMoverEnCurso <?= (count($datos["actividades_en_curso"]) > 0 || empty($datos["informacion_proyecto"]["enlace_tesis"])) ? "disabled" : "" ?>><i
                                                                class="fa-solid fa-arrow-right"></i></button></td>
                                                <?php } ?>
                                            </tr>
                                        <?php } ?>
                                    </tbody>
                                </table>
                            </div>
                        </li>
                        <li class="tarjetas_tarjeta">
                            <h3 class="tarjetas__titulo">En curso</h3>
                            <div class="table table-responsive tarjetas__actividades">
                                <table class="table table-striped table-hover">
                                    <thead>
                                        <tr>
                                            <th class="tarjetas__encabezado-actividad">Actividad</th>
                                            <?php if ($datos["rol_usuario"] == "alumno") { ?>
                                                <th class="tarjetas__encabezado-boton">Cancelar</th>
                                                <th class="tarjetas__encabezado-boton">Mover</th>
                                            <?php } ?>
                                        </tr>
                                    </thead>
                                    <tbody data-actividadesEnCurso>
                                        <?php foreach ($datos["actividades_en_curso"] as $actividad) { ?>
                                            <tr>
                                                <td class="tarjetas__actividad"
                                                    data-id_seguimiento=<?= $actividad["id_seguimiento"] ?>><?= $actividad["apartado"] ?></td>
                                                <?php if ($datos["rol_usuario"] == "alumno") { ?>
                                                    <td class="tarjetas__celda-boton"><button data-btnCancelarActividad
                                                            class="btn btn-danger"><i class="fa-solid fa-ban"></i></button></td>
                                                    <td class="tarjetas__celda-boton"><button class="btn btn-success"
                                                            data-btnMoverARevision><i class="fa-solid fa-arrow-right"></i></button>
                                                    </td>
                                                <?php } ?>
                                            </tr>
                                        <?php } ?>
                                    </tbody>
                                </table>
                            </div>
                        </li>
                        <li class="tarjetas_tarjeta">
                            <h3 class="tarjetas__titulo">En revisión</h3>
                            <div class="table table-responsive tarjetas__actividades">
                                <table class="table table-striped table-hover">
                                    <thead>
                                        <tr>
                                            <th class="tarjetas__encabezado-actividad">Actividad</th>
                                            <?php if ($datos["rol_usuario"] == "docente") { ?>
                                                <th class="tarjetas__encabezado-boton">Aceptar</th>
                                                <th class="tarjetas__encabezado-boton">Rechazar</th>
                                            <?php } ?>
                                        </tr>
                                    </thead>
                                    <tbody data-actividadesEnRevision>
                                        <?php foreach ($datos["actividades_en_revision"] as $actividad) { ?>
                                            <tr>
                                                <td class="tarjetas__actividad"
                                                    data-id_seguimiento=<?= $actividad["id_seguimiento"] ?>><?= $actividad["apartado"] ?></td>
                                                <?php if ($datos["rol_usuario"] == "docente") { ?>
                                                    <td class="tarjetas__celda-boton"><button class="btn btn-success"
                                                            data-btnAprobarAvance><i class="fa-solid fa-check"></i></button>
                                                    </td>
                                                    <td class="tarjetas__celda-boton"><button class="btn btn-danger"
                                                            data-btnRechazarAvance><i class="fa-solid fa-xmark"></i></button>
                                                    </td>
                                                <?php } ?>
                                            </tr>
                                        <?php } ?>
                                    </tbody>
                                </table>
                            </div>
                        </li>
                        <li class="tarjetas_tarjeta">
                            <h3 class="tarjetas__titulo">Aprobación pendiente</h3>
                            <div class="table table-responsive tarjetas__actividades">
                                <table class="table table-striped table-hover">
                                    <thead>
                                        <tr>
                                            <th class="tarjetas__encabezado-actividad">Actividad</th>
                                            <th class="tarjetas__encabezado-boton">Dir</th>
                                            <th class="tarjetas__encabezado-boton">Sin1</th>
                                            <th class="tarjetas__encabezado-boton">Sin2</th>
                                        </tr>
                                    </thead>
                                    <tbody data-actividadesAprobacionPendiente>
                                        <?php foreach ($datos["actividades_con_validacion_pendiente"] as $actividad) { ?>
                                            <tr>
                                                <td class="tarjetas__actividad"
                                                    data-id_seguimiento=<?= $actividad["apartado_numero"] ?>><?= $actividad["apartado_texto"] ?></td>
                                                <td class="tarjetas__celda-boton">
                                                    <?php switch ($actividad["veredicto_director"]) {
                                                        case "1": ?>
                                                            <i class="fa-solid fa-circle-check" style="color: #04a702;"></i>
                                                        <?php break;
                                                        case "2": ?>
                                                            <i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>
                                                        <?php
                                                            break;
                                                        default: ?>
                                                            <i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>
                                                    <?php
                                                            break;
                                                    } ?>
                                                </td>
                                                <td class="tarjetas__celda-boton">
                                                    <?php switch ($actividad["veredicto_sinodal1"]) {
                                                        case "1": ?>
                                                            <i class="fa-solid fa-circle-check" style="color: #04a702;"></i>
                                                        <?php break;
                                                        case "2": ?>
                                                            <i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>
                                                        <?php
                                                            break;
                                                        default: ?>
                                                            <i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>
                                                    <?php
                                                            break;
                                                    } ?>
                                                </td>
                                                <td class="tarjetas__celda-boton">
                                                    <?php switch ($actividad["veredicto_sinodal2"]) {
                                                        case "1": ?>
                                                            <i class="fa-solid fa-circle-check" style="color: #04a702;"></i>
                                                        <?php break;
                                                        case "2": ?>
                                                            <i class="fa-solid fa-circle-xmark" style="color: #990a0a;"></i>
                                                        <?php
                                                            break;
                                                        default: ?>
                                                            <i class="fa-regular fa-hourglass-half" style="color: #FFD43B;"></i>
                                                    <?php
                                                            break;
                                                    } ?>
                                                </td>
                                            </tr>
                                        <?php } ?>
                                    </tbody>
                                </table>
                            </div>
                        </li>
                        <li class="tarjetas_tarjeta">
                            <h3 class="tarjetas__titulo">Aprobadas</h3>
                            <div class="table table-responsive tarjetas__actividades">
                                <table class="table table-striped table-hover">
                                    <thead>
                                        <tr>
                                            <th class="tarjetas__encabezado-actividad">Actividad</th>
                                        </tr>
                                    </thead>
                                    <tbody data-actividadesAprobadas>
                                        <?php foreach ($datos["actividades_aprobadas"] as $actividad) { ?>
                                            <tr>
                                                <td class="tarjetas__actividad"
                                                    data-id_seguimiento=<?= $actividad["id_seguimiento"] ?>><?= $actividad["apartado"] ?></td>
                                            </tr>
                                        <?php } ?>
                                    </tbody>
                                </table>
                            </div>
                        </li>
                    </ul>
                </section>

                <!-- Seccion para hacer el seguimiento del producto -->
                <section class="seccion">
                    <h2>Seguimiento del producto (hardware o software)</h2>

                    <button id="btnNuevaRevision" class="btn btn-success boton<?= !isset($_SESSION["numero_empleado"]) ? $datos["PROPIEDAD_OCULTO"] : "" ?>" data-btnNuevaValidacion>
                        <iclass="fa fa-plus-circle"></i>Nueva revisión
                    </button>
                    <input type="hidden" data-numeroEmpleado value="<?= $_SESSION["numero_empleado"] ?? "" ?>">
                    <div class="table table-responsive">
                        <table class="tabla" data-tablaSeguimientoProyecto>
                            <thead>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Realizada por</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Recomendaciones</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Fecha</th>
                                <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Hora</th>
                            </thead>
                            <tbody data-contenidoTablaValidaciones>
                                <?php foreach ($datos["seguimiento_proyecto"] as $seguimiento) { ?>
                                    <tr class="tabla__fila-contenido">
                                        <td class="tabla__celda"><?= $seguimiento["profesor"] ?></td>
                                        <td class="tabla__celda"><?= $seguimiento["revision"] ?></td>
                                        <td class="tabla__celda"><?= $seguimiento["fecha"] ?></td>
                                        <td class="tabla__celda"><?= $seguimiento["hora"] ?></td>
                                    </tr>
                                <?php } ?>
                            </tbody>
                        </table>
                    </div>
                </section>
            <?php } ?>

            <!-- Sección para las evaluaciones semestrales -->
            <section class="seccion">
                <h2>Evaluaciones</h2>
                <button data-btnNuevaEvaluacion
                    class="btn btn-success boton <?= $datos["rol_usuario"] != "docente" ? "boton_oculto" : "" ?>" <?= $datos["ya_califico"] ? "disabled" : "" ?>>
                    <i class="fas fa-clipboard-check"></i> Comenzar evaluación semestral
                </button>

                <div class="table table-responsive">
                    <?php if (isset($_SESSION["id_alumno"]) || (isset($_SESSION["id_profesor"]) && $datos["cargo"] == "SIN CARGO")) { ?>
                        <!-- Tabla de evaluaciones para los alumnos -->
                        <table class="tabla" data-tablaEvaluacionesProyecto>
                            <thead>
                                <tr>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Semestre</th>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Calificación
                                        final
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php for ($i = 5; $i <= intval($datos["informacion_proyecto"]["semestre"]); $i++) { ?>
                                    <tr class="tabla__fila-contenido">
                                        <td class="tabla__celda"><?= $i ?>º</td>
                                        <td class="tabla__celda">
                                            <?= $datos["evaluaciones_proyecto"][$i - 5]["calificacion_general"] == "" ? "No hay ninguna calificación registrada" : $datos["evaluaciones_proyecto"][$i - 5]["calificacion_general"] ?>
                                        </td>
                                    </tr>
                                <?php } ?>
                            </tbody>
                        </table>
                    <?php } elseif (isset($_SESSION["id_profesor"])) { ?>
                        <!-- Tabla de evaluaciones para los docentes -->
                        <table data-tablaEvaluacionesProyecto>
                            <thead>
                                <tr>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Semestre</th>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Calificación
                                        sinodal
                                        1</th>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Calificación
                                        sinodal
                                        2</th>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Calificación
                                        director
                                    </th>
                                    <?php if ($datos["informacion_proyecto"]['codirector']) { ?>
                                        <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Calificación
                                            codirector
                                        </th>
                                    <?php } ?>
                                    <th class="tabla__celda tabla__celda_colores_encabezado dt-center">Calificación
                                        final
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php for ($i = 5; $i <= intval($datos["informacion_proyecto"]["semestre"]); $i++) { ?>
                                    <tr class="tabla__fila-contenido">
                                        <td class="tabla__celda"><?= $i ?>º</td>
                                        <td class="tabla__celda">
                                            <?= $datos["evaluaciones_proyecto"][$i - 5]["calificacion_sinodal_1"] == "" ? "El sinodal 1 aun no ha registrado su calificación" : $datos["evaluaciones_proyecto"][$i - 5]["calificacion_sinodal_1"] ?>
                                        </td>
                                        <td class="tabla__celda">
                                            <?= $datos["evaluaciones_proyecto"][$i - 5]["calificacion_sinodal_2"] == "" ? "El sinodal 2 aun no ha registrado su calificación" : $datos["evaluaciones_proyecto"][$i - 5]["calificacion_sinodal_2"] ?>
                                        </td>
                                        <td class="tabla__celda">
                                            <?= $datos["evaluaciones_proyecto"][$i - 5]["calificacion_director"] == "" ? "El director aun no ha registrado su calificación" : $datos["evaluaciones_proyecto"][$i - 5]["calificacion_director"] ?>
                                        </td>
                                        <?php if ($datos["informacion_proyecto"]['codirector']) { ?>
                                            <td class="tabla__celda">
                                                <?= $evaluacionesProyecto[$i - 5]["calificacion_codirector"] == "" ? "El codirector aun no ha registrado su calificación" : $evaluacionesProyecto[$i - 5]["calificacion_codirector"] ?>
                                            </td>
                                        <?php } ?>
                                        <td class="tabla__celda">
                                            <?= $datos["evaluaciones_proyecto"][$i - 5]["calificacion_general"] == "" ? "Aun no se puede promediar la calificación final de este semestre" : $datos["evaluaciones_proyecto"][$i - 5]["calificacion_general"] ?>
                                        </td>
                                    </tr>
                                <?php } ?>
                            </tbody>
                        </table>
                    <?php } ?>
                </div>
            </section>
        </main>
        <?php require_once __DIR__ . "/../../partials/footer.php" ?>
    </div>
    <?php require_once __DIR__ . "/../../partials/scriptsGenerales.php" ?>
    <script src="<?= URL ?>src/public/js/pages/proyecto.js?v=11"></script>
</body>

</html>
