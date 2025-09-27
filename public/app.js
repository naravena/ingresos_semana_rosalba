function getWeeksOfMonth(year, month) {
  const weeks = [];
  let date = new Date(year, month - 1, 1);

  while (date.getMonth() === month - 1) {
    const start = new Date(date);
    const end = new Date(start);
    end.setDate(start.getDate() + (7 - start.getDay() || 7) - 1);

    if (end.getMonth() !== month - 1) {
      end.setDate(new Date(year, month, 0).getDate()); // último día del mes
    }

    weeks.push({ start, end });
    date = new Date(end);
    date.setDate(date.getDate() + 1);
  }
  return weeks;
}

function renderWeeks() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  document.getElementById("current-month").textContent =
    now.toLocaleString("es-ES", { month: "long", year: "numeric" });

  const weeks = getWeeksOfMonth(year, month);
  const select = document.getElementById("week-select");
  select.innerHTML = "";

  weeks.forEach((w, i) => {
    const option = document.createElement("option");
    option.value = JSON.stringify({
      fecha_inicio: w.start.toISOString().slice(0, 10),
      fecha_fin: w.end.toISOString().slice(0, 10),
    });
    option.textContent = `Semana ${i + 1} — ${w.start.toLocaleDateString()} - ${w.end.toLocaleDateString()}`;

    if (now >= w.start && now <= w.end) option.selected = true;

    select.appendChild(option);
  });
}

async function saveEntry(generatePDF = false) {
  const week = JSON.parse(document.getElementById("week-select").value);
  const total = document.getElementById("total").value;

  if (!total) return alert("Por favor ingresa un total");

  await fetch("/api/entries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...week, total }),
  });

  if (generatePDF) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const base = +(total / 1.21).toFixed(2);
    const iva = +(total - base).toFixed(2);

    doc.text("Ingresos Semanales", 14, 20);
    doc.autoTable({
      startY: 30,
      head: [["Fecha", "Base", "IVA (21%)", "Total"]],
      body: [
        [
          `${week.fecha_inicio} - ${week.fecha_fin}`,
          `${base} €`,
          `${iva} €`,
          `${total} €`,
        ],
      ],
    });

    doc.save(`ingresos_${week.fecha_inicio}_${week.fecha_fin}.pdf`);
  }

  loadHistorico();
}

async function loadHistorico() {
  const res = await fetch("/api/entries/history");
  const data = await res.json();
  const container = document.getElementById("historico");
  container.innerHTML = "";

  data.forEach((r) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `<strong>${r.fecha_inicio} - ${r.fecha_fin}</strong><br>
      Base: ${r.base} € | IVA: ${r.iva} € | Total: ${r.total} €`;
    container.appendChild(div);
  });
}

// Eventos
document.getElementById("save-btn").addEventListener("click", () => saveEntry(false));
document.getElementById("pdf-btn").addEventListener("click", () => saveEntry(true));

renderWeeks();
loadHistorico();
