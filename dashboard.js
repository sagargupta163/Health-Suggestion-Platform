const stats = {
  logs: 24,
  suggestions: 12,
  wellness: 'Good',
  reminders: 5
};

const mount = document.getElementById('recentItems');
if (mount) {
  mount.innerHTML = HealthData.symptoms.map(s => `
    <div class="item">
      <div>
        <h4>${s.title}</h4>
        <p>${s.note}</p>
        <div class="tags">
          <span class="tag">${s.severity}</span>
        </div>
      </div>
      <a class="btn-alt" href="recommendations.html">View</a>
    </div>
  `).join('');
}

const x1 = document.getElementById('logCount');
const x2 = document.getElementById('suggestionCount');
const x3 = document.getElementById('wellnessScore');
const x4 = document.getElementById('reminderCount');
if (x1) x1.textContent = stats.logs;
if (x2) x2.textContent = stats.suggestions;
if (x3) x3.textContent = stats.wellness;
if (x4) x4.textContent = stats.reminders;