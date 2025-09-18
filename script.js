function getWeeksOfMonth(year, month) {
  const weeks = [];
  const date = new Date(year, month - 1, 1);
  let start = new Date(date);

  while (date.getMonth() === month - 1) {
    const end = new Date(date);
    end.setDate(date.getDate() + (7 - date.getDay() || 7) - 1);
    if (end.getMonth() !== month - 1) {
      end.setDate(new Date(year, month, 0).getDate());
    }

    weeks.push({
      start: new Date(start),
      end: new Date(end),
    });

    date.setDate(end.getDate() + 1);
    start = new Date(date);
  }
  return weeks;
}

let registros = [];

function generarSemanas() {
  const year = parseInt(document.getElementById("year").value);
  const month = parseInt(document.getElementById("month").value);
  const semanas = getWeeksOfMonth(year, month);

  const tbody = document.querySelector("#tabla tbody");
  tbody.innerHTML = "";
  registros = [];

  semanas.forEach((s, i) => {
    const row = document.createElement("tr");
    const fecha = `${s.start.toLocaleDateString()} - ${s.end.toLocaleDateString()}`;

    row.innerHTML = `
      <td>${fecha}</td>
      <td><input type="number" onchange="calcular(${i}, this.value, '${fecha}')" /></td>
      <td id="base-${i}">-</td>
      <td id="iva-${i}">-</td>
      <td><button onclick="exportPDF(${i})">PDF</button></td>
    `;
    tbody.appendChild(row);
  });

  document.getElementById("exportAll").onclick = () => exportAllPDF(year, month);
}

function calcular(index, total, fecha) {
  const totalNum = parseFloat(total);
  if (isNaN(totalNum)) return;

  const base = +(totalNum / 1.21).toFixed(2);
  const iva = +(totalNum - base).toFixed(2);

  registros[index] = { fecha, base, iva, total: totalNum.toFixed(2) };

  document.getElementById(`base-${index}`).innerText = base + " €";
  document.getElementById(`iva-${index}`).innerText = iva + " €";
}

function exportPDF(index) {
  const doc = new window.jspdf.jsPDF();
  const r = registros[index];
  if (!r) return;

  doc.text("Ingresos Semanales", 14, 20);
  doc.autoTable({
    startY: 30,
    head: [["Fecha", "Base", "IVA (21%)", "Total"]],
    body: [[r.fecha, `${r.base} €`, `${r.iva} €`, `${r.total} €`]],
  });
  doc.save(`ingresos_${r.fecha.replace(/\//g, '-')}.pdf`);
}

function exportAllPDF(year, month) {
  const doc = new window.jspdf.jsPDF();

  doc.text(`Ingresos ${month}/${year}`, 14, 20);
  doc.autoTable({
    startY: 30,
    head: [["Fecha", "Base", "IVA (21%)", "Total"]],
    body: registros.map(r => [r.fecha, `${r.base} €`, `${r.iva} €`, `${r.total} €`]),
  });

  doc.save(`RosalbaCastaño_ingresos_${month}-${year}.pdf`);
}