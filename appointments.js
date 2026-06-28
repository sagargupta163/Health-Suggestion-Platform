const apptList = document.getElementById('apptList');
const apptForm = document.getElementById('apptForm');

function renderAppts(){
  if (!apptList) return;
  apptList.innerHTML = HealthData.appointments.map(a => `
    <div class="item">
      <div>
        <h4>${a.doctor}</h4>
        <p>${a.specialty} · ${a.time}</p>
      </div>
      <span class="tag">${a.id}</span>
    </div>
  `).join('');
}

if (apptForm) {
  apptForm.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(apptForm);
    HealthData.appointments.unshift({
      id: `AP-${Math.floor(100 + Math.random() * 900)}`,
      doctor: fd.get('doctor'),
      specialty: fd.get('specialty'),
      time: fd.get('time')
    });
    saveHealth();
    apptForm.reset();
    renderAppts();
  });
}

renderAppts();