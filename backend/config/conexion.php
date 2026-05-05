<?php
$host = "localhost"; 
$db = "ElAhorro";
$user = "root";
$pass = "";

//si falla la conexión, no rompe todo, se captura el error
try { 
    //DSN (Cadena de Concexión)
    $conexion = new PDO("mysql:host=$host;dbname=$db;charset=utf8", $user, $pass);

    // Configuración importante 
    $conexion->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

} catch (PDOException $e){
    die("Error de conexión" . $e->getMessage());
}
?>