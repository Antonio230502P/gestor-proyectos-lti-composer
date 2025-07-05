<?php

session_start();
date_default_timezone_set('America/Mexico_City');
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . "/../Logs/errors.log");

require_once __DIR__ . "/../../vendor/autoload.php";

use Esti\GestorProyectosLti\Config\GeneralConfig;
use Esti\GestorProyectosLti\Core\App;

const URL = GeneralConfig::URL;
$app = new App();
