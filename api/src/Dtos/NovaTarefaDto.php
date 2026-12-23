<?php

namespace App\Dtos;

class NovaTarefaDto
{
    public const ICONES = ['escova' => 'Escovar os dentes', 'cama' => 'Arrumar a cama', 'livro' => 'Estudar ou ler', 'urso' => 'Guardar os brinquedos'];

    public string $nome;
    public string $icone;
    public string $estrelas;

    public function __construct(array $dados)
    {
        $this->nome = trim($dados['nome'] ?? '');
        $this->estrelas = (string) ($dados['estrelas'] ?? '');
        $this->icone = isset(self::ICONES[$dados['icone'] ?? '']) ? $dados['icone'] : 'urso';
    }

    public function erros(): array
    {
        $erros = [];
        if ($this->nome === '' || preg_match_all('/./u', $this->nome) > 40) {
            $erros['nome'] = 'Digite o nome da tarefa com até 40 letras.';
        }
        if (!ctype_digit($this->estrelas) || (int) $this->estrelas < 1 || (int) $this->estrelas > 5) {
            $erros['estrelas'] = 'Escolha de 1 a 5 estrelas.';
        }
        return $erros;
    }
}
