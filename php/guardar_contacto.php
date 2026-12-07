<?php
// Recibe el formulario de contacto y guarda los datos en data/contactos.txt
// sin borrar los mensajes anteriores (FILE_APPEND).

date_default_timezone_set('America/Bogota');

$paginaContacto = '../pages/contacto.html';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header("Location: $paginaContacto");
    exit;
}

// Limpia un campo de una línea: quita espacios y saltos de línea
function limpiarLinea(string $valor): string
{
    return trim(str_replace(["\r", "\n"], ' ', $valor));
}

$nombre  = limpiarLinea($_POST['nombre'] ?? '');
$correo  = limpiarLinea($_POST['correo'] ?? '');
$mensaje = trim(str_replace("\r\n", "\n", $_POST['mensaje'] ?? ''));

// Se valida también aquí, por si alguien envía el formulario sin JavaScript
if ($nombre === '' || $mensaje === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL)) {
    header("Location: $paginaContacto?estado=error");
    exit;
}

$carpeta = __DIR__ . '/../data';
if (!is_dir($carpeta)) {
    mkdir($carpeta, 0755, true);
}

$registro  = "----------------------------------------\n";
$registro .= 'Fecha: ' . date('Y-m-d H:i:s') . "\n";
$registro .= "Nombre: $nombre\n";
$registro .= "Correo: $correo\n";
$registro .= "Mensaje:\n$mensaje\n\n";

// FILE_APPEND agrega al final del archivo; LOCK_EX evita que dos envíos se mezclen
$guardado = file_put_contents("$carpeta/contactos.txt", $registro, FILE_APPEND | LOCK_EX);

header('Location: ' . $paginaContacto . '?estado=' . ($guardado === false ? 'error' : 'ok'));
exit;
