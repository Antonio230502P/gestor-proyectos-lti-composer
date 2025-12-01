<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= $datos["titulo"] ?> | Gestor de Proyectos LTI</title>
    <link rel="shortcut icon" href="<?= URL ?>src/public/images/favicon.ico" type="image/x-icon">
    <!-- Estilos bootstrap -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/libraries/Bootstrap/bootstrap.min.css?v=3">
    <!-- Icono menú hamburgueza -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/libraries/Font Awesome/font-awesome.css?v=2">
    <!-- Tema administrativo bootstrap -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/libraries/AdminLTE/AdminLTE.min.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/libraries/All Skins/_all-skins.min.css?v=2">
    <!-- Datatables -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/libraries/DataTables/dataTables.dataTables.min.css?v=2">
    <!-- Select2 con búsqueda integrada -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/libraries/Select2/select2.min.css?v=2">
    <!-- Estilos -->
    <!-- Estilos Contenedor tarjeta -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-tarjeta/contenedor-tarjeta.css?v=2">
    <!-- Estilos tablas -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tabla/tabla.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tabla/__celda/tabla__celda.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tabla/__celda/_colores/tabla__celda_colores_encabezado.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tabla/__fila-contenido/tabla__fila-contenido.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tabla/__contenedor-botones/tabla__contenedor-botones.css?v=2">
    <!-- Estilos filtros -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-filtros/contenedor-filtros.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-filtros/__filtro/contenedor-filtros__filtro.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-filtros/__select-boton/contenedor-filtros__select-boton.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-filtro-texto/contenedor-filtro-texto.css?v=1">
    <!-- Estilos formulario datos -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/formulario-datos/__etiqueta/formulario-datos__etiqueta.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/formulario-datos/__control/formulario-datos__control.css?v=2">
    <link rel="stylesheet"
        href="<?= URL ?>src/public/css/components/formulario-datos/__control/_readonly/formulario-datos__control_readonly.css?v=2">
    <link rel="stylesheet"
        href="<?= URL ?>src/public/css/components/formulario-datos/__boton-submit/formulario-datos__boton-submit.css?v=2">
    <link rel="stylesheet"
        href="<?= URL ?>src/public/css/components/formulario-datos/__contenedor-contrasenia/formulario-datos__contenedor-contrasenia.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/formulario-datos/__boton-ojito/formulario-datos__boton-ojito.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/formulario-datos/__mensaje-error/formulario-datos__mensaje-error.css?v=2">
    <!-- Estilos rubrica -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/rubrica.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/__celda/rubrica__celda.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/__fila-apartado/rubrica__fila-apartado.css?v=3">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/__fila-encabezado/rubrica__fila-encabezado.css?v=3">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/__fila-criterio/rubrica__fila-criterio.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/__texto/rubrica__texto.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/__contenedor-opcion/rubrica__contenedor-opcion.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/__contenedor-calificacion/rubrica__contenedor-calificacion.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica/__calificacion/rubrica__calificacion.css?v=2">
    <!-- Estilos contenedor Checkboxes -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-checkboxes/contenedor-checkboxes.css?v=1">
    <!-- Estilos contenedor Radio Buttons -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-radiobuttons/contenedor-radiobuttons.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-radiobuttons/_centrado/contenedor-radiobuttons_centrado.css?v=2">
    <link rel="stylesheet"
        href="<?= URL ?>src/public/css/components/contenedor-radiobuttons/__etiqueta-radiobutton/contenedor-radiobuttons__etiqueta-radiobutton.css?v=2">
    <!-- Estilos de las gráficas -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-grafica/contenedor-grafica.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-grafica/__contenedor-select/contenedor-grafica__contenedor-select.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-grafica/__grafica/contenedor-grafica__grafica.css?v=2">
    <!-- Estilos para las secciones -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/seccion/seccion.css?v=2">
    <!-- Estilos para el contenedor de botones -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-botones/contenedor-botones.css?v=2">
    <!-- Estilos para el contenedor de un solo boton -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-boton/contenedor-boton.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-boton/_centrado/contenedor-boton_centrado.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-boton/_derecha/contenedor-boton_derecha.css?v=1">
    <!-- Estilos para las tarjetas del seguimiento de la documentación -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tarjetas/tarjetas.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tarjetas/__tarjeta/tarjetas__tarjeta.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tarjetas/__titulo/tarjetas__titulo.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tarjetas/__actividades/tarjetas__actividades.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tarjetas/__actividad/tarjetas__actividad.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tarjetas/__encabezado-actividad/tarjetas__encabezado-actividad.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tarjetas/__encabezado-boton/tarjetas__encabezado-boton.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/tarjetas/__celda-boton/tarjetas__celda-boton.css?v=2">
    <!-- Estilos para el contenedor de la edición de objetivos -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-edicion-objetivos/contenedor-edicion-objetivos.css?v=1">
    <!-- Estilos para los recursos de apoyo -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/recursos/recursos.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/recursos/__recurso/recursos__recurso.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/recursos/__nombre-recurso/recursos__nombre-recurso.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/recursos/__imagen/recursos__imagen.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/recursos/__contenedor-botones/recursos__contenedor-botones.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/recursos/__contenedor-checkboxes/recursos__contenedor-checkboxes.css?v=1">
    <!-- Estilos para la rúbrica editable -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica-editable/rubrica-editable.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica-editable/__encabezado-opciones/rubrica-editable__encabezado-opciones.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica-editable/__encabezado-eliminar/rubrica-editable__encabezado-eliminar.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica-editable/__encabezado-puntaje/rubrica-editable__encabezado-puntaje.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica-editable/__celda/rubrica-editable__celda.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica-editable/__celda/_sin-borde/rubrica-editable__celda_sin-borde.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/rubrica-editable/__textarea/rubrica-editable__textarea.css?v=1">
    <!-- Estilos de los apartados de la rubrica -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-apartado/contenedor-apartado.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-apartado/__apartado/contenedor-apartado__apartado.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-apartado/__contenedor-botones/contenedor-apartado__contenedor-botones.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/apartado/__separador/apartado__separador.css?v=1">
    <!-- Estilos de los criterios -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/criterio/criterio.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/criterio/__nombre-criterio/criterio__nombre-criterio.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/criterio/__nombre-botones/criterio__nombre-botones.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/criterio/__ponderacion/criterio__ponderacion.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/criterio/__separador/criterio__separador.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/criterio/__contenedor-botones/criterio__contenedor-botones.css?v=1">
    <!-- Estilos generales -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-titulo/_centrado/contenedor-titulo_centrado.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/body-general/body-general.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/icono-menu/icono-menu.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/boton/boton.css?v=2">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/boton/_oculto/boton_oculto.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/menu-hamburgueza/menu-hamburgueza.css?v=1">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/logo-menu/logo-menu.css?v=1">
</head>
