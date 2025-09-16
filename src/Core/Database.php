<?php

namespace Esti\GestorProyectosLti\Core;

use Esti\GestorProyectosLti\Config\DatabaseConfig;
use PDO;
use PDOException;

class Database
{
    private $host;
    private $db;
    private $user;
    private $password;
    private $charset;

    public function __construct()
    {
        $this->host = DatabaseConfig::$host;
        $this->db = DatabaseConfig::$db;
        $this->user = DatabaseConfig::$user;
        $this->password = DatabaseConfig::$password;
        $this->charset = DatabaseConfig::CHARSET;
    }

    public function connect(): ?PDO
    {
        try {

            $connection = "mysql:host=$this->host;dbname=$this->db;charset=$this->charset";
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_EMULATE_PREPARES => false
            ];
            return new PDO(
                dsn: $connection,
                username: $this->user,
                password: $this->password,
                options: $options
            );
        } catch (PDOException $e) {
            print_r('Error connection: ' . $e->getMessage());
            throw new PDOException('Connection failed: ' . $e->getMessage());
        }
    }
}
