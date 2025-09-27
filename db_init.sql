CREATE TABLE IF NOT EXISTS ingresos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NOT NULL,
  total NUMERIC(12,2) NOT NULL,
  base NUMERIC(12,2) NOT NULL,
  iva NUMERIC(12,2) NOT NULL,
  notes TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_ingresos_fecha ON ingresos (fecha_inicio);
