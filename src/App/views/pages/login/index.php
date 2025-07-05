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
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-input/__mensaje-error/contenedor-input__mensaje-error.css">
    <link rel="stylesheet" href="<?= URL ?>src/public/css/components/contenedor-input/__boton-ojito/contenedor-input__boton-ojito.css">

    <title><?= $datos["titulo"] ?> | Gestor de Proyectos LTI</title>
</head>

<body class="body-login">
    <div class="contenedor-login">
        <form class="formulario-login" data-formulario novalidate>
            <h3>Gestor de proyectos</h3>
            <div class="contenedor-logo">
                <img class="contenedor-logo__imagen" src="<?= URL ?>src/public/images/garza.png" alt="Garza">
            </div>
            <label for="usuario">Usuario:</label>
            <div class="contenedor-input">
                <input type="text" name="usuario" id="usuario" placeholder="Nombre de usuario" class="contenedor-input__input" required>
                <span class="contenedor-input__mensaje-error"></span>
            </div>
            <label for="password">Contraseña:</label>
            <div class="contenedor-input">
                <input type="password" id="password" name="password" placeholder="Contraseña" class="contenedor-input__input" required>
                <span class="contenedor-input__boton-ojito" data-btnMostrarPassword>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" class="bi bi-eye"
                        viewBox="0 0 16 16">
                        <path
                            d="M8 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM1 8s3-5.5 7-5.5c2.182 0 4.11 1.137 5.41 2.997a.5.5 0 0 1-.68.733C11.69 4.38 9.914 3.5 8 3.5c-3 0-6 5.5-6 5.5z" />
                    </svg>
                </span>
                <span class="contenedor-input__mensaje-error"></span>
            </div>
            <button class="formulario-login__boton" type="submit">Iniciar sesión</button>
        </form>
        <br>
    </div>
    <script src="<?= URL ?>src/public/js/libraries/SweetAlert/sweetalert.min.js"></script>
    <script src="<?= URL ?>src/public/js/pages/login.js?v=2"></script>
</body>

</html>
