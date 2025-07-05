<?php

namespace Esti\GestorProyectosLti\App\Models;

use Esti\GestorProyectosLti\Core\Model;
use InvalidArgumentException;

class RubricaModel extends Model
{
    public function obtenerApartadosRubrica(array $datos): array
    {
        $sql = "SELECT
                    apartado_rubrica, ponderacion_apartado_rubrica,
                    tipo_proyecto_rubrica,
                    COUNT(*)
                FROM
                    {$datos["rubrica"]}
                GROUP BY
                    apartado_rubrica,
                    tipo_proyecto_rubrica,ponderacion_apartado_rubrica;";

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql
        );
    }

    public function obtenerCriteriosApartado(array $datos): array
    {
        $sql = "SELECT * FROM {$datos["rubrica"]} WHERE apartado_rubrica ";
        $parametros = [];
        
        if($datos["apartado"] === null){
            $sql .= "IS NULL";
        } else{
            $sql .= "= :apartado";
            $parametros["apartado"] = $datos["apartado"];
        }

        return $this->dbHelper->obtenerVariosRegistros(
            sentencia: $sql,
            parametros: $parametros
        );
    }

    public function modificarRubrica(array $datos): bool
    {
        $rubrica = match ($datos["semestre"]) {
            "5" => "rubrica_5to",
            "6" => "rubrica_6to",
            "7" => "rubrica_7mo",
            "8" => "rubrica_8vo",
            "9" => "rubrica_9no",
            default => throw new InvalidArgumentException(message: "Semestre no valido: {$datos["semestre"]}")
        };

        $sql = "DELETE FROM $rubrica;";

        $rubricaEliminada = $this->dbHelper->insertarActualizarOEliminar(
            sentencia: $sql
        );
        $exito = true;

        if ($rubricaEliminada) {
            foreach ($datos["criterios"] as $criterio) {
                $sql = "INSERT INTO
                            $rubrica
                        VALUES (
                            NULL,
                            :criterio,
                            :ponderacion_criterio,
                            :opcion_1, :puntos_opcion_1,
                            :opcion_2, :puntos_opcion_2,
                            :opcion_3, :puntos_opcion_3,
                            :opcion_4, :puntos_opcion_4,
                            :opcion_5, :puntos_opcion_5,
                            :apartado_rubrica, :ponderacion_apartado_rubrica,
                            :tipo_proyecto_apartado_rubrica
                        );";

                $parametros = [
                    "criterio" => $criterio["criterio"],
                    "ponderacion_criterio" => $criterio["ponderacion_criterio"],
                    "opcion_1" => $criterio["opcion_1"],
                    "puntos_opcion_1" => $criterio["puntos_opcion_1"],
                    "opcion_2" => $criterio["opcion_2"],
                    "puntos_opcion_2" => $criterio["puntos_opcion_2"],
                    "opcion_3" => $criterio["opcion_3"],
                    "puntos_opcion_3" => $criterio["puntos_opcion_3"],
                    "opcion_4" => $criterio["opcion_4"],
                    "puntos_opcion_4" => $criterio["puntos_opcion_4"],
                    "opcion_5" => $criterio["opcion_5"],
                    "puntos_opcion_5" => $criterio["puntos_opcion_5"],
                    "apartado_rubrica" => $criterio["apartado_rubrica"],
                    "tipo_proyecto" => $criterio["tipo_proyecto"],
                    "ponderacion_apartado" => $criterio["ponderacion_apartado"]
                ];

                $exito = $exito && $this->dbHelper->insertarActualizarOEliminar(
                    sentencia: $sql,
                    parametros: $parametros
                );
            }
            return $exito;
        } else {
            return $rubricaEliminada;
        }
    }
}
