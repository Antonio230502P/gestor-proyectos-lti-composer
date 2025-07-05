<?php

namespace Esti\GestorProyectosLti\App\Services;

use UnexpectedValueException;

class ProyectoService
{
    public function obtenerActividadesSeparadas(array $seguimiento, array $actividadesConValidacionPendiente, string $cargo): array
    {
        $actividadesPendientes = [];
        $actividadesEnCurso = [];
        $actividadesEnRevision = [];
        $actividadesAprobadas = [];

        foreach ($seguimiento as $actividad) {
            switch ($actividad["estado_apartado_tesis"]) {
                case "P":
                    $actividadesPendientes[] = $actividad;
                    break;
                case "C":
                    $actividadesEnCurso[] = $actividad;
                    break;
                case "R":
                    $yaFueRevisada = $this->verificarSiYaFueRevisadaLaActividad($actividad, $actividadesConValidacionPendiente, $cargo);
                    if (!$yaFueRevisada) {
                        $actividadesEnRevision[] = $actividad;
                    }
                    break;
                case "A":
                    $actividadesAprobadas[] = $actividad;
                    break;
                default:
                    throw new UnexpectedValueException("Estado de la actividad no valido: " . $actividad['estado_apartado_tesis']);
            }
        }

        return [
            "actividades_pendientes" => $actividadesPendientes,
            "actividades_en_curso" => $actividadesEnCurso,
            "actividades_en_revision" => $actividadesEnRevision,
            "actividades_aprobadas" => $actividadesAprobadas,
        ];
    }

    private function verificarSiYaFueRevisadaLaActividad($actividad, $actividadesConValidacionPendiente, $cargo): bool
    {
        foreach ($actividadesConValidacionPendiente as $actividadPendiente) {
            if ($actividadPendiente["apartado_numero"] == $actividad["id_seguimiento"]) {
                return match ($cargo) {
                    "Director" => $actividadPendiente["veredicto_director"] !== null,
                    "Sinodal 1" => $actividadPendiente["veredicto_sinodal1"] !== null,
                    "Sinodal 2" => $actividadPendiente["veredicto_sinodal2"] !== null,
                    default => false,
                };
            }
        }
        return false;
    }
}
