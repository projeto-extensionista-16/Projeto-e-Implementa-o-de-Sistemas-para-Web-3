<?php

namespace App\UseCases;

use App\Repositories\TarefaRepository;

class ListarTarefas
{
    public function __construct(private TarefaRepository $repositorio = new TarefaRepository())
    {
    }

    public function execute(): array
    {
        $tarefas = $this->repositorio->todas();
        $total = array_sum(array_map(fn ($t) => $t['feita'] ? $t['estrelas'] : 0, $tarefas));
        return ['tarefas' => $tarefas, 'total' => $total];
    }
}
