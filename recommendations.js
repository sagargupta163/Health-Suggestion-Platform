const mountRec = document.getElementById('recommendationGrid');
if (mountRec) {
  mountRec.innerHTML = HealthData.recommendations.map(r => `
    <article class="quick-card">
      <span class="pill good">Suggestion</span>
      <h4>${r.title}</h4>
      <p>${r.desc}</p>
    </article>
  `).join('');
}