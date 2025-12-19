const ctx = document.getElementById('healthChart').getContext('2d');
new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['6am', '10am', '2pm', '6pm', '10pm'],
        datasets: [{
            label: 'Blood Pressure',
            data: [115, 120, 118, 122, 120],
            borderColor: '#3b82f6',
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } }
    }
});