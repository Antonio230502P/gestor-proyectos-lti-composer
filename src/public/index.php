<?php

session_start();
date_default_timezone_set(timezoneId: 'America/Mexico_City');
error_reporting(error_level: E_ALL);
ini_set(option: 'display_errors', value: 0);
ini_set(option: 'log_errors', value: 1);
ini_set(option: 'error_log', value: __DIR__ . "/../Logs/errors.log");

require_once __DIR__ . "/../../vendor/autoload.php"; // NOSONAR: La regla de importar un archivo con use en lugar de con require_once no aplica con archivos autoload.php

use Esti\GestorProyectosLti\Config\GeneralConfig;
use Esti\GestorProyectosLti\Config\DatabaseConfig;
use Esti\GestorProyectosLti\Config\EmailConfig;

use Esti\GestorProyectosLti\Core\App;

DatabaseConfig::init();
EmailConfig::init();

const URL = GeneralConfig::URL;
$app = new App();
