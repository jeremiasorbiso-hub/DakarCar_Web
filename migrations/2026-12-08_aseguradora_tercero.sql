-- Agrega la compañía del tercero al vehículo.
-- La columna existente "aseguradora" pasa a mostrarse como "Compañía cliente".
-- Ejecutar en Supabase → SQL Editor antes de publicar esta versión.
ALTER TABLE vehiculos ADD COLUMN IF NOT EXISTS aseguradora_tercero text;
