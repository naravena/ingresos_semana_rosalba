# Ingresos Semanales (sin login)

Aplicación web sencilla para registrar ingresos semanales de un negocio.  
La aplicación calcula automáticamente la **base imponible** y el **IVA (21%)** a partir del total ingresado.  
Los datos se almacenan en una base de datos (ej. Turso o SQLite) y se pueden exportar a PDF por semana o por mes completo.  

---

## ✨ Funcionalidades
- Generación automática de las semanas del mes actual.
- Resaltado visual de la semana en curso.
- Ingreso del **total con IVA incluido** → cálculo automático de Base e IVA.
- Histórico de semanas anteriores, ordenado de más recientes a más antiguas.
- Exportación de datos en **PDF**:
  - Por semana.
  - Por mes completo (incluye todas las semanas).
- Interfaz **mobile-first**, simple e intuitiva.

---

## 📂 Estructura del proyecto
ingresos-semanales-noauth/
│
├── public/ # Frontend (HTML, CSS, JS)
│ ├── index.html
│ ├── style.css
│ └── app.js
│
├── src/ # Backend (Node.js + Express)
│ ├── controllers/
│ │ └── entriesController.js
│ ├── repositories/
│ │ └── entriesRepository.js
│ ├── services/
│ │ └── entriesService.js
│ ├── routes/
│ │ └── entries.js
│ └── db.js
│
├── server.js # Punto de entrada del servidor
├── package.json
└── db_init.sql # Script para crear la base de datos

yaml
Copiar código

---

## 🛠️ Instalación

1. Clonar el repositorio o descargar el ZIP:
   ```bash
   git clone https://github.com/tuusuario/ingresos-semanales-noauth.git
   cd ingresos-semanales-noauth
Instalar dependencias:

bash
Copiar código
npm install
Crear la base de datos usando el script db_init.sql.
Ejemplo con SQLite local:

bash
Copiar código
sqlite3 database.db < db_init.sql
Si usás Turso, podés ejecutar el script en tu instancia remota.

Iniciar el servidor:

bash
Copiar código
npm run dev
Abrir en el navegador:

arduino
Copiar código
http://localhost:4000
🔌 Endpoints principales
POST /api/entries → Guarda o actualiza una semana.

GET /api/entries/month?year=YYYY&month=MM → Devuelve todas las semanas de un mes.

GET /api/entries/history → Devuelve el histórico de semanas guardadas.

🗄️ Script SQL
sql
Copiar código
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
🚀 Deploy en Vercel
Subí el proyecto a GitHub.

En Vercel, importá el repositorio.

Configurá una base de datos Turso y conectala con las variables de entorno necesarias (DB_FILE o credenciales remotas).

Deploy automático.

📱 Usabilidad
Interfaz adaptada a móviles.

La semana actual siempre aparece destacada.

Formularios estilo cuestionario para ingresar datos fácilmente.

📜 Licencia
MIT License