<?php

namespace Esti\GestorProyectosLti\Config;

class DatabaseConfig
{
    public const string HOST = "localhost"; //Si trabajas con XAMPP, WAMP o alguna instalación local de apache utilizar localhost, si utilizas Docker, utilizar el nombre del contenedor MySQL
    public const string DB = "proyectos_terminales_lti";
    public const string USER = "root";
    public const string PASSWORD = "QgiLAgj9hwst9MX_BQG2";
    public const string CHARSET = "utf8mb4";
    public const int PORT = 3306;
}
