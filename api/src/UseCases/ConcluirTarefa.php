<?php

namespace App\UseCases;

use App\Repositories\TarefaRepository;

class ConcluirTarefa
{
    public function __construct(private TarefaRepository $repositorio = new TarefaRepository())
    {
    }

    public function execute(int $id): ?array
    {
        $tarefas = $this->repositorio->todas();
        foreach ($tarefas as &$tarefa) {
            if ($tarefa['id'] === $id && !$tarefa['feita']) {
                $tarefa['feita'] = true;
                $this->repositorio->salvarTodas($tarefas);
                return $tarefa;
            }
        }
        return null;
    }
}
