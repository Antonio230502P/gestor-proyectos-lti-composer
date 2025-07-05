<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\App\Services\CorreoService;
use Esti\GestorProyectosLti\Core\Controller;

class CorreoController extends Controller
{
    private const CAMPOS = [
        "correo_para_docentes",
        "id_proyecto",
        "nombre_apartado",
        "enlace_tesis",
        "nombre_alumno_1",
        "correo_alumno_1",
        "nombre_alumno_2",
        "correo_alumno_2",
        "nombre_director",
        "correo_director",
        "nombre_codirector",
        "correo_codirector",
        "nombre_sinodal_1",
        "correo_sinodal_1",
        "nombre_sinodal_2",
        "correo_sinodal_2"
    ];
    private CorreoService $correoService;

    public function __construct()
    {
        parent::__construct();
        $this->correoService = new CorreoService();
    }

    private function obtenerDestinatorios($datosCorreo): array
    {
        $miembrosProyecto = [
            "director",
            "codirector",
            "sinodal_1",
            "sinodal_2",
            "alumno_1",
            "alumno_2"
        ];
        $destinatarios = [];

        foreach ($miembrosProyecto as $miembro) {
            $correo = $datosCorreo["correo_$miembro"];
            if ($correo !== null) {
                array_push(
                    $destinatarios, // Arreglo
                    [ // Elemento a agregar
                        "nombre" => $datosCorreo["nombre_$miembro"],
                        "email" => $correo
                    ]
                );
            }
        }

        return $destinatarios;
    }

    private function convertirHtmlATextoPlano($html): String
    {
        $textoPlano = strip_tags(
            string: $html
        );

        $textoPlano = str_replace(
            search: ["\r", "\n", "\t"],
            replace: ' ',
            subject: $textoPlano
        );

        $textoPlano = preg_replace(
            pattern: '/\s+/',
            replacement: ' ',
            subject: $textoPlano
        );

        return $textoPlano;
    }

    private function obtenerContenidoCorreo(array $datosCorreo): array
    {
        $contenidoCorreo = [];

        $bodyCorreo = "<p>Buen día, {$datosCorreo["nombre"]}. <br><br>";

        if ($datosCorreo["correo_para_docentes"]) {
            $bodyCorreo .= (isset($datosCorreo["nombre_alumno_1"]) && isset($datosCorreo["nombre_alumno_2"]) ?
                "Los alumnos {$datosCorreo["nombre_alumno_1"]} y {$datosCorreo["nombre_alumno_2"]} han " : // Si el proyecto es de dos alumnos
                "El alumno {$datosCorreo["nombre_alumno_1"]} ha ") . // Si el proyecto es de un alumno
                "mandado a revisión el apartado <strong>'{$datosCorreo["nombre_apartado"]}'</strong>. Por favor revise las modificaciones realizadas en el siguiente enlace y coloque sus respectivas observaciones:<br>
                <a href='{$datosCorreo["enlace_tesis"]}'>{$datosCorreo["enlace_tesis"]}</a></p>";
        } else {
            $bodyCorreo .= "Tu director y sinodales han terminado de revisar el apartado <strong>'{$datosCorreo["nombre_apartado"]}'</strong> de tu tesis. Accede al siguiente enlace para saber si el apartado fue aprobado o rechazado, y atender las correspondientes observaciones de tus docentes.<br>
                <a href='https://coordinacionlti.serv00.net/?id={$datosCorreo["id_proyecto"]}'>https://coordinacionlti.serv00.net/?id={$datosCorreo["id_proyecto"]}</a>";
        }

        $contenidoCorreo["html"] = "
            <!DOCTYPE html>
            <html lang='es'>
            <head>
                <meta charset='UTF-8'>
                <meta name='viewport' content='width=device-width, initial-scale=1.0'>
                <title>{$datosCorreo["asunto"]}</title>
            </head>
            <body>
                $bodyCorreo
            </body>
            </html>";

        $contenidoCorreo["texto_plano"] = $this->convertirHtmlATextoPlano(
            html: $contenidoCorreo["html"]
        );

        return $contenidoCorreo;
    }

    public function enviarCorreo(): void
    {
        $datosCorreo = $this->obtenerDatos(
            campos: $this::CAMPOS
        );

        $destinatarios = $this->obtenerDestinatorios(
            datosCorreo: $datosCorreo
        );

        $datosCorreo["asunto"] = $datosCorreo["correo_para_docentes"] ?
            "Apartado en revisión" :
            "Apartado revisado";

        foreach ($destinatarios as $destinatario) {
            $datosCorreo["nombre"] = $destinatario["nombre"];
            $contenidoCorreo = $this->obtenerContenidoCorreo(
                datosCorreo: $datosCorreo
            );

            $this->correoService->enviarCorreo(
                email: $destinatario["email"],
                nombre: $datosCorreo["nombre"],
                asunto: $datosCorreo["asunto"],
                contenidoHTML: $contenidoCorreo["html"],
                contenidoTexto: $contenidoCorreo["texto_plano"]
            );
        }
    }
}
