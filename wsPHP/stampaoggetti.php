<?php
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
	http_response_code(405);
	header('Allow: POST');
	exit('Seleziona gli oggetti dalla pagina di prestampa.');
}

$dati = $_POST['righe'] ?? '';
$righe = is_string($dati) ? json_decode($dati, true) : null;
if (!is_array($righe) || count($righe) === 0 || !array_is_list($righe)) {
	http_response_code(400);
	exit('Selezione degli oggetti non valida.');
}

$ids = [];
$valori = [];
foreach ($righe as $riga) {
	if (!is_array($riga) || !isset($riga['IDoggetto'], $riga['quantita']) ||
		!is_int($riga['IDoggetto']) || $riga['IDoggetto'] < 1 || $riga['IDoggetto'] > 2147483647 ||
		!is_int($riga['quantita']) || $riga['quantita'] < 1 || $riga['quantita'] > 10 ||
		isset($ids[$riga['IDoggetto']])) {
		http_response_code(400);
		exit('Selezione o quantità non valida.');
	}
	$ids[$riga['IDoggetto']] = true;
	$valori[] = '(' . $riga['IDoggetto'] . ',' . $riga['quantita'] . ')';
}

try {
	require_once __DIR__ . '/../../phpqrcode2/lib/full/qrlib.php';
	mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);
	require __DIR__ . '/db.inc.php';

	mysqli_query($db, 'LOCK TABLES prestampa WRITE, oggetti READ');
	try {
		$result = mysqli_query($db, 'SELECT COUNT(*) AS totale FROM oggetti WHERE IDoggetto IN (' . implode(',', array_keys($ids)) . ')');
		if ((int) mysqli_fetch_assoc($result)['totale'] !== count($ids)) {
			throw new UnexpectedValueException('Uno o più oggetti selezionati non esistono più.');
		}

		mysqli_query($db, 'DELETE FROM prestampa');
		mysqli_query($db, 'INSERT INTO prestampa (idoggetto, quantita) VALUES ' . implode(',', $valori));
		$result = mysqli_query($db, 'SELECT oggetti.IDoggetto, oggetti.scan, oggetti.Tipo, prestampa.quantita
			FROM prestampa INNER JOIN oggetti ON oggetti.IDoggetto = prestampa.idoggetto
			ORDER BY oggetti.IDoggetto');
		$oggetti = mysqli_fetch_all($result, MYSQLI_ASSOC);
	} finally {
		mysqli_query($db, 'UNLOCK TABLES');
	}
} catch (UnexpectedValueException $error) {
	http_response_code(400);
	exit($error->getMessage());
} catch (Throwable $error) {
	error_log('Errore nella preparazione della stampa: ' . $error->getMessage());
	http_response_code(500);
	exit('Impossibile preparare la stampa. Riprova più tardi.');
}
?>

<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<title>Il Castello della Follia</title>
	<link href="https://fonts.googleapis.com/css?family=Libre+Baskerville" rel="stylesheet">
	<!-- <link href="w3.css" rel="stylesheet" >  -->
	<style>
		/*	table td {
			border: 1px solid red;
		} */
		body {
			font-family: arial, sans-serif;
		}
		hr {
			border-top: 1px solid #000000;
			margin-top: 0.2em;
    		margin-bottom: 0.2em;
		}
		.ald {
			text-align:right;
		}
		.alc {
			text-align:center;
		}

		table {
			border-collapse: collapse;
			border-spacing: 0;
			margin: 0 auto;
		}

		/* valign */
		.val { vertical-align: top; }
		.valm { vertical-align: middle; }


		img {
			border: 0px;
			margin: 0px;
		}
		input[type=number] {
   			width:  80px;
   			-moz-appearance: textfield;
		}
		input[type=submit] {
    		width: 80px;
			padding: 0;
			line-height: 39px;
		}


		select {
    		width: 230px;
		}
		.title {
			font-family: 'Libre Baskerville';
			font-size: 110%;
			font-weight: bold;
		}
		.title2 {
			font-size: 105%;
			font-weight: bold;
		}

		.list-align {
			text-align: justify;
			width: 100%;
			display: none;
			position: relative;
			margin: 0;
		}
		.list {
    		width: 320px;
    		/* height: 1061px; */
    		display: inline-block;
    		line-height: 1;
    		position: relative;
		}
		.listesterno {
    		width: 595px;
    		/* height: 1061px; */
    		display: inline-block;
    		line-height: 1;
    		position: relative;
		}
		.bg-image {
    		width: 100%;
    		height: 100%;
		}
		.list-inner {
			padding-left: 20px; /*for background */
			padding-top: 20px; /*for background */
			padding-bottom: 65px; /*for background */
			font-size: 10;
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			/* display: inline-block; */
		}
		.list-inneresterno {
			padding-left: 40px; /*for background */
			padding-top: 40px; /*for background */
			padding-bottom: 65px; /*for background */
			font-size: 10;
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			margin-top: 105px;
			/* display: inline-block; */
		}
	</style>

</head>
<body>
	<div class="list-align" style="display: block;" >

<?php
		foreach ($oggetti as $res) {


			$text=(string)$res['scan'];
			$tt=hash('sha256', $text);

			$id=$res['IDoggetto'];

			$tipo=$res['Tipo'];


			$src ='../assets/cart_'.htmlspecialchars($tipo, ENT_QUOTES, 'UTF-8').'_new.jpg';


			//QRcode::png($text);
			$tempDir =  "/web/htdocs/www.roma-by-night.it/home/Castello/tmp/";
			$filename=$tempDir."QR".$tt.".png";

			// QRcode::png($text, $filename, QR_ECLEVEL_H);

			//QRcode::png($text, $filename, QR_ECLEVEL_Q);

			$saveToFile = false;
			$saveToFile=$tempDir."QR".$tt.".svg";
    	$imageWidth = 90; // px
			//$width      = false; // auto calculated
    	$size       = false;
    	$margin     = 1; 
			QRcode::svg($text, 'id-of-svg', $saveToFile, QR_ECLEVEL_Q, $imageWidth, $size, $margin  );


			for ($i = 0; $i < (int) $res['quantita']; $i++) {
?>

			<div class="list" style="border: 1px solid #000;">

				<img src='<?=$src?>' class="bg-image" id="pg1">

				<div class="list-inner" style="padding-top: 10px;">
				<!--  <span style="font-size: 6pt; margin-left: 120px;"> <?=$id?> </span><br> <img src='../tmp/QR<?=$tt?>.png' style="width: 80px;height: 80px;margin-left: 34px;padding-top: 2px;"> -->
				<span style="font-size: 6pt; margin-left: 70px;">Cartellino <?=$id?> </span><br> <img src='../tmp/QR<?=$tt?>.svg' style="margin-left: 50px;padding-top: 2px;">

				</div>
			</div>
<?php
			}
		}
?>

	</div>
</body>
