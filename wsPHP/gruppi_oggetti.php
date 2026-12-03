<?php

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

require_once __DIR__ . '/db.inc.php';

function respond($body, $status = 200)
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function positiveId($value)
{
    $id = filter_var($value, FILTER_VALIDATE_INT);
    return $id !== false && $id > 0 ? $id : null;
}

function textLength($value)
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

function validateGroupInput($request)
{
    $nome = trim((string)($request['nomegruppo'] ?? ''));
    $descrizione = trim((string)($request['pdescrizione'] ?? ''));
    $rawIds = $request['IDoggetti'] ?? null;

    if ($nome === '' || textLength($nome) > 150) {
        throw new InvalidArgumentException('Il nome del gruppo è obbligatorio (massimo 150 caratteri).');
    }
    if ($descrizione === '' || textLength($descrizione) > 1024) {
        throw new InvalidArgumentException('L’esito speciale è obbligatorio (massimo 1024 caratteri).');
    }
    if (!is_array($rawIds) || count($rawIds) < 2) {
        throw new InvalidArgumentException('Un gruppo deve contenere almeno due oggetti.');
    }

    $ids = [];
    foreach ($rawIds as $value) {
        $id = positiveId($value);
        if ($id === null) {
            throw new InvalidArgumentException('La selezione contiene un oggetto non valido.');
        }
        $ids[] = $id;
    }
    if (count(array_unique($ids)) !== count($ids)) {
        throw new InvalidArgumentException('Lo stesso oggetto non può essere inserito più volte nel gruppo.');
    }

    return [$nome, $descrizione, $ids];
}

function verifyObjectsExist($db, $ids)
{
    $idList = implode(',', array_map('intval', $ids));
    $result = mysqli_query($db, 'SELECT IDoggetto FROM oggetti WHERE IDoggetto IN (' . $idList . ')');
    if (!$result) {
        throw new RuntimeException('Impossibile verificare gli oggetti selezionati.');
    }

    $found = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $found[] = (int)$row['IDoggetto'];
    }
    if (count($found) !== count($ids)) {
        throw new InvalidArgumentException('Uno o più oggetti selezionati non esistono.');
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['ok' => false, 'errore' => 'Metodo non supportato.'], 405);
}

$request = json_decode(file_get_contents('php://input'), true);
if (!is_array($request)) {
    respond(['ok' => false, 'errore' => 'Richiesta JSON non valida.'], 400);
}

$azione = $request['azione'] ?? '';
$transactionStarted = false;

try {
    if ($azione === 'lista') {
        $result = mysqli_query(
            $db,
            'SELECT g.IDgruppo, g.nomegruppo, g.pdescrizione, m.IDoggetto, o.nome
             FROM gruppi_oggetti g
             INNER JOIN gruppi_oggetti_membri m ON m.IDgruppo = g.IDgruppo
             INNER JOIN oggetti o ON o.IDoggetto = m.IDoggetto
             ORDER BY g.IDgruppo, o.nome'
        );
        if (!$result) {
            throw new RuntimeException('Impossibile caricare i gruppi.');
        }

        $gruppi = [];
        while ($row = mysqli_fetch_assoc($result)) {
            $groupId = (int)$row['IDgruppo'];
            if (!isset($gruppi[$groupId])) {
                $gruppi[$groupId] = [
                    'IDgruppo' => $groupId,
                    'nomegruppo' => $row['nomegruppo'],
                    'pdescrizione' => $row['pdescrizione'],
                    'oggetti' => []
                ];
            }
            $gruppi[$groupId]['oggetti'][] = [
                'IDoggetto' => (int)$row['IDoggetto'],
                'nome' => $row['nome']
            ];
        }
        respond(['ok' => true, 'gruppi' => array_values($gruppi)]);
    }

    if ($azione === 'crea' || $azione === 'modifica') {
        [$nome, $descrizione, $ids] = validateGroupInput($request);
        verifyObjectsExist($db, $ids);

        if (!$db->begin_transaction()) {
            throw new RuntimeException('Impossibile iniziare la transazione.');
        }
        $transactionStarted = true;

        $membershipChanged = true;
        if ($azione === 'crea') {
            $stmt = mysqli_prepare(
                $db,
                'INSERT INTO gruppi_oggetti (nomegruppo, pdescrizione) VALUES (?, ?)'
            );
            if (!$stmt) {
                throw new RuntimeException('Impossibile preparare la creazione del gruppo.');
            }
            mysqli_stmt_bind_param($stmt, 'ss', $nome, $descrizione);
            if (!mysqli_stmt_execute($stmt)) {
                mysqli_stmt_close($stmt);
                throw new RuntimeException('Impossibile creare il gruppo.');
            }
            $groupId = (int)mysqli_insert_id($db);
            mysqli_stmt_close($stmt);
        } else {
            $groupId = positiveId($request['IDgruppo'] ?? null);
            if ($groupId === null) {
                throw new InvalidArgumentException('Gruppo non valido.');
            }

            $stmt = mysqli_prepare(
                $db,
                'SELECT IDoggetto FROM gruppi_oggetti_membri WHERE IDgruppo = ?'
            );
            if (!$stmt) {
                throw new RuntimeException('Impossibile leggere il gruppo da modificare.');
            }
            mysqli_stmt_bind_param($stmt, 'i', $groupId);
            if (!mysqli_stmt_execute($stmt)) {
                mysqli_stmt_close($stmt);
                throw new RuntimeException('Impossibile leggere il gruppo da modificare.');
            }
            $result = mysqli_stmt_get_result($stmt);
            $oldIds = [];
            while ($row = mysqli_fetch_assoc($result)) {
                $oldIds[] = (int)$row['IDoggetto'];
            }
            mysqli_stmt_close($stmt);

            $stmt = mysqli_prepare($db, 'SELECT 1 FROM gruppi_oggetti WHERE IDgruppo = ?');
            if (!$stmt) {
                throw new RuntimeException('Impossibile verificare il gruppo da modificare.');
            }
            mysqli_stmt_bind_param($stmt, 'i', $groupId);
            if (!mysqli_stmt_execute($stmt)) {
                mysqli_stmt_close($stmt);
                throw new RuntimeException('Impossibile verificare il gruppo da modificare.');
            }
            mysqli_stmt_store_result($stmt);
            $groupExists = mysqli_stmt_num_rows($stmt) > 0;
            mysqli_stmt_close($stmt);
            if (!$groupExists) {
                throw new InvalidArgumentException('Il gruppo da modificare non esiste.');
            }

            sort($oldIds);
            $newIds = $ids;
            sort($newIds);
            $membershipChanged = $oldIds !== $newIds;

            $stmt = mysqli_prepare(
                $db,
                'UPDATE gruppi_oggetti SET nomegruppo = ?, pdescrizione = ? WHERE IDgruppo = ?'
            );
            if (!$stmt) {
                throw new RuntimeException('Impossibile preparare la modifica del gruppo.');
            }
            mysqli_stmt_bind_param($stmt, 'ssi', $nome, $descrizione, $groupId);
            if (!mysqli_stmt_execute($stmt)) {
                mysqli_stmt_close($stmt);
                throw new RuntimeException('Impossibile modificare il gruppo.');
            }
            mysqli_stmt_close($stmt);
        }

        if ($membershipChanged) {
            $stmt = mysqli_prepare($db, 'DELETE FROM gruppi_oggetti_membri WHERE IDgruppo = ?');
            if (!$stmt) {
                throw new RuntimeException('Impossibile preparare l’aggiornamento degli oggetti del gruppo.');
            }
            mysqli_stmt_bind_param($stmt, 'i', $groupId);
            if (!mysqli_stmt_execute($stmt)) {
                mysqli_stmt_close($stmt);
                throw new RuntimeException('Impossibile aggiornare gli oggetti del gruppo.');
            }
            mysqli_stmt_close($stmt);

            $stmt = mysqli_prepare(
                $db,
                'INSERT INTO gruppi_oggetti_membri (IDgruppo, IDoggetto) VALUES (?, ?)'
            );
            if (!$stmt) {
                throw new RuntimeException('Impossibile preparare gli oggetti del gruppo.');
            }
            foreach ($ids as $objectId) {
                mysqli_stmt_bind_param($stmt, 'ii', $groupId, $objectId);
                if (!mysqli_stmt_execute($stmt)) {
                    mysqli_stmt_close($stmt);
                    throw new RuntimeException('Impossibile salvare gli oggetti del gruppo.');
                }
            }
            mysqli_stmt_close($stmt);

        }

        if ($azione === 'modifica') {
            $stmt = mysqli_prepare($db, 'DELETE FROM loggruppi_oggetti WHERE IDgruppo = ?');
            if (!$stmt) {
                throw new RuntimeException('Impossibile preparare l’aggiornamento dei completamenti.');
            }
            mysqli_stmt_bind_param($stmt, 'i', $groupId);
            if (!mysqli_stmt_execute($stmt)) {
                mysqli_stmt_close($stmt);
                throw new RuntimeException('Impossibile aggiornare i completamenti del gruppo.');
            }
            mysqli_stmt_close($stmt);
        }

        $db->commit();
        $transactionStarted = false;
        respond(['ok' => true, 'IDgruppo' => $groupId]);
    }

    if ($azione === 'elimina') {
        $groupId = positiveId($request['IDgruppo'] ?? null);
        if ($groupId === null) {
            throw new InvalidArgumentException('Gruppo non valido.');
        }
        $stmt = mysqli_prepare($db, 'DELETE FROM gruppi_oggetti WHERE IDgruppo = ?');
        if (!$stmt) {
            throw new RuntimeException('Impossibile preparare l’eliminazione del gruppo.');
        }
        mysqli_stmt_bind_param($stmt, 'i', $groupId);
        if (!mysqli_stmt_execute($stmt)) {
            mysqli_stmt_close($stmt);
            throw new RuntimeException('Impossibile eliminare il gruppo.');
        }
        $deleted = mysqli_stmt_affected_rows($stmt) > 0;
        mysqli_stmt_close($stmt);
        if (!$deleted) {
            throw new InvalidArgumentException('Il gruppo da eliminare non esiste.');
        }
        respond(['ok' => true]);
    }

    respond(['ok' => false, 'errore' => 'Operazione non riconosciuta.'], 400);
} catch (InvalidArgumentException $error) {
    if ($transactionStarted) {
        $db->rollback();
    }
    respond(['ok' => false, 'errore' => $error->getMessage()], 400);
} catch (Throwable $error) {
    if ($transactionStarted) {
        $db->rollback();
    }
    error_log('Errore gestione gruppi oggetti: ' . $error->getMessage());
    respond(['ok' => false, 'errore' => 'Errore durante la gestione dei gruppi.'], 500);
}
