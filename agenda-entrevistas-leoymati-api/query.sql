-- 1. Crear usuario personalizado (si no existe)
CREATE USER IF NOT EXISTS 'pntuser'@'localhost' IDENTIFIED BY 'pntpass';

-- 2. Borrar base de datos si existe y volver a crearla
DROP DATABASE IF EXISTS entrevistadb;
CREATE DATABASE entrevistadb;

-- 3. Darle permisos al usuario sobre la base recién creada
GRANT ALL PRIVILEGES ON entrevistadb.* TO 'pntuser'@'localhost';
FLUSH PRIVILEGES;

-- 4. Usar la base de datos
USE entrevistadb;

-- 5. Crear tabla entrevista
CREATE TABLE entrevista (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fecha_pactada DATETIME NOT NULL,
    nombre_entrevistado VARCHAR(100) NOT NULL,
    resumen VARCHAR(400),
    fue_realizada BOOLEAN NOT NULL DEFAULT FALSE,
    fue_eliminada BOOLEAN NOT NULL DEFAULT FALSE
);

-- 6. Insertar registros de prueba
INSERT INTO entrevista (fecha_pactada, nombre_entrevistado, resumen, fue_realizada, fue_eliminada)
VALUES
('2025-08-27 10:00:00', 'Juan Pérez', 'Muy buena entrevista', TRUE, FALSE),
('2025-08-28 15:30:00', 'María López', 'Pendiente entrevista técnica', FALSE, FALSE),
('2025-08-29 09:00:00', 'Carlos Gómez', 'Entrevista final', TRUE, FALSE);

-- 7. Ver datos insertados
SELECT * FROM entrevista;
