<?php

namespace Esti\GestorProyectosLti\Config;

class EmailConfig{
    public static string $host;
    public static string $email;
    public static string $password;
    public static string $encryption;
    public static int $port;
    public const string USERNAME = "Gestor de Proyectos LTI";

    public static function init(): void
    {
        self::$host = getenv('EMAIL_HOST') ?: '';
        self::$email = getenv('EMAIL_ADDRESS') ?: '';
        self::$password = getenv('EMAIL_PASSWORD') ?: '';
        self::$encryption = getenv('EMAIL_ENCRYPTION') ?: '';
        self::$port = (int)(getenv('EMAIL_PORT') ?: "0");
    }
}
