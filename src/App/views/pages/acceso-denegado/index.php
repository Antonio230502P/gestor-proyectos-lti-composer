<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="shortcut icon" href="<?= URL ?>src/public/images/favicon.ico" type="image/x-icon">
    <!-- Estilos interfaz de login -->
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/body-login/body-login.css">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-login/contenedor-login.css">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/formulario-login/__boton/formulario-login__boton.css">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-logo/contenedor-logo.css">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-logo/__imagen/contenedor-logo__imagen.css">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-input/contenedor-input.css">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-input/__input/contenedor-input__input.css">
    <link rel="stylesheet"
        href="<?= URL ?>src/public/css/components/contenedor-input/__mensaje-error/contenedor-input__mensaje-error.css">
    <link rel="stylesheet"
        href="<?= URL ?>src/public/css/components/contenedor-input/__boton-ojito/contenedor-input__boton-ojito.css">

    <title><?= $datos["titulo"] ?> | Gestor de Proyectos LTI</title>
</head>

<body class="body-login">

    <div class="contenedor-login">
        <h2>Error</h2>
        <h3>Acceso Denegado</h3>

        <img src="<?= URL ?>src/public/images/AccesoDenegado.png"
            width="80%"
            alt="Imagén de acceso denegado">

        <br><br>

        <input
            type="hidden"
            value="<?= URL ?><?= isset($_SESSION["numero_cuenta"]) ? ("proyecto?id={$_SESSION["id_proyecto"]}") : "escritorio" ?>"
            data-redireccionamiento>
        <button class="formulario-login__boton" data-btnRegresar>Regresar</button>
    </div>

    <script src="<?= URL ?>src/public/js/pages/acceso_denegado.js?v=1"></script>
</body>

</html>
