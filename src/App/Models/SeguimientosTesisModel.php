<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;

class SeguimientosTesisModel extends Model
{
    public function obtenerActividadesConValidacionPendiente(array $datos): array
    {
        $parametros["id_proyecto"] = $datos["id_proyecto"];

        $sql = "SELECT
                    a.id_apartado_tesis apartado_numero,
                    s.apartado_tesis apartado_texto,
                    a.veredicto_director,
                    a.veredicto_sinodal_1,
                    a.veredicto_sinodal_2,
                    a.veredicto_codirector
                FROM
                    aprobaciones_pendientes a
                INNER JOIN
                    seguimientos_tesis s
                        ON a.id_apartado_tesis = s.id
                INNER JOIN
                    proyectos p
                        ON s.id_proyecto = p.id
                WHERE
                    s.id_proyecto = :id_proyecto;";

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function saberSiElApartadoYaFueRevisado(array $datos): mixed
    {
        $sql = "SELECT fn_saber_si_el_apartado_de_tesis_ya_fue_revisado(:id_apartado_tesis) el_apartado_ya_fue_revisado;";

        $parametros["id_apartado_tesis"] = $datos["id_apartado_tesis"];

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function aprobarRechazarAvancesTesis(array $datos): bool
    {
        $sql = "CALL sp_aprobar_o_rechazar_avances_tesis(:id_seguimiento, :id_proyecto, :docente, :veredicto)";

        $parametros = [
            "id_seguimiento" => $datos["id_seguimiento"],
            "id_proyecto" => $datos["id_proyecto"],
            "docente" => $datos["docente"],
            "veredicto" => $datos["veredicto"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function eliminarActividadPendiente(array $datos): bool
    {
        $sql = "DELETE FROM
                    aprobaciones_pendientes
                WHERE
                    id_apartado_tesis = :id_apartado_tesis";

        return $this->dbHelper->insertarActualizarOEliminar($sql, ["id_apartado_tesis" => $datos["id_apartado_tesis"]]);
    }

    public function editarEnlaceTesis(array $datos): bool
    {
        $sql = "UPDATE
                    proyectos
                SET
                    enlace_tesis = :enlace_tesis
                WHERE
                    id = :id_proyecto";

        $parametros = [
            "enlace_tesis" => $datos["enlace_tesis"],
            "id_proyecto" => $datos["id_proyecto"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function cambiarEstadoActividad(array $datos): bool
    {
        $sql = "UPDATE
                    seguimientos_tesis
                SET
                    estado_apartado_tesis = :estado_apartado_tesis
                WHERE
                    id = :id_seguimiento_tesis";

        $parametros = [
            "estado_apartado_tesis" => $datos["estado_apartado_tesis"],
            "id_seguimiento_tesis" => $datos["id_seguimiento_tesis"]
        ];

        return $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function obtenerSeguimientoTesis(array $datos): array
    {
        $sql = "SELECT * FROM seguimientos_tesis WHERE id_proyecto = :id_proyecto;";

        $parametros["id_proyecto"] = $datos["id_proyecto"];

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );
    }
}
