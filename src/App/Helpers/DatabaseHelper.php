<?php

namespace Esti\GestorProyectosLti\App\Helpers;

use PDO;
use PDOException;
use PDOStatement;

class DatabaseHelper
{
    private $baseDeDatos;

    public function __construct($baseDeDatos)
    {
        $this->baseDeDatos = $baseDeDatos;
    }

    private function generarMensajeError(string $accion, string $sentencia, PDOException $excepcion): string
    {
        return "Error al $accion la sentencia:
                \n\n$sentencia
                \n\n{$excepcion->getMessage()}";
    }

    private function prepararSentencia(string $sentencia): PDOStatement
    {
        try {
            $pdo = $this->baseDeDatos->connect();
            return $pdo->prepare($sentencia);
        } catch (PDOException $excepcion) {
            throw new PDOException(
                message: $this->generarMensajeError(
                    accion: "preparar",
                    excepcion: $excepcion,
                    sentencia: $sentencia
                ),
                code: (int) $excepcion->getCode()
            );
        }
    }

    public function obtenerVariosRegistros(string $sentencia, array $parametros = []): array
    {
        try {
            $sentenciaPreparada = $this->prepararSentencia(sentencia: $sentencia);
            $sentenciaPreparada->execute(params: $parametros);
            return $sentenciaPreparada->fetchAll(mode: PDO::FETCH_ASSOC);
        } catch (PDOException $excepcion) {
            throw new PDOException(
                message: $this->generarMensajeError(
                    accion: "ejecutar",
                    excepcion: $excepcion,
                    sentencia: $sentencia
                ),
                code: (int) $excepcion->getCode()
            );
        }
    }

    public function obtenerUnRegistro(string $sentencia, array $parametros = []): mixed
    {
        try {
            $sentenciaPreparada = $this->prepararSentencia(sentencia: $sentencia);
            $sentenciaPreparada->execute(params: $parametros);
            return $sentenciaPreparada->fetch(mode: PDO::FETCH_ASSOC);
        } catch (PDOException $excepcion) {
            throw new PDOException(
                message: $this->generarMensajeError(
                    accion: "ejecutar",
                    excepcion: $excepcion,
                    sentencia: $sentencia
                ),
                code: (int) $excepcion->getCode()
            );
        }
    }

    public function insertarActualizarOEliminar(string $sentencia, array $parametros = []): bool
    {
        try {
            $sentenciaPreparada = $this->prepararSentencia(sentencia: $sentencia);
            return $sentenciaPreparada->execute(params: $parametros);
        } catch (PDOException $excepcion) {
            throw new PDOException(
                message: $this->generarMensajeError(
                    accion: "ejecutar",
                    excepcion: $excepcion,
                    sentencia: $sentencia
                ),
                code: (int) $excepcion->getCode()
            );
        }
    }
}
