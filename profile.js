const profileForm = document.getElementById('profileForm');
const nameEl = document.getElementById('patientName');

if (nameEl) nameEl.value = HealthData.user.name || '';

if (profileForm) {
  profileForm.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(profileForm);
    HealthData.user = {
      name: fd.get('name'),
      age: fd.get('age'),
      blood: fd.get('blood'),
      condition: fd.get('condition')
    };
    saveHealth();
    alert('Profile saved');
  });
}