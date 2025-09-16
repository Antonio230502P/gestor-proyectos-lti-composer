<header class="main-header">
    <a class="logo" id="menu-toggle">
        <img src="<?= URL ?>src/public/images/garza.png" class="logo-menu" alt="Logo de tu sitio" width="36px" height="46px">
        <span class="logo-lg"><b>Proyectos T</b></span>
    </a>
    <nav class="navbar navbar-static-top">
        <!-- Menú hamburguesa -->
        <button class="sidebar-toggle menu-hamburgueza" data-toggle="offcanvas"></button>
        <div class="navbar-custom-menu skin-blue">
            <ul class="nav navbar-nav">
                <li class="dropdown user user-menu">
                    <a href="#" class="dropdown-toggle" data-toggle="dropdown">
                        <?php if ($_SESSION['nivel_acceso'] == "P" || $_SESSION['nivel_acceso'] == "PA") { ?>
                            <img src="<?= URL ?>src/public/images/garza.png" class="user-image" alt="User" data-imagenUsuario>
                            <span class="hidden-xs" data-nombre-usuario>
                                <?= "{$_SESSION['grado']} {$_SESSION['apellido_paterno']} {$_SESSION['apellido_materno']} {$_SESSION['nombre']}" ?>
                            </span>
                        <?php } elseif ($_SESSION['nivel_acceso'] == "A" || $_SESSION['nivel_acceso'] == "AA") { ?>
                            <img src="<?= URL ?>src/public/images/garza.png" class="user-image" alt="User" data-imagenUsuario>
                            <span class="hidden-xs" data-nombre-usuario>
                                <?= $_SESSION['apellido_paterno'] . ' ' . $_SESSION['apellido_materno'] . ' ' . $_SESSION['nombre']; ?>
                            </span>
                        <?php } ?>
                    </a>
                    <ul class="dropdown-menu">
                        <li class="user-header">
                            <!-- Profesores -->
                            <?php if ($_SESSION['nivel_acceso'] == "P" || $_SESSION['nivel_acceso'] == "PA") { ?>
                                <img src="<?= URL ?>src/public/images/garza.png" class="img-circle" alt="User" data-imagenUsuario>
                                <p data-nombre-usuario>
                                    <?= $_SESSION['grado'] . ' ' . $_SESSION['apellido_paterno'] . ' ' . $_SESSION['apellido_materno'] . ' ' . $_SESSION['nombre'] ?>
                                    <small>Proyectos terminales</small>
                                </p>
                                <!-- Alumnos -->
                            <?php } elseif ($_SESSION['nivel_acceso'] == "A" || $_SESSION['nivel_acceso'] == "AA") { ?>
                                <img src="<?= URL ?>src/public/images/garza.png" class="img-circle" alt="User" data-imagenUsuario>
                                <p data-nombre-usuario>
                                    <?= $_SESSION['apellido_paterno'] . ' ' . $_SESSION['apellido_materno'] . ' ' . $_SESSION['nombre'] ?>
                                    <small>Proyectos terminales</small>
                                </p>
                            <?php } ?>
                        </li>
                        <li class="user-footer">
                            <div class="pull-right">
                                <a href="<?= URL ?>salir" class="btn btn-default btn-flat">Cerrar sesión</a>
                            </div>
                        </li>
                    </ul>
                </li>
            </ul>
        </div>
    </nav>
</header>
