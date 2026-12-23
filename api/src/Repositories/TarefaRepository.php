<?php

namespace App\Repositories;

class TarefaRepository
{
    public function todas(): array
    {
        if (!isset($_SESSION['tarefas'])) {
            $_SESSION['tarefas'] = [
                ['id' => 1, 'nome' => 'Escovar os dentes', 'icone' => 'escova', 'estrelas' => 1, 'feita' => false],
                ['id' => 2, 'nome' => 'Arrumar a cama', 'icone' => 'cama', 'estrelas' => 2, 'feita' => false],
                ['id' => 3, 'nome' => 'Fazer a lição', 'icone' => 'livro', 'estrelas' => 3, 'feita' => false],
            ];
        }
        return $_SESSION['tarefas'];
    }

    public function salvarTodas(array $tarefas): void
    {
        $_SESSION['tarefas'] = $tarefas;
    }

    public function proximoId(): int
    {
        return count($this->todas()) + 1;
    }
}
