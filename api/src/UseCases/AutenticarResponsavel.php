<?php

namespace App\UseCases;

class AutenticarResponsavel
{
    public function execute(string $email, string $senha): bool
    {
        if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($senha) < 6) {
            return false;
        }
        $_SESSION['responsavel'] = $email;
        return true;
    }
}
