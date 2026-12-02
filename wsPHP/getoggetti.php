<?php

//http://stackoverflow.com/questions/18382740/cors-not-working-php
if (isset($_SERVER['HTTP_ORIGIN'])) {
	header("Access-Control-Allow-Origin: {$_SERVER['HTTP_ORIGIN']}");
	header('Access-Control-Allow-Credentials: true');
	header('Access-Control-Max-Age: 86400');    // cache for 1 day
}

// Access-Control headers are received during OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
	if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_METHOD']))
		header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
	if (isset($_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']))
		header("Access-Control-Allow-Headers: {$_SERVER['HTTP_ACCESS_CONTROL_REQUEST_HEADERS']}");
	exit(0);
}

include ('db.inc.php');

$IDoggetto = $_GET['id'] ?? '';
if (!is_string($IDoggetto) || ($IDoggetto !== '' &&
	(preg_match('/\A[0-9]+\z/', $IDoggetto) !== 1 || (float) $IDoggetto > 2147483647))) {
	http_response_code(400);
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode(['error' => 'ID oggetto non valido.']);
	exit;
}

try {
	if (($_GET['view'] ?? '') === 'prestampa') {
		$Result = mysqli_query($db, 'SELECT IDoggetto, nome FROM oggetti ORDER BY IDoggetto');
		if ($Result === false) {
			throw new RuntimeException(mysqli_error($db));
		}
		$out = [];
		while ($row = mysqli_fetch_array($Result, MYSQLI_ASSOC)) {
			$out[] = $row;
		}
	} else {
		$sql = 'SELECT * FROM oggetti';
		$sql .= $IDoggetto !== '' ? ' WHERE IDoggetto = ' . (int) $IDoggetto : ' ORDER BY IDoggetto';
		$Result = mysqli_query($db, $sql);
		if ($Result === false) {
			throw new RuntimeException(mysqli_error($db));
		}

		$out = [];
		$ids = [];
		while ($row = mysqli_fetch_array($Result, MYSQLI_ASSOC)) {
			$ids[] = (int) $row['IDoggetto'];
			$out[$row['IDoggetto']] = ['ogg' => $row, 'eff' => [], 'pair' => []];
		}

		if ($ids) {
			$idList = implode(',', $ids);
			$queries = [
				'eff' => "SELECT * FROM effetti
					LEFT JOIN professioni ON effetti.IDprofessione = professioni.IDprofessione
					LEFT JOIN specializzazione ON effetti.IDspecial = specializzazione.IDspecial
					LEFT JOIN bonusprof ON effetti.IDbp = bonusprof.IDbp
					WHERE effetti.IDoggetto IN ($idList)",
				'pair1' => "SELECT paired.IDoggetto1 AS gruppo, IDoggetto2 AS IDX, nome, pdescrizione, effettosan, effettomiti, effettopf
					FROM paired LEFT JOIN oggetti ON paired.IDoggetto2 = oggetti.IDoggetto
					WHERE paired.IDoggetto1 IN ($idList)",
				'pair2' => "SELECT paired.IDoggetto2 AS gruppo, IDoggetto1 AS IDX, nome, pdescrizione, effettosan, effettomiti, effettopf
					FROM paired LEFT JOIN oggetti ON paired.IDoggetto1 = oggetti.IDoggetto
					WHERE paired.IDoggetto2 IN ($idList)",
			];
			foreach ($queries as $tipo => $query) {
				$Result = mysqli_query($db, $query);
				if ($Result === false) {
					throw new RuntimeException(mysqli_error($db));
				}
				while ($row = mysqli_fetch_array($Result, MYSQLI_ASSOC)) {
					$id = $tipo === 'eff' ? $row['IDoggetto'] : $row['gruppo'];
					if ($tipo !== 'eff') {
						unset($row['gruppo']);
					}
					$out[$id][$tipo === 'eff' ? 'eff' : 'pair'][] = $row;
				}
			}
		}
		$out = array_values($out);
	}

	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($out, JSON_UNESCAPED_UNICODE);
} catch (Throwable $error) {
	error_log('Errore durante il caricamento degli oggetti: ' . $error->getMessage());
	http_response_code(500);
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode(['error' => 'Impossibile caricare gli oggetti.']);
}
