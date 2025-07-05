<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class LoginController extends Controller
{
    public function cargarVista()
    {
        if ($this->verificarSiNoHayUsuarioLogueado()) {
            $datos = [
                "titulo" => " Login"
            ];
            $this->view->render("login", $datos);
        } else {
            if ($this->verificarSiElUsuarioEsAlumnoNormal()) {
                header("Location: " . URL . "proyecto?id={$_SESSION["id_proyecto"]}");
            } else {
                header("Location: " . URL . "escritorio");
            }
        }
    }

    public function iniciarSesion(): void
    {
        //Verificar si el usuario es profesor
        $datosProfesor = $this->model->verificarSiElUsuarioEsProfesor($_POST);

        if ($datosProfesor) {
            $_SESSION['grado_academico'] = $datosProfesor["grado_academico"];
            $_SESSION['apellido_paterno'] = $datosProfesor["apellido_paterno"];
            $_SESSION['apellido_materno'] = $datosProfesor["apellido_materno"];
            $_SESSION['nombre'] = $datosProfesor["nombre"];
            $_SESSION['nivel_acceso'] = $datosProfesor["nivel_acceso"];
            $_SESSION['id_profesor'] = $datosProfesor["id"];

            echo json_encode([
                "nivel_acceso" => $datosProfesor["nivel_acceso"]
            ]);
        } else {
            $datosAlumno = $this->model->verificarSiElUsuarioEsAlumno($_POST);

            if ($datosAlumno) {
                $_SESSION['apellido_paterno'] = $datosAlumno["apellido_paterno"];
                $_SESSION['apellido_materno'] = $datosAlumno["apellido_materno"];
                $_SESSION['nombre'] = $datosAlumno["nombre"];
                $_SESSION['nivel_acceso'] = $datosAlumno["nivel_acceso"];
                $_SESSION['id_alumno'] = $datosAlumno["id"];
                $_SESSION['id_proyecto'] = $this->model->obtenerIdDelProyecto($_SESSION);

                echo json_encode([
                    "nivel_acceso" => $datosAlumno["nivel_acceso"],
                    "id_proyecto" => $_SESSION['id_proyecto']
                ]);
            } else{
                echo json_encode(["nivel_acceso" => null]);
            }
        }
    }
}
