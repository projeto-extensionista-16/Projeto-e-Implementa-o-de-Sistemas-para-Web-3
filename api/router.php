<?php

// Roteador só para desenvolvimento: /api vai para a API, o resto é servido de app/.
$caminho = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (str_starts_with($caminho, '/api')) {
    require __DIR__ . '/public/index.php';
    return true;
}
return false;
