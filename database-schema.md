# PawPerfect - Schema Database

## Prerequisiti

- MySQL 8.0+
- Credenziali di default: `root` senza password (configurabili tramite variabili d'ambiente `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`)

## 1. Creazione del database

```sql
CREATE DATABASE IF NOT EXISTS pawperfect_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pawperfect_db;
```

## 2. Tabelle

### users

```sql
CREATE TABLE users (
    id       BIGINT       NOT NULL AUTO_INCREMENT,
    name     VARCHAR(255) NOT NULL,
    surname  VARCHAR(255) NOT NULL,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role     VARCHAR(255) NOT NULL,
    PRIMARY KEY (id)
);
```

> `role` accetta i valori: `USER`, `ADMIN`
> `password` viene salvata come hash BCrypt

### dogs

```sql
CREATE TABLE dogs (
    id                   BIGINT        NOT NULL AUTO_INCREMENT,
    nome                 VARCHAR(255)  NOT NULL,
    razza                VARCHAR(255)  NOT NULL,
    eta                  INT           NOT NULL,
    taglia               VARCHAR(255)  NOT NULL,
    carattere            VARCHAR(1000) NOT NULL,
    bambini_ok           BIT(1)        NOT NULL,
    animali_ok           BIT(1)        NOT NULL,
    esperienza_required  BIT(1)        NOT NULL,
    hours_needed         INT           NOT NULL,
    stato                VARCHAR(255)  NOT NULL,
    adopted_by_user_id   BIGINT        NULL,
    adoption_date        DATE          NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (adopted_by_user_id) REFERENCES users(id)
);
```

> `taglia` accetta: `XS`, `S`, `M`, `L`, `XL`
> `stato` accetta: `AVAILABLE`, `RESERVED`, `ADOPTED`

### surveys

```sql
CREATE TABLE surveys (
    id         BIGINT   NOT NULL AUTO_INCREMENT,
    user_id    BIGINT   NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### welfare_checks

```sql
CREATE TABLE welfare_checks (
    id              BIGINT       NOT NULL AUTO_INCREMENT,
    dog_id          BIGINT       NOT NULL,
    admin_id        BIGINT       NOT NULL,
    data_controllo  DATE         NOT NULL,
    note            VARCHAR(255) NOT NULL,
    esito           VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (dog_id)   REFERENCES dogs(id),
    FOREIGN KEY (admin_id) REFERENCES users(id)
);
```

## 3. Dati di esempio

### Utenti

Le password sono hash BCrypt di `password123`.

```sql
INSERT INTO users (name, surname, email, password, role) VALUES
('Mario',    'Rossi',    'mario@example.com',    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'USER'),
('Laura',    'Bianchi',  'laura@example.com',    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'USER'),
('Admin',    'PawPerfect','admin@pawperfect.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN');
```

### Cani

```sql
INSERT INTO dogs (nome, razza, eta, taglia, carattere, bambini_ok, animali_ok, esperienza_required, hours_needed, stato, adopted_by_user_id, adoption_date) VALUES
('Luna',     'Labrador Retriever', 3,  'L',  'Dolce, giocherellona, ama l''acqua',           1, 1, 0, 3, 'AVAILABLE', NULL, NULL),
('Rocky',    'Pastore Tedesco',    5,  'XL', 'Protettivo, leale, molto attivo',               0, 0, 1, 4, 'AVAILABLE', NULL, NULL),
('Mia',      'Beagle',             2,  'M',  'Curiosa, socievole, segue ogni odore',          1, 1, 0, 3, 'RESERVED',  NULL, NULL),
('Thor',     'Rottweiler',         4,  'XL', 'Calmo in casa, ha bisogno di guida ferma',      0, 0, 1, 3, 'AVAILABLE', NULL, NULL),
('Bella',    'Cavalier King',      1,  'S',  'Affettuosa, perfetta per appartamento',          1, 1, 0, 2, 'ADOPTED',   1,    '2025-03-15'),
('Pippo',    'Jack Russell',       3,  'S',  'Energico, intelligente, ha bisogno di stimoli',  1, 0, 0, 4, 'AVAILABLE', NULL, NULL),
('Nina',     'Meticcio',           6,  'M',  'Tranquilla, ideale per persone anziane',         1, 1, 0, 1, 'AVAILABLE', NULL, NULL),
('Zeus',     'Cane Corso',         2,  'XL', 'Imponente ma dolce, necessita esperienza',       0, 0, 1, 3, 'AVAILABLE', NULL, NULL);
```

### Questionari

```sql
INSERT INTO surveys (user_id, created_at) VALUES
(1, '2025-03-10 14:30:00'),
(2, '2025-03-12 09:15:00');
```

### Controlli di welfare

```sql
INSERT INTO welfare_checks (dog_id, admin_id, data_controllo, note, esito) VALUES
(5, 3, '2025-03-20', 'Bella si e'' ambientata bene nella nuova casa. Giardino recintato, cibo adeguato.', 'POSITIVO'),
(5, 3, '2025-03-28', 'Secondo controllo: ottimo stato di salute, legame forte con la famiglia.',         'POSITIVO');
```

## 4. Script completo (copia-incolla)

Per comodita, ecco tutto in un unico blocco:

```sql
-- =============================================
-- PawPerfect DB - Setup completo
-- =============================================

CREATE DATABASE IF NOT EXISTS pawperfect_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pawperfect_db;

-- Tabelle
CREATE TABLE users (
    id       BIGINT       NOT NULL AUTO_INCREMENT,
    name     VARCHAR(255) NOT NULL,
    surname  VARCHAR(255) NOT NULL,
    email    VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role     VARCHAR(255) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE dogs (
    id                   BIGINT        NOT NULL AUTO_INCREMENT,
    nome                 VARCHAR(255)  NOT NULL,
    razza                VARCHAR(255)  NOT NULL,
    eta                  INT           NOT NULL,
    taglia               VARCHAR(255)  NOT NULL,
    carattere            VARCHAR(1000) NOT NULL,
    bambini_ok           BIT(1)        NOT NULL,
    animali_ok           BIT(1)        NOT NULL,
    esperienza_required  BIT(1)        NOT NULL,
    hours_needed         INT           NOT NULL,
    stato                VARCHAR(255)  NOT NULL,
    adopted_by_user_id   BIGINT        NULL,
    adoption_date        DATE          NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (adopted_by_user_id) REFERENCES users(id)
);

CREATE TABLE surveys (
    id         BIGINT   NOT NULL AUTO_INCREMENT,
    user_id    BIGINT   NOT NULL,
    created_at DATETIME NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE welfare_checks (
    id              BIGINT       NOT NULL AUTO_INCREMENT,
    dog_id          BIGINT       NOT NULL,
    admin_id        BIGINT       NOT NULL,
    data_controllo  DATE         NOT NULL,
    note            VARCHAR(255) NOT NULL,
    esito           VARCHAR(255) NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (dog_id)   REFERENCES dogs(id),
    FOREIGN KEY (admin_id) REFERENCES users(id)
);

-- Dati di esempio (password = password123)
INSERT INTO users (name, surname, email, password, role) VALUES
('Mario',    'Rossi',      'mario@example.com',     '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'USER'),
('Laura',    'Bianchi',    'laura@example.com',     '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'USER'),
('Admin',    'PawPerfect', 'admin@pawperfect.com',  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ADMIN');

INSERT INTO dogs (nome, razza, eta, taglia, carattere, bambini_ok, animali_ok, esperienza_required, hours_needed, stato, adopted_by_user_id, adoption_date) VALUES
('Luna',  'Labrador Retriever', 3,  'L',  'Dolce, giocherellona, ama l''acqua',           1, 1, 0, 3, 'AVAILABLE', NULL, NULL),
('Rocky', 'Pastore Tedesco',    5,  'XL', 'Protettivo, leale, molto attivo',               0, 0, 1, 4, 'AVAILABLE', NULL, NULL),
('Mia',   'Beagle',             2,  'M',  'Curiosa, socievole, segue ogni odore',          1, 1, 0, 3, 'RESERVED',  NULL, NULL),
('Thor',  'Rottweiler',         4,  'XL', 'Calmo in casa, ha bisogno di guida ferma',      0, 0, 1, 3, 'AVAILABLE', NULL, NULL),
('Bella', 'Cavalier King',      1,  'S',  'Affettuosa, perfetta per appartamento',          1, 1, 0, 2, 'ADOPTED',   1,    '2025-03-15'),
('Pippo', 'Jack Russell',       3,  'S',  'Energico, intelligente, ha bisogno di stimoli',  1, 0, 0, 4, 'AVAILABLE', NULL, NULL),
('Nina',  'Meticcio',           6,  'M',  'Tranquilla, ideale per persone anziane',         1, 1, 0, 1, 'AVAILABLE', NULL, NULL),
('Zeus',  'Cane Corso',         2,  'XL', 'Imponente ma dolce, necessita esperienza',       0, 0, 1, 3, 'AVAILABLE', NULL, NULL);

INSERT INTO surveys (user_id, created_at) VALUES
(1, '2025-03-10 14:30:00'),
(2, '2025-03-12 09:15:00');

INSERT INTO welfare_checks (dog_id, admin_id, data_controllo, note, esito) VALUES
(5, 3, '2025-03-20', 'Bella si e'' ambientata bene nella nuova casa. Giardino recintato, cibo adeguato.', 'POSITIVO'),
(5, 3, '2025-03-28', 'Secondo controllo: ottimo stato di salute, legame forte con la famiglia.',         'POSITIVO');
```
