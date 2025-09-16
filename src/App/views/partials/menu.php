<div class="section" id="menu">
    <aside class="main-sidebar">
        <section class="sidebar">
            <ul class="sidebar-menu">
                <?php switch ($_SESSION['nivel_acceso']) {
                    // Menú profesores
                    case "P": ?>
                        <li>
                            <a href="escritorio">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-box-archive"></i>
                                </div>
                                <span>Escritorio</span>
                            </a>
                        </li>
                        <!-- Información del profesor logueado -->
                        <li>
                            <a href="datos-docente">
                                <div class="icono-menu">
                                    <i class="fa fa-info-circle"></i>
                                </div>
                                <span>Mis datos</span>
                                <small class="label pull-right bg-yellow">Información</small>
                            </a>
                        </li>
                        <!-- Estadísticos -->
                        <li>
                            <a href="estadisticas-docente">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-chart-pie"></i>
                                </div>
                                <span>Estadísticos</span>
                            </a>
                        </li>
                        <!-- Recursos de apoyo -->
                        <li>
                            <a href="recursos-apoyo">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-file-word fa-lg"></i>
                                </div>
                                <span>Recursos de apoyo</span>
                            </a>
                        </li>
                    <?php break;
                    // Menú alumnos
                    case "A": ?>
                        <li>
                            <a href="proyecto?id=<?= $_SESSION['id_proyecto'] ?>">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-laptop-file"></i>
                                </div>
                                <span>Mi proyecto</span>
                            </a>
                        </li>
                        <!-- Información del alumno logueado -->
                        <li>
                            <a href="datos-alumno">
                                <div class="icono-menu">
                                    <i class="fa fa-info-circle"></i>
                                </div>
                                <span>Mis datos</span>
                                <small class="label pull-right bg-yellow">Información</small>
                            </a>
                        </li>
                        <!-- Recursos de apoyo -->
                        <li>
                            <a href="recursos-apoyo">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-file-word fa-lg"></i>
                                </div>
                                <span>Recursos de apoyo</span>
                            </a>
                        </li>
                        <!-- Estadísticos -->
                        <li>
                            <a href="archivos.php">
                                <i class="fa-solid fa-chart-pie"></i> <span>Estadísticos</span>
                            </a>
                        </li>
                    <?php break;
                    // Menú Profesores administradores
                    case "PA": ?>
                        <li>
                            <a href="escritorio">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-box-archive"></i>
                                </div>
                                <span>Escritorio</span>
                            </a>
                        </li>
                        <!-- Información del profesor logueado -->
                        <li>
                            <a href="datos-docente">
                                <div class="icono-menu">
                                    <i class="fa fa-info-circle"></i>
                                </div>
                                <span>Mis datos</span>
                                <small class="label pull-right bg-yellow">Información</small>
                            </a>
                        </li>
                        <!-- Estadísticos -->
                        <li>
                            <a href="estadisticas-docente">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-chart-pie"></i>
                                </div>
                                <span>Estadísticos</span>
                            </a>
                        </li>
                        <!-- Recursos de apoyo -->
                        <li>
                            <a href="recursos-apoyo">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-file-word fa-lg"></i>
                                </div>
                                <span>Recursos de apoyo</span>
                            </a>
                        </li>
                        <!-- Proyectos -->
                        <li class="treeview">
                            <a href="proyectos">
                                <div class="icono-menu">
                                    <i class="fa  fa-folder-open"></i>
                                </div>
                                <span>Proyectos</span>
                            </a>
                        </li>
                        <!-- Profesores -->
                        <li class="treeview">
                            <a href="docentes">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-user-tie"></i>
                                </div>
                                <span>Profesores</span>
                            </a>
                        </li>

                        <!-- Alumnos -->
                        <li class="treeview">
                            <a href="alumnos">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-graduation-cap"></i>
                                </div>
                                <span>Alumnos</span>
                            </a>
                        </li>

                        <!-- Rubricas -->
                        <li class="treeview">
                            <a href="rubricas">
                                <div class="icono-menu">
                                    <i class="fa-regular fa-folder-open"></i>
                                </div>
                                <span>Rubricas</span>
                            </a>
                            <ul class="treeview-menu">
                                <li>
                                    <a href="rubrica?semestre=5">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>5to semestre</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="rubrica?semestre=6">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>6to semestre</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="rubrica?semestre=7">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>7mo semestre</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="rubrica?semestre=8">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>8vo semestre</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="rubrica?semestre=9">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>9no semestre</span>
                                    </a>
                                </li>
                            </ul>
                        </li>
                    <?php break;
                    // Menú alumnos administradores
                    case "AA": ?>
                        <li>
                            <a href="escritorio">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-box-archive"></i>
                                </div>
                                <span>Escritorio</span>
                            </a>
                        </li>
                        <!-- Información del alumno logueado -->
                        <li>
                            <a href="datos-alumno">
                                <div class="icono-menu">
                                    <i class="fa fa-info-circle"></i>
                                </div>
                                <span>Mis datos</span>
                                <small class="label pull-right bg-yellow">Información</small>
                            </a>
                        </li>
                        <!-- Estadísticos -->
                         <!-- TODO: Implementar las estadísticas para usuarios administradores -->
                        <!-- <li>
                            <a href="estadisticas-docente">
                                <i class="fa-solid fa-chart-pie"></i> <span>Estadísticos</span>
                            </a>
                        </li> -->
                        <!-- Recursos de apoyo -->
                        <li>
                            <a href="recursos-apoyo">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-file-word fa-lg"></i>
                                </div>
                                <span>Recursos de apoyo</span>
                            </a>
                        </li>
                        <!-- Proyectos -->
                        <li class="treeview">
                            <a href="proyectos">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-qrcode"></i>
                                </div>
                                <span>Proyectos</span>
                            </a>
                        </li>
                        <!-- Profesores -->
                        <li class="treeview">
                            <a href="docentes">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-user-tie"></i>
                                </div>
                                <span>Profesores</span>
                            </a>
                        </li>

                        <!-- Alumnos -->
                        <li class="treeview">
                            <a href="alumnos">
                                <div class="icono-menu">
                                    <i class="fa-solid fa-graduation-cap"></i>
                                </div>
                                <span>Alumnos</span>
                            </a>
                        </li>
                        <!-- Rubricas -->
                        <li class="treeview">
                            <a href="rubricas">
                                <div class="icono-menu">
                                    <i class="fa-regular fa-folder-open"></i>
                                </div>
                                <span>Rubricas</span>
                            </a>
                            <ul class="treeview-menu">
                                <li>
                                    <a href="rubrica?semestre=5">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>5to semestre</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="rubrica?semestre=6">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>6to semestre</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="rubrica?semestre=7">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>7mo semestre</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="rubrica?semestre=8">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>8vo semestre</span>
                                    </a>
                                </li>
                                <li>
                                    <a href="rubrica?semestre=9">
                                        <div class="icono-menu">
                                            <i class="fa-solid fa-file-lines"></i>
                                        </div>
                                        <span>9no semestre</span>
                                    </a>
                                </li>
                            </ul>
                        </li>
                <?php break;
                    default:
                        break;
                } ?>
        </section>
    </aside>
</div>
