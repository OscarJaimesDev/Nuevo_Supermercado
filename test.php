<?php
require_once "backend/config/conexion.php";

$stmt = $conexion->prepare("SELECT * FROM productos");
$stmt->execute();   

$productos = $stmt->fetchAll(PDO::FETCH_ASSOC);

foreach ($productos as $producto) {
    echo "<h1>" . $producto["nombre"] . "</h1>";
    echo "<p>Precio: " . $producto["precio"] . "</p>"; 
    echo "<p>Stock: " . $producto["stock"] . "</p>"; 
     echo "<p>Descripción: " . $producto["descripcion"] . "</p>"; 
    echo "<hr>"; 
}
echo "Conectado correctamente :)"; 
?>