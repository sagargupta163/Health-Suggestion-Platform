window.HealthData = {
  user: Storage.get('health_user', { name: 'Guest Patient' }),
  symptoms: Storage.get('health_symptoms', [
    { id: 1, title: 'Mild headache', note: 'Started in the evening', severity: 'Low' },
    { id: 2, title: 'Tiredness', note: 'Felt for 2 days', severity: 'Medium' }
  ]),
  appointments: Storage.get('health_appointments', [
    { id: 'AP-101', doctor: 'Dr. Meera Shah', specialty: 'General Physician', time: 'Tomorrow, 10:30 AM' },
    { id: 'AP-102', doctor: 'Dr. Arjun Patel', specialty: 'Nutrition', time: 'Friday, 4:00 PM' }
  ]),
  recommendations: [
    { title: 'Hydration reminder', desc: 'Drink water regularly and avoid skipping meals.' },
    { title: 'Rest and sleep', desc: 'Reduce screen time and aim for 7–8 hours of sleep.' },
    { title: 'Track symptoms', desc: 'Keep a simple log of frequency, triggers, and duration.' },
    { title: 'Seek medical advice', desc: 'If symptoms worsen or persist, consult a doctor.' }
  ]
};

window.saveHealth = function () {
  Storage.set('health_user', HealthData.user);
  Storage.set('health_symptoms', HealthData.symptoms);
  Storage.set('health_appointments', HealthData.appointments);
};