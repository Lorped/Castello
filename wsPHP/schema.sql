-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 89.46.68.60:3306
-- Creato il: Dic 02, 2026 alle 22:44
-- Versione del server: 5.0.96-community-log
-- Versione PHP: 8.2.36

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;

--
-- Database: `Sql153576_3`
--

-- --------------------------------------------------------

--
-- Struttura della tabella `bonusprof`
--

CREATE TABLE `bonusprof` (
  `IDbp` int(11) NOT NULL,
  `IDprofessione` int(11) NOT NULL,
  `descbp` varchar(256) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `effetti`
--

CREATE TABLE `effetti` (
  `IDeffetto` int(11) NOT NULL,
  `IDoggetto` int(11) NOT NULL,
  `IDprofessione` int(11) NOT NULL DEFAULT '0',
  `IDspecial` int(11) NOT NULL DEFAULT '0',
  `IDbp` int(11) NOT NULL,
  `descrizione` varchar(1024) NOT NULL,
  `effettomiti` int(11) NOT NULL DEFAULT '0',
  `effettosan` int(11) NOT NULL DEFAULT '0',
  `effettopf` int(11) NOT NULL DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `logmagia`
--

CREATE TABLE `logmagia` (
  `IDutente` int(11) NOT NULL,
  `IDmagia` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `DescEstesa` varchar(512) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `logpaired`
--

CREATE TABLE `logpaired` (
  `IDoggetto1` int(11) NOT NULL,
  `IDoggetto2` int(11) NOT NULL,
  `IDutente` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `PD` varchar(512) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `logrisposte`
--

CREATE TABLE `logrisposte` (
  `IDutente` int(11) NOT NULL,
  `Risposta` int(11) NOT NULL,
  `IDoggetto` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `logrisposte2`
--

CREATE TABLE `logrisposte2` (
  `IDutente` int(11) NOT NULL,
  `Risposta` int(11) NOT NULL,
  `IDoggetto` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `logscan`
--

CREATE TABLE `logscan` (
  `IDutente` int(11) NOT NULL,
  `IDoggetto` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `DescEstesa` varchar(1024) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `logscanmagia`
--

CREATE TABLE `logscanmagia` (
  `IDutente` int(11) NOT NULL,
  `IDmagia` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `DescEstesa` varchar(512) NOT NULL,
  `compreso` char(1) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `magie`
--

CREATE TABLE `magie` (
  `IDmagia` int(11) NOT NULL,
  `scan` varchar(25) NOT NULL,
  `nome` varchar(50) NOT NULL,
  `descrizione` varchar(500) NOT NULL,
  `basemiti` int(11) NOT NULL DEFAULT '0',
  `basesan` int(11) NOT NULL DEFAULT '0',
  `basepf` int(11) NOT NULL DEFAULT '0',
  `minmiti` int(11) NOT NULL DEFAULT '10'
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `master`
--

CREATE TABLE `master` (
  `IDutente` int(11) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(25) NOT NULL,
  `nomeutente` varchar(25) NOT NULL,
  `registrationID` varchar(512) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `messaggi`
--

CREATE TABLE `messaggi` (
  `IDmessaggio` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `destinatario` int(11) NOT NULL,
  `testo` varchar(1024) NOT NULL,
  `url` varchar(1024) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `oggetti`
--

CREATE TABLE `oggetti` (
  `IDoggetto` int(11) NOT NULL,
  `scan` varchar(25) NOT NULL,
  `nome` varchar(25) NOT NULL,
  `descrizione` varchar(1024) NOT NULL,
  `basemiti` int(11) NOT NULL DEFAULT '0',
  `basesan` int(11) NOT NULL DEFAULT '0',
  `basepf` int(11) NOT NULL DEFAULT '0',
  `Tipo` varchar(1) NOT NULL DEFAULT 'm',
  `flagdomanda` tinyint(1) NOT NULL DEFAULT '0',
  `domanda` varchar(1024) NOT NULL,
  `r1` varchar(1024) NOT NULL,
  `r2` varchar(1024) NOT NULL,
  `rispsan` int(11) NOT NULL DEFAULT '0',
  `rispmiti` int(11) NOT NULL DEFAULT '0',
  `risppf` int(11) NOT NULL DEFAULT '0',
  `flagpassword` int(11) NOT NULL DEFAULT '0',
  `richiesta` varchar(1024) NOT NULL,
  `password` varchar(1024) NOT NULL,
  `passwdok` varchar(1024) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `paired`
--

CREATE TABLE `paired` (
  `IDoggetto1` int(11) NOT NULL,
  `IDoggetto2` int(11) NOT NULL,
  `pdescrizione` varchar(250) NOT NULL,
  `effettosan` int(11) NOT NULL DEFAULT '0',
  `effettomiti` int(11) NOT NULL DEFAULT '0',
  `effettopf` int(11) NOT NULL DEFAULT '0'
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `gruppi_oggetti`
--

CREATE TABLE `gruppi_oggetti` (
  `IDgruppo` int(11) unsigned NOT NULL,
  `nomegruppo` varchar(150) NOT NULL,
  `pdescrizione` varchar(1024) NOT NULL,
  `datacreazione` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `gruppi_oggetti_membri`
--

CREATE TABLE `gruppi_oggetti_membri` (
  `IDgruppo` int(11) unsigned NOT NULL,
  `IDoggetto` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `loggruppi_oggetti`
--

CREATE TABLE `loggruppi_oggetti` (
  `IDgruppo` int(11) unsigned NOT NULL,
  `IDutente` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `personaggi`
--
CREATE TABLE `personaggi` (
  `IDutente` int(11) NOT NULL,
  `NomePG` varchar(25) NOT NULL,
  `CognomePG` varchar(25) NOT NULL,
  `IDprofessione` int(11) NOT NULL,
  `IDspecial` int(11) NOT NULL,
  `Miti` int(11) NOT NULL DEFAULT '0',
  `Sanita` int(11) NOT NULL DEFAULT '10',
  `PF` int(11) NOT NULL DEFAULT '3',
  `URLimg` varchar(250) NOT NULL DEFAULT 'nopicture.gif',
  `registrationID` varchar(512) DEFAULT NULL,
  `IDbp` int(11) NOT NULL,
  `gg` int(11) NOT NULL,
  `mm` int(11) NOT NULL,
  `aaaa` int(11) NOT NULL,
  `xspecpg` int(11) DEFAULT NULL,
  `gruppo` int(11) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `prestampa`
--

CREATE TABLE `prestampa` (
  `idoggetto` int(11) NOT NULL,
  `quantita` int(11) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- --------------------------------------------------------

--
-- Struttura della tabella `professioni`
--

CREATE TABLE `professioni` (
  `IDprofessione` int(11) NOT NULL,
  `nomeprofessione` varchar(64) NOT NULL,
  `desc` varchar(100) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `specializzazione`
--

CREATE TABLE `specializzazione` (
  `IDprofessione` int(11) NOT NULL,
  `IDspecial` int(11) NOT NULL,
  `nomespecial` varchar(128) NOT NULL,
  `bonus` varchar(256) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `utenti`
--

CREATE TABLE `utenti` (
  `IDutente` int(11) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(25) NOT NULL,
  `nomeutente` varchar(250) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

-- --------------------------------------------------------

--
-- Struttura della tabella `xspec`
--

CREATE TABLE `xspec` (
  `IDspecialx` int(11) NOT NULL,
  `xbonus` varchar(256) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8;

--
-- Indici per le tabelle scaricate
--

--
-- Indici per le tabelle `bonusprof`
--
ALTER TABLE `bonusprof`
  ADD PRIMARY KEY (`IDbp`);

--
-- Indici per le tabelle `effetti`
--
ALTER TABLE `effetti`
  ADD UNIQUE KEY `IDeffetto` (`IDeffetto`),
  ADD UNIQUE KEY `idxoggettoprof` (`IDoggetto`,`IDprofessione`,`IDspecial`);

--
-- Indici per le tabelle `logmagia`
--
ALTER TABLE `logmagia`
  ADD UNIQUE KEY `idxutenteoggetto` (`IDutente`,`IDmagia`,`data`);

--
-- Indici per le tabelle `logpaired`
--
ALTER TABLE `logpaired`
  ADD UNIQUE KEY `pairidx` (`IDoggetto1`,`IDoggetto2`,`IDutente`);

--
-- Indici per le tabelle `logrisposte`
--
ALTER TABLE `logrisposte`
  ADD PRIMARY KEY (`data`);

--
-- Indici per le tabelle `logrisposte2`
--
ALTER TABLE `logrisposte2`
  ADD PRIMARY KEY (`data`);

--
-- Indici per le tabelle `logscan`
--
ALTER TABLE `logscan`
  ADD UNIQUE KEY `idxutenteoggetto` (`IDutente`,`IDoggetto`,`data`);

--
-- Indici per le tabelle `logscanmagia`
--
ALTER TABLE `logscanmagia`
  ADD UNIQUE KEY `idxutenteoggetto` (`IDutente`,`IDmagia`,`data`);

--
-- Indici per le tabelle `magie`
--
ALTER TABLE `magie`
  ADD PRIMARY KEY (`IDmagia`);

--
-- Indici per le tabelle `master`
--
ALTER TABLE `master`
  ADD PRIMARY KEY (`IDutente`);

--
-- Indici per le tabelle `messaggi`
--
ALTER TABLE `messaggi`
  ADD PRIMARY KEY (`IDmessaggio`);

--
-- Indici per le tabelle `oggetti`
--
ALTER TABLE `oggetti`
  ADD PRIMARY KEY (`IDoggetto`);

--
-- Indici per le tabelle `paired`
--
ALTER TABLE `paired`
  ADD UNIQUE KEY `idxoggetti` (`IDoggetto1`,`IDoggetto2`);

--
-- Indici e relazioni per i gruppi di oggetti
--
ALTER TABLE `gruppi_oggetti`
  ADD PRIMARY KEY (`IDgruppo`);

ALTER TABLE `gruppi_oggetti_membri`
  ADD PRIMARY KEY (`IDgruppo`,`IDoggetto`),
  ADD KEY `idx_gruppi_oggetti_membri_oggetto` (`IDoggetto`),
  ADD CONSTRAINT `fk_gruppi_oggetti_membri_gruppo`
    FOREIGN KEY (`IDgruppo`) REFERENCES `gruppi_oggetti` (`IDgruppo`)
    ON DELETE CASCADE;

ALTER TABLE `loggruppi_oggetti`
  ADD PRIMARY KEY (`IDgruppo`,`IDutente`),
  ADD KEY `idx_loggruppi_oggetti_utente` (`IDutente`),
  ADD CONSTRAINT `fk_loggruppi_oggetti_gruppo`
    FOREIGN KEY (`IDgruppo`) REFERENCES `gruppi_oggetti` (`IDgruppo`)
    ON DELETE CASCADE;

--
-- Indici per le tabelle `personaggi`
--
ALTER TABLE `personaggi`
  ADD PRIMARY KEY (`IDutente`);

--
-- Indici per le tabelle `professioni`
--
ALTER TABLE `professioni`
  ADD PRIMARY KEY (`IDprofessione`);

--
-- Indici per le tabelle `specializzazione`
--
ALTER TABLE `specializzazione`
  ADD PRIMARY KEY (`IDspecial`);

--
-- Indici per le tabelle `utenti`
--
ALTER TABLE `utenti`
  ADD PRIMARY KEY (`IDutente`);

--
-- Indici per le tabelle `xspec`
--
ALTER TABLE `xspec`
  ADD PRIMARY KEY (`IDspecialx`);

--
-- AUTO_INCREMENT per le tabelle scaricate
--

--
-- AUTO_INCREMENT per la tabella `bonusprof`
--
ALTER TABLE `bonusprof`
  MODIFY `IDbp` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `effetti`
--
ALTER TABLE `effetti`
  MODIFY `IDeffetto` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `magie`
--
ALTER TABLE `magie`
  MODIFY `IDmagia` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `master`
--
ALTER TABLE `master`
  MODIFY `IDutente` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `messaggi`
--
ALTER TABLE `messaggi`
  MODIFY `IDmessaggio` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `oggetti`
--
ALTER TABLE `oggetti`
  MODIFY `IDoggetto` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `gruppi_oggetti`
--
ALTER TABLE `gruppi_oggetti`
  MODIFY `IDgruppo` int(11) unsigned NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `professioni`
--
ALTER TABLE `professioni`
  MODIFY `IDprofessione` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `specializzazione`
--
ALTER TABLE `specializzazione`
  MODIFY `IDspecial` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `utenti`
--
ALTER TABLE `utenti`
  MODIFY `IDutente` int(11) NOT NULL auto_increment;

--
-- AUTO_INCREMENT per la tabella `xspec`
--
ALTER TABLE `xspec`
  MODIFY `IDspecialx` int(11) NOT NULL auto_increment;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
