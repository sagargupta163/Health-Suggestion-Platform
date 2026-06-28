const form = document.getElementById('symptomForm');
const list = document.getElementById('symptomList');

function renderSymptoms(){
  if (!list) return;
  list.innerHTML = HealthData.symptoms.map(s => `
    <div class="item">
      <div>
        <h4>${s.title}</h4>
        <p>${s.note}</p>
        <div class="tags"><span class="tag">${s.severity}</span></div>
      </div>
      <button class="btn-alt" data-remove="${s.id}">Remove</button>
    </div>
  `).join('');

  list.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      HealthData.symptoms = HealthData.symptoms.filter(x => x.id !== Number(btn.dataset.remove));
      saveHealth();
      renderSymptoms();
    });
  });
}

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    HealthData.symptoms.unshift({
      id: Date.now(),
      title: fd.get('title'),
      note: fd.get('note'),
      severity: fd.get('severity')
    });
    saveHealth();
    form.reset();
    renderSymptoms();
  });
}
renderSymptoms();