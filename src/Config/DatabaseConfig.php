<?php

namespace Esti\GestorProyectosLti\Config;

class DatabaseConfig
{
    public static string $host;
    public static string $db;
    public static string $user;
    public static string $password;
    public static int $port;

    public const string CHARSET = "utf8mb4";

    public static function init(): void
    {
        self::$host = getenv('DB_HOST') ?: '';
        self::$db = getenv('DB_NAME') ?: '';
        self::$user = getenv('DB_USER') ?: '';
        self::$password = getenv('DB_PASSWORD') ?: '';
        self::$port = (int)(getenv('DB_PORT') ?: "0");
    }
}
