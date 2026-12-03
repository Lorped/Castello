-- Installazione: mysql -u <utente> -p <database> < wsPHP/gruppi_oggetti.sql

CREATE TABLE IF NOT EXISTS `gruppi_oggetti` (
  `IDgruppo` int(11) unsigned NOT NULL AUTO_INCREMENT,
  `nomegruppo` varchar(150) NOT NULL,
  `pdescrizione` varchar(1024) NOT NULL,
  `datacreazione` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`IDgruppo`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS `gruppi_oggetti_membri` (
  `IDgruppo` int(11) unsigned NOT NULL,
  `IDoggetto` int(11) NOT NULL,
  PRIMARY KEY (`IDgruppo`, `IDoggetto`),
  KEY `idx_gruppi_oggetti_membri_oggetto` (`IDoggetto`),
  CONSTRAINT `fk_gruppi_oggetti_membri_gruppo`
    FOREIGN KEY (`IDgruppo`) REFERENCES `gruppi_oggetti` (`IDgruppo`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS `loggruppi_oggetti` (
  `IDgruppo` int(11) unsigned NOT NULL,
  `IDutente` int(11) NOT NULL,
  `data` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`IDgruppo`, `IDutente`),
  KEY `idx_loggruppi_oggetti_utente` (`IDutente`),
  CONSTRAINT `fk_loggruppi_oggetti_gruppo`
    FOREIGN KEY (`IDgruppo`) REFERENCES `gruppi_oggetti` (`IDgruppo`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8;
