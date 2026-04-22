let radarChart, scatterChart, lineChart;

document.getElementById('btnAnalisis').addEventListener('click', function() {
  const nama = document.getElementById('nama').value.trim();
  const pengalaman = Number(document.getElementById('pengalaman').value);
  const python = Number(document.getElementById('python').value);
  const ml = Number(document.getElementById('ml').value);

  if (!nama || !pengalaman || !python || !ml) {
    document.getElementById('hasil-teks').innerHTML = '<span style="color:red">Semua kolom wajib diisi!</span>';
    return;
  }
  if (python < 1 || python > 10 || ml < 1 || ml > 10) {
    document.getElementById('hasil-teks').innerHTML = '<span style="color:red">Skill harus 1-10!</span>';
    return;
  }
  if (pengalaman < 0) {
    document.getElementById('hasil-teks').innerHTML = '<span style="color:red">Pengalaman minimal 0 tahun!</span>';
    return;
  }

  const estimasiGaji = 8000000 + (pengalaman * 2000000) + (python * 200000) + (ml * 300000);

  document.getElementById('hasil-teks').innerHTML =
    `Estimasi Gaji Saat Ini untuk <b>${nama}</b>: <span style="color:#168c21;">Rp${estimasiGaji.toLocaleString('id-ID')},00</span>/bulan`;

  if (radarChart) radarChart.destroy();
  const radarCtx = document.getElementById('radarChart').getContext('2d');
  radarChart = new Chart(radarCtx, {
    type: 'radar',
    data: {
      labels: ['Python/R', 'Machine Learning', 'Statistika', 'SQL/Database', 'Komunikasi'],
      datasets: [
        {
          label: 'Skill Anda',
          data: [python, ml, 7, 7, 8],
          backgroundColor: 'rgba(40,80,162,0.13)',
          borderColor: '#22337a',
          borderWidth: 2,
          pointBackgroundColor: '#22337a'
        },
        {
          label: 'Rata-rata Industri',
          data: [8, 8, 8, 8, 8],
          backgroundColor: 'rgba(120,180,240,0.10)',
          borderColor: '#44c0ea',
          borderWidth: 2,
          pointBackgroundColor: '#44c0ea'
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top' } },
      scales: {
        r: { suggestedMin: 0, suggestedMax: 10, pointLabels: { font: { size: 14 } } }
      }
    }
  });

  if (scatterChart) scatterChart.destroy();
  const scatterCtx = document.getElementById('scatterChart').getContext('2d');
  const dummyScatter = [];
  for (let i = 0; i < 20; i++) {
    let exp = Math.floor(Math.random() * 11);
    let gaji = 8000000 + (exp * 2000000) + (Math.random() * 4500000) + (Math.random() * 300000 * 9);
    dummyScatter.push({ x: exp, y: Math.round(gaji) });
  }
  dummyScatter.push({ x: pengalaman, y: estimasiGaji, _custom: true });
  scatterChart = new Chart(scatterCtx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label: 'Populasi Data Scientist',
          data: dummyScatter.filter(d => !d._custom),
          backgroundColor: 'rgba(36,106,208,0.20)',
          pointRadius: 6
        },
        {
          label: 'Posisi Anda',
          data: [dummyScatter[dummyScatter.length - 1]],
          backgroundColor: '#ef476f',
          pointRadius: 13
        }
      ]
    },
    options: {
      plugins: { legend: { position: 'top' } },
      scales: {
        x: { title: { display: true, text: 'Pengalaman (Tahun)' }, min: 0, max: 12 },
        y: { title: { display: true, text: 'Gaji (Rp)' }, min: 6000000 }
      }
    }
  });

  if (lineChart) lineChart.destroy();
  const lineCtx = document.getElementById('lineChart').getContext('2d');
  const tahun = [2024, 2025, 2026, 2027, 2028];
  const projUser = [];
  let lastGaji = estimasiGaji;
  for (let i = 0; i < tahun.length; i++) {
    if (i) lastGaji *= 1.10;
    projUser.push(Math.round(lastGaji));
  }
  let pasarAwal = 12000000;
  const projPasar = [];
  for (let i = 0; i < tahun.length; i++) {
    if (i) pasarAwal *= 1.05;
    projPasar.push(Math.round(pasarAwal));
  }
  lineChart = new Chart(lineCtx, {
    type: 'line',
    data: {
      labels: tahun,
      datasets: [
        {
          label: 'Proyeksi Gaji Anda',
          data: projUser,
          borderColor: '#22337a',
          backgroundColor: 'rgba(36,48,150,0.08)',
          borderWidth: 2,
          pointRadius: 4
        },
        {
          label: 'Rata-rata Pasar',
          data: projPasar,
          borderColor: '#44c0ea',
          backgroundColor: 'rgba(44,178,202,0.11)',
          borderWidth: 2,
          borderDash: [8,5],
          pointRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top' } }
    }
  });
});