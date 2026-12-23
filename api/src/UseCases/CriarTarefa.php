<?php

namespace App\UseCases;

use App\Dtos\NovaTarefaDto;
use App\Repositories\TarefaRepository;

class CriarTarefa
{
    public function __construct(private TarefaRepository $repositorio = new TarefaRepository())
    {
    }

    public function execute(NovaTarefaDto $dto): void
    {
        $tarefas = $this->repositorio->todas();
        $tarefas[] = [
            'id' => $this->repositorio->proximoId(),
            'nome' => $dto->nome,
            'icone' => $dto->icone,
            'estrelas' => (int) $dto->estrelas,
            'feita' => false,
        ];
        $this->repositorio->salvarTodas($tarefas);
    }
}
