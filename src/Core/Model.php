<?php

namespace Esti\GestorProyectosLti\Core;

use Esti\GestorProyectosLti\App\Helpers\DatabaseHelper;

class Model{
    protected $db;
    protected $dbHelper;

    public function __construct(){
        $this->db = new Database();
        $this->dbHelper = new DatabaseHelper(baseDeDatos: $this->db);
    }
}
