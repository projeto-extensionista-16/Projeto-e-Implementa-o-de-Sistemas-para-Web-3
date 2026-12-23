<?php

require __DIR__ . '/../src/bootstrap.php';

use App\Dtos\NovaTarefaDto;
use App\UseCases\AutenticarResponsavel;
use App\UseCases\ConcluirTarefa;
use App\UseCases\CriarTarefa;
use App\UseCases\ListarTarefas;

header('Content-Type: application/json; charset=utf-8');

function responder(int $status, array $dados = []): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

function exigirLogin(): void
{
    if (empty($_SESSION['responsavel'])) {
        responder(401, ['erro' => 'Faça login para continuar.']);
    }
}

$metodo = $_SERVER['REQUEST_METHOD'];
$caminho = rtrim(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
$corpo = json_decode(file_get_contents('php://input'), true);
$corpo = is_array($corpo) ? $corpo : [];

if ($metodo === 'POST' && $caminho === '/api/login') {
    $ok = (new AutenticarResponsavel())->execute(trim($corpo['email'] ?? ''), (string) ($corpo['senha'] ?? ''));
    $ok ? responder(200, ['email' => $_SESSION['responsavel']])
        : responder(401, ['erro' => 'E-mail ou senha incorretos. Confira os dados e tente de novo.']);
}

if ($metodo === 'POST' && $caminho === '/api/logout') {
    session_destroy();
    responder(204);
}

if ($metodo === 'GET' && $caminho === '/api/sessao') {
    exigirLogin();
    responder(200, ['email' => $_SESSION['responsavel']]);
}

if ($metodo === 'GET' && $caminho === '/api/tarefas') {
    exigirLogin();
    responder(200, (new ListarTarefas())->execute());
}

if ($metodo === 'POST' && $caminho === '/api/tarefas') {
    exigirLogin();
    $dto = new NovaTarefaDto($corpo);
    $erros = $dto->erros();
    if ($erros) {
        responder(422, ['erros' => $erros]);
    }
    (new CriarTarefa())->execute($dto);
    responder(201);
}

if ($metodo === 'POST' && preg_match('#^/api/tarefas/(\d+)/concluir$#', $caminho, $m)) {
    exigirLogin();
    $tarefa = (new ConcluirTarefa())->execute((int) $m[1]);
    $tarefa ? responder(200, ['tarefa' => $tarefa] + (new ListarTarefas())->execute())
            : responder(404, ['erro' => 'Tarefa não encontrada ou já concluída.']);
}

responder(404, ['erro' => 'Rota não encontrada.']);
