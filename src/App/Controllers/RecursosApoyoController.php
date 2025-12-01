<?php

namespace Esti\GestorProyectosLti\App\Controllers;

use Esti\GestorProyectosLti\Core\Controller;

class RecursosApoyoController extends Controller
{
    private const array SEMESTRES = ["5to", "6to", "7mo", "8vo", "9no"];

    public function cargarVista(): void
    {
        $iconos = [
            "pdf"  => "pdf-icon.png",
            "docx" => "word-icon.png",
            "doc"  => "word-icon.png",
            "pptx" => "powerpoint-icon.png",
            "ppt"  => "powerpoint-icon.png",
        ];

        $archivos = [];

        foreach ($this::SEMESTRES as $semestre) {
            $archivos[$semestre] = array_diff(
                scandir(directory: __DIR__ . "/../../public/documents/$semestre/"),
                [".", ".."]
            );
        }

        $this->cargarPagina(
            vista: "recursos-apoyo",
            verificarPermisos: fn(): bool => true,
            obtenerDatos: fn(): array => [
                "titulo" => "Recursos de apoyo",
                "semestre" => $this->verificarSiElUsuarioEsProfesorOAdministrador() ? "Todos" : $this->model->obtenerSemestre(["numero_cuenta" => $_SESSION["numero_cuenta"]]),
                "archivos" => $archivos,
                "iconos" => $iconos
            ]
        );
    }

    public function obtenerArchivos(): void
    {
        $archivos = [];

        foreach ($this::SEMESTRES as $semestre) {
            $ruta = __DIR__ . "/../../public/documents/$semestre/";
            if (is_dir($ruta)) {
                $listaArchivos = array_diff(scandir($ruta), [".", ".."]);

                foreach ($listaArchivos as $archivo) {
                    $nombreBase = pathinfo($archivo, PATHINFO_FILENAME);
                    $extension = strtolower(pathinfo($archivo, PATHINFO_EXTENSION));

                    if (!isset($archivos[$nombreBase])) {
                        $archivos[$nombreBase] = [
                            "semestres" => [],
                            "extension" => $extension
                        ];
                    }

                    // Evita duplicados de semestre
                    if (!in_array($semestre, $archivos[$nombreBase]["semestres"])) {
                        $archivos[$nombreBase]["semestres"][] = $semestre;
                    }
                }
            }
        }

        echo json_encode($archivos);
    }


    public function eliminarRecurso(): void
    {
        $archivo = $_POST["archivo"] ?? null;
        $archivoEliminado = false;

        foreach ($this::SEMESTRES as $semestre) {
            $rutaArchivo = __DIR__ . "/../../public/documents/$semestre/$archivo";
            try {
                if (file_exists($rutaArchivo)) {
                    unlink($rutaArchivo);
                    $archivoEliminado = true;
                }
            } catch (\Exception $e) {
                echo json_encode("Error al obtener la ruta del archivo: " . $e->getMessage());
                return;
            }
        }

        if (!$archivoEliminado) {
            echo json_encode("El archivo no existe: $archivo");
        } else {
            echo json_encode("Archivo eliminado");
        }
    }

    public function agregarRecurso(): void
    {
        $resultado = [];
        $estatus = 0;
        $mensaje = "";

        switch ($_SERVER["REQUEST_METHOD"]) {
            case "POST":
                if (isset($_FILES['archivo']) && $_FILES['archivo']['error'] == UPLOAD_ERR_OK) {
                    $tiposPermitidos = ['doc', 'docx', 'ppt', 'pptx', 'pdf'];
                    $nombreArchivo = basename($_FILES["archivo"]["name"]);
                    $extension = strtolower(pathinfo($nombreArchivo, PATHINFO_EXTENSION));

                    if (in_array($extension, $tiposPermitidos)) {
                        $semestres = json_decode($_POST["semestres"]);
                        $semestresNoValidos = [];
                        $semestresConErrores = [];

                        // Ruta temporal fija donde se guarda el archivo una sola vez
                        $rutaTemporal = __DIR__ . "/../../public/documents/temp_$nombreArchivo";
                        if (!move_uploaded_file($_FILES['archivo']['tmp_name'], $rutaTemporal)) {
                            $estatus = -1;
                            $mensaje = "Error al mover el archivo temporalmente.";
                            echo json_encode(["estatus" => $estatus, "mensaje" => $mensaje]);
                            return;
                        }

                        foreach ($semestres as $semestre) {
                            if (!in_array($semestre, $this::SEMESTRES)) {
                                $semestresNoValidos[] = $semestre;
                                continue;
                            }

                            $rutaDestino = __DIR__ . "/../../public/documents/$semestre/$nombreArchivo";

                            // Crear directorio si no existe
                            if (!is_dir(dirname($rutaDestino))) {
                                mkdir(dirname($rutaDestino), 0777, true);
                            }

                            // Copiar el archivo desde la ubicación temporal
                            if (!copy($rutaTemporal, $rutaDestino)) {
                                $semestresConErrores[] = $semestre;
                            }
                        }

                        // Eliminar archivo temporal
                        unlink($rutaTemporal);

                        if (count($semestresNoValidos) > 0) {
                            $estatus = -1;
                            $mensaje = "Los siguientes semestres no son válidos: " . implode(", ", $semestresNoValidos) . ".";
                        }

                        if (count($semestresConErrores) > 0) {
                            if ($estatus === -1) {
                                $mensaje .= "\n\n";
                            }
                            $estatus = -1;
                            $mensaje .= "Hubo errores al subir el archivo para los siguientes semestres: " . implode(", ", $semestresConErrores) . ".";
                        }

                        if ($estatus === 0) {
                            $estatus = 1;
                            $mensaje = "El archivo $nombreArchivo se ha subido exitosamente en todos los semestres seleccionados.";
                        }
                    } else {
                        $estatus = -1;
                        $mensaje = "Tipo de archivo no permitido. Solo se permiten archivos de Word, PowerPoint y PDF.";
                    }
                } else {
                    $estatus = -1;
                    $mensaje = "No se ha enviado ningún archivo o hubo un error en la carga.";
                }
                break;

            default:
                $estatus = -1;
                $mensaje = "Método de solicitud no válido.";
                break;
        }

        $resultado = ["estatus" => $estatus, "mensaje" => $mensaje];
        echo json_encode($resultado);
    }

    public function modificarRecurso(): void
    {
        $resultado = ["estatus" => -1, "mensaje" => ""];

        // Rutas base
        $document_root = __DIR__ . "/../../public/documents/";

        if ($_SERVER["REQUEST_METHOD"] !== "POST") {
            $resultado["mensaje"] = "Método de solicitud no válido.";
            echo json_encode($resultado);
            return;
        }

        // --- 1. Obtener y sanitizar datos de entrada ---

        $nombreOriginal = $_POST["nombre_original"] ?? null;
        $nuevoNombre = $_POST["nuevo_nombre"] ?? null;
        $semestresActuales = json_decode($_POST["semestres_actuales"] ?? '[]', true);
        $semestresNuevos = json_decode($_POST["semestres_nuevos"] ?? '[]', true);

        if (!$nombreOriginal || !$nuevoNombre) {
            $resultado["mensaje"] = "Faltan parámetros (nombreOriginal o nuevoNombre).";
            echo json_encode($resultado);
            return;
        }

        // Limpieza y validación de nombres
        $nombreOriginal = basename($nombreOriginal); // Asegura que no haya rutas
        $nuevoNombreLimpio = basename($nuevoNombre);

        // Obtener la extensión original para asegurar que se mantiene
        $extensionOriginal = strtolower(pathinfo($nombreOriginal, PATHINFO_EXTENSION));
        $extensionNueva = strtolower(pathinfo($nuevoNombreLimpio, PATHINFO_EXTENSION));

        if (empty($extensionOriginal) || $extensionOriginal !== $extensionNueva) {
            $resultado["mensaje"] = "El nombre del archivo debe mantener la extensión original ('$extensionOriginal').";
            echo json_encode($resultado);
            return;
        }

        // --- 2. Comparar Semestres para determinar acciones ---

        // Semestres donde el archivo debe ser COPIADO o RENOMBRADO (Nuevos - Intersección)
        $semestresParaAgregar = array_diff($semestresNuevos, $semestresActuales);

        // Semestres donde el archivo debe ser ELIMINADO (Actuales - Nuevos)
        $semestresParaEliminar = array_diff($semestresActuales, $semestresNuevos);

        $errores = [];

        // --- 3. PROCESO 1: Eliminar el archivo de los semestres que ya no le corresponden ---
        foreach ($semestresParaEliminar as $semestre) {
            if (!in_array($semestre, $this::SEMESTRES)) continue; // Evita semestres inválidos

            $rutaArchivo = $document_root . "$semestre/$nombreOriginal";

            if (file_exists($rutaArchivo)) {
                if (!unlink($rutaArchivo)) {
                    $errores[] = "Error al eliminar de $semestre.";
                }
            }
        }

        // --- 4. PROCESO 2: Renombrar o Mover el archivo en las carpetas de INTERSECCIÓN ---
        $semestresParaMantener = array_intersect($semestresActuales, $semestresNuevos);

        foreach ($semestresParaMantener as $semestre) {
            if (!in_array($semestre, $this::SEMESTRES)) continue;

            $rutaOriginal = $document_root . "$semestre/$nombreOriginal";
            $rutaNueva = $document_root . "$semestre/$nuevoNombreLimpio";

            // Solo se intenta renombrar si los nombres son diferentes
            if ($nombreOriginal !== $nuevoNombreLimpio && file_exists($rutaOriginal)) {
                if (!rename($rutaOriginal, $rutaNueva)) {
                    $errores[] = "Error al renombrar en $semestre.";
                }
            }
        }

        // --- 5. PROCESO 3: Copiar o Renombrar el archivo en las carpetas nuevas ---
        // (Semestres a los que se agrega el archivo: 8vo en el ejemplo)

        // Se necesita una fuente de archivo. Usamos el primer semestre que MANTIENE el archivo
        // o, si se cambia el nombre, el primer semestre que lo MANTIENE RENOMBRADO.
        $fuenteSemestre = count($semestresParaMantener) > 0 ? reset($semestresParaMantener) : null;

        // Si no hay semestres para mantener, buscamos un semestre actual para obtener la fuente (si aún existe)
        if (!$fuenteSemestre && count($semestresActuales) > 0) {
            $fuenteSemestre = reset($semestresActuales);
        }

        $nombreFuente = ($nombreOriginal !== $nuevoNombreLimpio && $fuenteSemestre) ? $nuevoNombreLimpio : $nombreOriginal;

        if ($fuenteSemestre) {
            $rutaFuente = $document_root . "$fuenteSemestre/$nombreFuente";
        } else {
            // En un caso extremo donde no hay semestres actuales, necesitamos que el usuario 
            // vuelva a subir el archivo, o no se puede hacer la operación.
            $resultado["mensaje"] = "No se pudo encontrar una copia de origen del archivo.";
            echo json_encode($resultado);
            return;
        }


        foreach ($semestresParaAgregar as $semestre) {
            if (!in_array($semestre, $this::SEMESTRES)) continue; // Evita semestres inválidos

            $rutaDestino = $document_root . "$semestre/$nuevoNombreLimpio";

            // 5.1 Crear directorio si no existe
            if (!is_dir(dirname($rutaDestino))) {
                mkdir(dirname($rutaDestino), 0777, true);
            }

            // 5.2 Copiar el archivo desde la ruta fuente
            if (file_exists($rutaFuente)) {
                if (!copy($rutaFuente, $rutaDestino)) {
                    $errores[] = "Error al copiar a $semestre.";
                }
            } else {
                $errores[] = "Error: El archivo fuente no existe en la carpeta $fuenteSemestre.";
                break; // Detener la copia si la fuente falla
            }
        }

        // --- 6. Concluir y reportar ---

        if (empty($errores)) {
            $resultado["estatus"] = 1;
            $resultado["mensaje"] = "El recurso '$nombreOriginal' ha sido modificado exitosamente a '$nuevoNombreLimpio' en los semestres seleccionados.";
            // Aquí deberías actualizar tu base de datos con el nuevo nombre y semestres

        } else {
            // Si hay errores, se pone estatus -1 y se listan los problemas
            $resultado["estatus"] = -1;
            $resultado["mensaje"] = "La modificación se completó con algunos errores:\n" . implode("\n", $errores);
        }

        echo json_encode($resultado);
    }
}
