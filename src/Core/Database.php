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
        $this->host = DatabaseConfig::HOST;
        $this->db = DatabaseConfig::DB;
        $this->user = DatabaseConfig::USER;
        $this->password = DatabaseConfig::PASSWORD;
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
            $pdo = new PDO(
                dsn: $connection,
                username: $this->user,
                password: $this->password,
                options: $options
            );

            return $pdo;
        } catch (PDOException $e) {
            print_r('Error connection: ' . $e->getMessage());
            throw new PDOException('Connection failed: ' . $e->getMessage());
        }
    }
}
