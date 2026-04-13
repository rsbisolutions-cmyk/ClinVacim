-- Arquivo representativo do nosso DataBase Proprietary (Substituindo o Google Calendar/Planilhas)
-- Rodar isso no PostgreSQL (Fase 2)

CREATE TABLE IF NOT EXISTS vaccines (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2),
    observations TEXT,
    vitaprimo_id VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS patients (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS appointments (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER REFERENCES patients(id),
    schedule_date TIMESTAMP NOT NULL,
    vaccine_id INTEGER REFERENCES vaccines(id),
    status VARCHAR(50) DEFAULT 'SCHEDULED'
);
