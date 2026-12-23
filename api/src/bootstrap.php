<?php

session_start();

spl_autoload_register(function (string $classe): void {
    $caminho = __DIR__ . '/' . str_replace(['App\\', '\\'], ['', '/'], $classe) . '.php';
    if (is_file($caminho)) {
        require $caminho;
    }
});
