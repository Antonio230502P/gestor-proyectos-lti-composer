<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\App\Models\SeguimientosTesisModel;
use Esti\GestorProyectosLti\App\Models\SeguimientosProductosModel;
use Esti\GestorProyectosLti\App\Models\VotacionesPropuestasProyectosModel;
use Esti\GestorProyectosLti\App\Services\ProyectoService;
use Esti\GestorProyectosLti\Core\Controller;

class ProyectoController extends Controller
{
    private ProyectoService $proyectoService;

    private SeguimientosTesisModel $seguimientoTesisModel;

    private SeguimientosProductosModel $seguimientoProductoModel;

    private VotacionesPropuestasProyectosModel $votacionModel;

    public function __construct()
    {
        parent::__construct();
        $this->proyectoService = new ProyectoService();
        $this->seguimientoTesisModel = new SeguimientosTesisModel();
        $this->seguimientoProductoModel = new SeguimientosProductosModel();
        $this->votacionModel = new VotacionesPropuestasProyectosModel();
    }

    public function cargarVista(): void
    {
        $this->cargarPagina(
            vista: "proyecto",
            verificarPermisos: fn(): bool => $this->verificarSiElUsuarioTieneAccesoAlProyecto(),
            obtenerDatos: function (): array {
                $datos = $this->obtenerDatosBasicos();
                $rolUsuario = $this->model->obtenerRolDelUsuarioEnElProyecto($datos);
                $actividadesConValidacionPendiente = $this->seguimientoTesisModel->obtenerActividadesConValidacionPendiente($datos);
                $cargo = $this->model->obtenerCargo($datos);
                $seguimientoTesis = $this->seguimientoTesisModel->obtenerSeguimientoTesis($datos);
                $actividadesSeparadasSeguimientoTesis = $this->proyectoService->obtenerActividadesSeparadas($seguimientoTesis, $actividadesConValidacionPendiente, $cargo);
                $informacionProyecto = $this->model->obtenerInformacionProyecto($datos);

                return $this->obtenerDatosVista($datos, $rolUsuario, $informacionProyecto, $actividadesSeparadasSeguimientoTesis, $actividadesConValidacionPendiente, $cargo);
            }
        );
    }

    private function obtenerDatosBasicos(): array
    {
        return [
            "id_proyecto" => $_GET["id"],
            "nivel_acceso" => $_SESSION["nivel_acceso"],
            "id_alumno" => $_SESSION["id_alumno"] ?? null,
            "id_profesor" => $_SESSION["id_profesor"] ?? null,
        ];
    }

    private function obtenerDatosVista(array $datos, string $rolUsuario, array $informacionProyecto, array $actividadesSeparadasSeguimientoTesis, array $actividadesConValidacionPendiente, string $cargo): array
    {
        $datos["semestre"] = $informacionProyecto["semestre"];
        $datos["cargo"] = $cargo;

        return [
            "titulo" => "Datos del proyecto",
            "rol_usuario" => $rolUsuario,
            "informacion_proyecto" => $informacionProyecto,
            "evaluaciones_proyecto" => $this->model->obtenerEvaluacionesProyecto($datos),
            "seguimiento_proyecto" => $this->seguimientoProductoModel->obtenerSeguimientoProducto($datos),
            "votos_proyecto" => $this->votacionModel->obtenerVotosProyecto($datos),
            "ya_voto" => $this->votacionModel->saberSiYaVoto($datos),
            "voto_docente" => $this->votacionModel->obtenerVotoDocente($datos),
            "resultados_votacion" => $this->votacionModel->obtenerResultadosVotacion($datos),
            "actividades_pendientes" => $actividadesSeparadasSeguimientoTesis["actividades_pendientes"],
            "actividades_en_curso" => $actividadesSeparadasSeguimientoTesis["actividades_en_curso"],
            "actividades_en_revision" => $actividadesSeparadasSeguimientoTesis["actividades_en_revision"],
            "actividades_aprobadas" => $actividadesSeparadasSeguimientoTesis["actividades_aprobadas"],
            "actividades_con_validacion_pendiente" => $actividadesConValidacionPendiente,
            "semestre" => $informacionProyecto["semestre"],
            "ya_califico" => $this->model->saberSiYaCalifico($datos),
            "cargo" => $cargo,
            "PROPIEDAD_OCULTO" => "_oculto"
        ];
    }

    public function editarObjetivoGeneral(): void
    {
        echo json_encode($this->model->editarObjetivoGeneral($_POST));
    }

    public function editarObjetivosEspecificos(): void
    {
        echo json_encode($this->model->editarObjetivosEspecificos($_POST));
    }

    public function habilitarDeshabilitarResultadosVotacion(): void
    {
        echo json_encode($this->model->habilitarDeshabilitarResultadosVotacion($_POST));
    }
}
