<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class EvaluacionController extends Controller
{
    private const VISTA_ACCESO_DENEGADO = "acceso-denegado/index";
    private const TITULO_ACCESO_DENEGADO = "Acceso denegado";
    private const CAMPOS = [
        "proyecto",
        "semestre",
        "profesor",
        "calificacion"
    ];

    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "evaluacion",
            verificarPermisos: fn(): bool => $this->verificarSiElUsuarioEsProfesorOAdministrador(),
            obtenerDatos: function (): array|null {

                $profesorAutorizado = $this->model->verificarProfesorPermancezcaAlProyecto([
                    "id_proyecto" => $_GET["id"],
                    "nivel_acceso" => $_SESSION["nivel_acceso"],
                    "id_profesor" => $_SESSION["id_profesor"]
                ]);

                if (!$profesorAutorizado) {
                    $this->view->render(
                        vista: $this::VISTA_ACCESO_DENEGADO,
                        datos: ["titulo" => $this::TITULO_ACCESO_DENEGADO]
                    );
                    return null;
                }

                $tipoProyectoSemestre = $this->model->obtenerTipoProyectoSemestre([
                    "id_proyecto" => $_GET["id"]
                ]);

                $rubricaDatos = $this->obtenerRubricaYSemestre(semestre: $tipoProyectoSemestre["semestre"]);

                if ($rubricaDatos === null) {
                    $this->view->render("error", [
                        "titulo" => "Error",
                        "mensaje" => "No se encontró la rúbrica para el semestre {$tipoProyectoSemestre["semestre"]}"
                    ]);
                    return null;
                }

                $apartadosDatos = $this->obtenerApartadosYCriterios($rubricaDatos["rubrica"], $tipoProyectoSemestre["tipo_proyecto"]);

                return array_merge([
                    "titulo" => "Evaluación semestral",
                    "nombre_rubrica" => $rubricaDatos["nombre_rubrica"],
                    "semestre" => $rubricaDatos["semestre"],
                    "tipo_proyecto" => $tipoProyectoSemestre["tipo_proyecto"],
                    "contador_criterios" => 1,
                    "UN_PUNTO" => "1 punto"
                ], $apartadosDatos);
            }
        );
    }

    private function obtenerRubricaYSemestre(string $semestre): ?array
    {
        $rubricas = [
            "5" => ["rubrica_5to", "Rubrica de 5to"],
            "6" => ["rubrica_6to", "Rubrica de 6to"],
            "7" => ["rubrica_7mo", "Rubrica de 7mo"],
            "8" => ["rubrica_8vo", "Rubrica de 8vo"],
            "9" => ["rubrica_9no", "Rubrica de 9no"]
        ];

        return isset($rubricas[$semestre]) ? [
            "rubrica" => $rubricas[$semestre][0],
            "nombre_rubrica" => $rubricas[$semestre][1],
            "semestre" => $semestre
        ] : null;
    }

    private function obtenerApartadosYCriterios(string $rubrica, int $tipoProyecto): array
    {
        $apartadosRubrica = $this->model->obtenerApartadosRubrica(["rubrica" => $rubrica]);

        $apartadosCriterios = [];
        $multiplicacionPonderacionesApartados = 1;
        $cantidadCriterios = 0;

        foreach ($apartadosRubrica as $apartadoRubrica) {
            // tipo_proyecto == 3: Significa que el apartado sirve para evaluar tanto proyectos de hardware como de software
            if ($apartadoRubrica["tipo_proyecto"] == 3 || $apartadoRubrica["tipo_proyecto"] == $tipoProyecto) {
                $criterios = $this->model->obtenerCriteriosApartado([
                    "apartado" => $apartadoRubrica["apartado"],
                    "rubrica" => $rubrica
                ]);
                $multiplicacionPonderacionesApartados *= floatval($apartadoRubrica["ponderacion_apartado"]);

                $cantidadCriterios += count($criterios);

                $apartadosCriterios[] = [
                    "nombre_apartado" => $apartadoRubrica["apartado"],
                    "ponderacion_apartado" => $apartadoRubrica["ponderacion_apartado"],
                    "criterios" => $criterios
                ];
            }
        }

        return [
            "apartados_criterios" => $apartadosCriterios,
            "multiplicacion_ponderaciones_apartados" => $multiplicacionPonderacionesApartados,
            "cantidad_criterios" => $cantidadCriterios
        ];
    }

    public function registrarCalificacion(): void
    {
        echo json_encode($this->model->registrarCalificacion($this->obtenerDatos($this::CAMPOS)));
    }
}
