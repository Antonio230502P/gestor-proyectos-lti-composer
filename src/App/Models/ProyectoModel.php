<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class ProyectoModel extends Model
{
    private const String SIN_ROL = "Sin rol";

    private function verificarSiElProfesorEsParteDelProyecto(array $datos, array $resultado): bool
    {
        return $datos['id_profesor'] === $resultado["id_director"] ||
            $datos['id_profesor'] === $resultado["id_codirector"] ||
            $datos['id_profesor'] === $resultado["id_sinodal_1"] ||
            $datos['id_profesor'] === $resultado["id_sinodal_2"];
    }

    private function verificarSiElAlumnoEsParteDelProyecto(array $datos, array $resultado): bool
    {
        return $datos['id_alumno'] === $resultado["id_alumno_1"] ||
            $datos['id_alumno'] === $resultado["id_alumno_2"];
    }

    public function obtenerRolDelUsuarioEnElProyecto(array $datos): string
    {
        $sql = "SELECT
                    id_director,
                    id_codirector,
                    id_sinodal_1,
                    id_sinodal_2,
                    id_alumno_1,
                    id_alumno_2
                FROM
                    proyectos
                WHERE
                    id = :id_proyecto";

        $result = $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: ["id_proyecto" => $datos["id_proyecto"]]
        );

        switch ($datos['nivel_acceso']) {
            case "P":
                $rolUsuario = $this->verificarSiElProfesorEsParteDelProyecto(
                    datos: $datos,
                    resultado: $result
                ) ? "docente" : $this::SIN_ROL;;
                break;
            case "A":
                $rolUsuario = $this->verificarSiElAlumnoEsParteDelProyecto(
                    datos: $datos,
                    resultado: $result
                ) ? "alumno" : $this::SIN_ROL;;
                break;
            case "PA":
                $rolUsuario = $this->verificarSiElProfesorEsParteDelProyecto(
                    datos: $datos,
                    resultado: $result
                ) ? "docente" : "administrador";
                break;
            case "AA":
                $rolUsuario = $this->verificarSiElAlumnoEsParteDelProyecto(
                    datos: $datos,
                    resultado: $result
                ) ? "alumno" : "administrador";
                break;
            default:
                $rolUsuario = $this::SIN_ROL;;
                break;
        }

        return $rolUsuario;
    }

    public function obtenerInformacionProyecto(array $datos): array
    {
        $sql = "SELECT
                py.nombre_proyecto AS nombre_proyecto,
                CONCAT(dir.grado_academico,
                        ' ',
                        dir.apellido_paterno,
                        ' ',
                        dir.apellido_materno,
                        ' ',
                        dir.nombre) AS director,
                CONCAT(cod.grado_academico,
                        ' ',
                        cod.apellido_paterno,
                        ' ',
                        cod.apellido_materno,
                        ' ',
                        cod.nombre) AS codirector,
                CONCAT(sin1.grado_academico,
                        ' ',
                        sin1.apellido_paterno,
                        ' ',
                        sin1.apellido_materno,
                        ' ',
                        sin1.nombre) AS sinodal_1,
                CONCAT(sin2.grado_academico,
                        ' ',
                        sin2.apellido_paterno,
                        ' ',
                        sin2.apellido_materno,
                        ' ',
                        sin2.nombre) AS sinodal_2,
                CONCAT(al1.apellido_paterno,
                        ' ',
                        al1.apellido_materno,
                        ' ',
                        al1.nombre) AS alumno_1,
                CONCAT(al2.apellido_paterno,
                        ' ',
                        al2.apellido_materno,
                        ' ',
                        al2.nombre) AS alumno_2,
                al1.semestre AS semestre,
                py.enlace_tesis AS enlace_tesis,
                dir.email AS email_director,
                cod.email AS email_codirector,
                sin1.email AS email_sinodal_1,
                sin2.email AS email_sinodal_2,
                al1.email AS email_alumno_1,
                al2.email AS email_alumno_2,
                py.objetivo_general AS objetivo_general,
                py.objetivos_especificos AS objetivos_especificos,
                py.mostrar_resultados_votacion AS mostrar_resultados_votacion
            FROM
                proyectos py
            LEFT JOIN profesores dir ON dir.id = py.id_director
            LEFT JOIN profesores cod ON cod.id = py.id_codirector
            LEFT JOIN profesores sin1 ON sin1.id = py.id_sinodal_1
            LEFT JOIN profesores sin2 ON sin2.id = py.id_sinodal_2
            JOIN alumnos al1 ON al1.id = py.id_alumno_1
            LEFT JOIN alumnos al2 ON al2.id = py.id_alumno_2
            WHERE
                py.id = :id_proyecto AND
                al1.nivel_acceso IN ('A', 'AA');";

        $informacionProyecto = $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: ["id_proyecto" => $datos["id_proyecto"]]
        );

        $informacionProyecto["objetivos_especificos"] = $this->darFormatoObjetivosEspecificos(
            objetivosEspecificos: $informacionProyecto["objetivos_especificos"]
        );

        return $informacionProyecto;
    }

    private function darFormatoObjetivosEspecificos(string | null $objetivosEspecificos): string
    {
        if ($objetivosEspecificos === null) {
            $objetivosEspecificos = "Aún no se han definido los objetivos específicos.";
            if (empty($_SESSION["id_alumno"])) {
                $objetivosEspecificos .= " Acérquese con su director para que los registre en el sistema";
            }
        } else {
            $objetivosEspecificos = str_replace(
                search: "SALTO",
                replace: "<br>",
                subject: $objetivosEspecificos
            );
        }

        return $objetivosEspecificos;
    }

    public function obtenerEvaluacionesProyecto(array $datos): array
    {
        $sql = "SELECT * FROM evaluaciones WHERE id_proyecto = :id_proyecto ORDER BY semestre;";

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: ["id_proyecto" => $datos["id_proyecto"]]
        );
    }

    public function saberSiYaCalifico(array $datos): bool
    {
        $sql = "SELECT fn_saber_si_el_profesor_ya_realizo_la_evaluacion_semestral(:id_profesor, :id_proyecto, :semestre) ya_califico;";

        $parametros = [
            "id_profesor" => $datos["id_profesor"],
            "id_proyecto" => $datos["id_proyecto"],
            "semestre" => $datos["semestre"]
        ];

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        )["ya_califico"];
    }

    public function obtenerCargo(array $datos): string
    {
        $sql = "SELECT fn_obtener_cargo_de_un_profesor_en_un_proyecto(:id_profesor, :id_proyecto) cargo;";

        $parametros = [
            "id_profesor" => $datos["id_profesor"],
            "id_proyecto" => $datos["id_proyecto"]
        ];

        return $this->dbHelper->obtenerUnRegistro(
            sentencia: $sql,
            parametros: $parametros
        )["cargo"];
    }

    public function editarObjetivoGeneral(array $datos): bool
    {
        $sql = "UPDATE
                    proyectos
                SET
                    objetivo_general = :objetivo_general
                WHERE
                    id = :id_proyecto";

        $parametros = [
            "id_proyecto" => $datos["id_proyecto"],
            "objetivo_general" => $datos["objetivo_general"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function editarObjetivosEspecificos(array $datos): bool
    {
        $sql = "UPDATE
                    proyectos
                SET
                    objetivos_especificos = :objetivos_especificos
                WHERE
                    id = :id_proyecto";

        $parametros = [
            "id_proyecto" => $datos["id_proyecto"],
            "objetivos_especificos" => $datos["objetivos_especificos"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function habilitarDeshabilitarResultadosVotacion(array $datos): bool
    {
        $sql = "UPDATE
                    proyectos
                SET
                    mostrar_resultados_votacion = :mostrar_resultados_votacion
                WHERE
                    id = :id_proyecto";

        $parametros = [
            "id_proyecto" => $datos["id_proyecto"],
            "mostrar_resultados_votacion" => $datos["mostrar_resultados_votacion"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }
}
